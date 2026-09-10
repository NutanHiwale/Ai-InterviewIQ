import { askAI, getFeedbackFromAI } from "../controllers/auth/interview.js";
import {
    endInterviewSystemPrompt,
    startInterviewSystemPrompt
} from "../utils/prompts.js";
import { Interview } from "../models/Interview.js";

const interviewSessions = new Map();

function interviewSocket(socket) {
    const userId = socket.userId;

    // FINISH INTERVIEW
    async function finishInterview(session) {
        if (session.isEnding) {
            console.log("Interview is already ending");
            return;
        }

        session.isEnding = true;
        session.endedAt = new Date();

        session.conversation.push({
            role: "system",
            content: endInterviewSystemPrompt()
        });

        const feedbackResponse = await getFeedbackFromAI({
            messages: session.conversation
        });

        console.log("Final feedback:");
        console.log(feedbackResponse);

        const feedbackData = JSON.parse(feedbackResponse);

        const interview = await Interview.create({
            userId: session.userId,
            technicalScore: feedbackData.technicalScore,
            communicationScore: feedbackData.communicationScore,
            stack: session.stack,
            difficultyLevel: session.difficultyLevel,
            weakAreas: feedbackData.weakAreas,
            strongAreas: feedbackData.strongAreas,
            feedback: feedbackData.feedback,
            roadMap: feedbackData.roadMap,
            conversation: session.conversation,
            startedAt: session.startedAt,
            endedAt: session.endedAt
        });

        console.log("Interview saved successfully:", interview._id);

        socket.emit("interview-result", {
            interviewId: interview._id,
            technicalScore: feedbackData.technicalScore,
            communicationScore: feedbackData.communicationScore,
            strongAreas: feedbackData.strongAreas,
            weakAreas: feedbackData.weakAreas,
            feedback: feedbackData.feedback,
            roadMap: feedbackData.roadMap
        });

        interviewSessions.delete(socket.id);
    }

    // START INTERVIEW
    socket.on(
        "start-interview",
        async ({
            stack = "MERN",
            difficultyLevel = "Fresher",
            duration = 15,
            totalQuestions = 8
        }) => {
            try {
                console.log("Interview started");

                const session = {
                    userId,
                    stack,
                    difficultyLevel,
                    duration,
                    totalQuestions,

                    questionNumber: 0,

                    isEnding: false,
                    isProcessingAnswer: false,

                    // Important for timer/AI race condition
                    timeExpired: false,

                    startedAt: new Date(),

                    conversation: [
                        {
                            role: "system",
                            content: startInterviewSystemPrompt(
                                stack,
                                difficultyLevel
                            )
                        }
                    ]
                };

                interviewSessions.set(socket.id, session);

                const firstQuestion = await askAI({
                    messages: session.conversation
                });

                if (session.isEnding) {
                    return;
                }

                session.questionNumber = 1;

                session.conversation.push({
                    role: "assistant",
                    content: firstQuestion
                });

                socket.emit("ai-question", {
                    question: firstQuestion,
                    questionNumber: session.questionNumber,
                    totalQuestions: session.totalQuestions,
                    duration: session.duration
                });

                console.log(
                    `Question ${session.questionNumber} of ${session.totalQuestions}`
                );

            } catch (err) {
                console.log(err);

                socket.emit("error", {
                    message: err.message
                });
            }
        }
    );

    // SUBMIT ANSWER
    socket.on(
        "submit-answer",
        async ({
            answer = "",
            timeExpired = false
        }) => {
            console.log("Answer received:", answer);

            try {
                const session = interviewSessions.get(socket.id);

                if (!session) {
                    socket.emit("error", {
                        message: "Interview session not found"
                    });
                    return;
                }

                // Interview is already ending
                if (session.isEnding) {
                    console.log(
                        "Interview is already ending"
                    );
                    return;
                }

                if (
                    timeExpired &&
                    session.isProcessingAnswer
                ) {
                    console.log(
                        "Time expired while AI was processing the answer"
                    );

                    session.timeExpired = true;

                    return;
                }

                // Prevent duplicate answer processing
                if (session.isProcessingAnswer) {
                    console.log(
                        "Answer is already being processed"
                    );
                    return;
                }

                session.isProcessingAnswer = true;

                // Store candidate answer
                session.conversation.push({
                    role: "user",
                    content: answer || "No answer provided"
                });

                if (timeExpired) {
                    console.log(
                        "Interview ended because time expired"
                    );

                    await finishInterview(session);
                    return;
                }

                if (
                    session.questionNumber >=
                    session.totalQuestions
                ) {
                    console.log(
                        "Last question completed"
                    );

                    await finishInterview(session);
                    return;
                }

                const nextQuestion = await askAI({
                    messages: session.conversation
                });

                if (session.timeExpired) {
                    console.log(
                        "Time expired while generating next question"
                    );

                    await finishInterview(session);
                    return;
                }

                if (session.isEnding) {
                    return;
                }

                session.questionNumber++;

                session.conversation.push({
                    role: "assistant",
                    content: nextQuestion
                });

                console.log(
                    `Question ${session.questionNumber} of ${session.totalQuestions}`
                );

                socket.emit("ai-question", {
                    question: nextQuestion,
                    questionNumber: session.questionNumber,
                    totalQuestions: session.totalQuestions,
                    duration: session.duration
                });

            } catch (err) {
                console.log(err);

                socket.emit("error", {
                    message: err.message
                });

            } finally {
                if (interviewSessions.has(socket.id)) {
                    const session =
                        interviewSessions.get(socket.id);

                    if (session) {
                        session.isProcessingAnswer = false;
                    }
                }
            }
        }
    );

    // END INTERVIEW
    socket.on("end-interview", async () => {
        console.log("Ending interview");

        try {
            const session = interviewSessions.get(socket.id);

            if (!session) {
                socket.emit("error", {
                    message: "Interview session not found"
                });
                return;
            }

            await finishInterview(session);

        } catch (err) {
            console.log(
                "Error while ending interview:",
                err
            );

            if (
                err.status === 429 ||
                err.message?.includes(
                    "RESOURCE_EXHAUSTED"
                )
            ) {
                socket.emit("error", {
                    message:
                        "AI feedback quota is currently exhausted. Please try again later."
                });
                return;
            }

            socket.emit("error", {
                message:
                    "Something went wrong while generating interview feedback."
            });
        }
    });

    // DISCONNECT
    socket.on("disconnect", () => {
        interviewSessions.delete(socket.id);

        console.log(
            "Disconnected:",
            socket.id
        );
    });
}

export default interviewSocket;
