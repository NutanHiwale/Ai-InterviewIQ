import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import socket from "../interviewSocket";
import {
  startListning,
  stopListening,
  textToSpeech,
} from "../utils/speech";
import aiDummy from "../assets/ai-Dummy.jpeg";
import { INTERVIEW_STAGES } from "../constants";

const INTERVIEW_CONFIG = {
  Easy: {
    duration: 2,
    questions: 3,
  },
  Medium: {
    duration: 20,
    questions: 10,
  },
  Hard: {
    duration: 30,
    questions: 12,
  },
};

function NewInterview() {
  // =========================
  // Interview Setup
  // =========================

  const navigate = useNavigate();

  const interviewFinishedRef = useRef(false);

  // Prevent timeout submit from being emitted more than once
  const timeoutSentRef = useRef(false);

  const [stack, setStack] = useState("");
  const [difficulty, setDifficulty] = useState("");

  const [interviewStarted, setInterviewStarted] = useState(false);

  const selectedConfig = difficulty
    ? INTERVIEW_CONFIG[difficulty]
    : null;

  // =========================
  // Interview State
  // =========================

  const [answer, setAnswer] = useState("");
  const answerRef = useRef("");

  const [question, setQuestion] = useState(
    "Waiting for your first question..."
  );

  const [questionNumber, setQuestionNumber] = useState(0);

  const [buttonText, setButtonText] = useState("Start");

  const [currentState, setCurrentState] = useState(
    INTERVIEW_STAGES.DID_NOT_ANSWER_YET
  );

  const [buttonColor, setButtonColor] =
    useState("bg-blue-500");

  const [isAiSpeaking, setIsAiSpeaking] =
    useState(false);

  const [timer, setTimer] = useState(0);

  // Timer starts only after first question arrives
  const [timerStarted, setTimerStarted] = useState(false);

  const [isLastMinute, setIsLastMinute] = useState(false);

  const [interviewFinished, setInterviewFinished] =
    useState(false);

  const [feedback, setFeedback] = useState(null);

  // =========================
  // Start Interview
  // =========================

  function handleStartInterview() {
    if (!stack || !difficulty) {
      toast.error("Please select technology and difficulty");
      return;
    }

    interviewFinishedRef.current = false;
    timeoutSentRef.current = false;

    setInterviewFinished(false);
    setFeedback(null);

    // Timer should not start before first question
    setTimer(0);
    setTimerStarted(false);
    setIsLastMinute(false);

    const config = {
      stack,
      difficultyLevel: difficulty,
      duration: selectedConfig.duration,
      totalQuestions: selectedConfig.questions,
    };

    console.log(
      "Starting interview with configuration:",
      config
    );

    setInterviewStarted(true);

    setQuestionNumber(0);

    setAnswer("");
    answerRef.current = "";

    setButtonText("Start");

    setCurrentState(
      INTERVIEW_STAGES.DID_NOT_ANSWER_YET
    );

    setButtonColor("bg-blue-500");

    socket.auth = {
      token: localStorage.getItem("token"),
    };

    if (!socket.connected) {
      socket.connect();
    }

    socket.emit("start-interview", config);
  }

  // =========================
  // Answer Button
  // =========================

  function handleStartButton() {
    // Start answering
    if (
      currentState ===
      INTERVIEW_STAGES.DID_NOT_ANSWER_YET
    ) {
      if (isAiSpeaking) {
        return;
      }

      startListning((transcript) => {
        setAnswer(transcript);
        answerRef.current = transcript;
      });

      setButtonText("Stop");

      setCurrentState(
        INTERVIEW_STAGES.ANSWERING
      );

      setButtonColor("bg-orange-500");
    }

    // Stop answering
    else if (
      currentState ===
      INTERVIEW_STAGES.ANSWERING
    ) {
      stopListening();

      setButtonText("Submit");

      setCurrentState(
        INTERVIEW_STAGES.COMPLETED_ANSWERING
      );

      setButtonColor("bg-green-500");
    }

    // Submit answer
    else if (
      currentState ===
      INTERVIEW_STAGES.COMPLETED_ANSWERING
    ) {
      const finalAnswer =
        answerRef.current.trim();

      if (!finalAnswer) {
        toast.error("Please give an answer");
        return;
      }

      console.log(
        "Submitting answer:",
        finalAnswer
      );

      socket.emit(
        "submit-answer",
        {
          answer: finalAnswer,
        }
      );

      setAnswer("");
      answerRef.current = "";

      setButtonText("Start");

      setCurrentState(
        INTERVIEW_STAGES.DID_NOT_ANSWER_YET
      );

      setButtonColor("bg-blue-500");
    }
  }

  // =========================
  // Socket Events
  // =========================

  useEffect(() => {
    socket.on("ai-question", (data) => {
      if (interviewFinishedRef.current) {
        return;
      }

      console.log(
        "AI Question:",
        data.question
      );

      setQuestion(data.question);

      setQuestionNumber(data.questionNumber);

      // Start timer only when first question arrives
      if (
        data.questionNumber === 1 &&
        data.duration
      ) {
        setTimer(data.duration * 60);
        setTimerStarted(true);
      }

      textToSpeech(
        data.question,
        setIsAiSpeaking
      );
    });

    socket.on("confirm-interview", (data) => {
      console.log(
        "Interview confirmation:",
        data
      );

      if (data.message) {
        textToSpeech(
          data.message,
          setIsAiSpeaking
        );
      }
    });

    socket.on("interview-result", (result) => {
      console.log(
        "Interview result received:",
        result
      );

      stopListening();

      window.speechSynthesis?.cancel();

      interviewFinishedRef.current = true;

      setInterviewFinished(true);
      setTimerStarted(false);

      setFeedback(result);
    });

    socket.on("error", (data) => {
      console.log(
        "Socket error:",
        data
      );

      toast.error(
        data.message || "Interview error"
      );
    });

    return () => {
      socket.off("ai-question");
      socket.off("confirm-interview");
      socket.off("interview-result");
      socket.off("error");
    };
  }, []);

  // =========================
  // Timer
  // =========================

  useEffect(() => {
    if (
      !interviewStarted ||
      interviewFinished ||
      !timerStarted
    ) {
      return;
    }

    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          clearInterval(interval);

          console.log("Time finished");

          interviewFinishedRef.current = true;

          setTimerStarted(false);

          stopListening();

          window.speechSynthesis?.cancel();

          // Prevent duplicate timeout requests
          if (!timeoutSentRef.current) {
            timeoutSentRef.current = true;

            const finalAnswer =
              answerRef.current.trim();

            console.log(
              "Submitting final timeout answer:",
              finalAnswer || "No answer provided"
            );

            socket.emit(
              "submit-answer",
              {
                answer:
                  finalAnswer ||
                  "No answer provided",
                timeExpired: true,
              }
            );
          }

          setInterviewFinished(true);

          return 0;
        }

        if (prev === 61) {
          setIsLastMinute(true);
        }

        return prev - 1;
      });
    }, 1000);

    return () => {
      clearInterval(interval);
    };
  }, [
    interviewStarted,
    interviewFinished,
    timerStarted,
  ]);

  // =========================
  // Format Timer
  // =========================

  function formatTime(seconds) {
    const minutes = Math.floor(
      seconds / 60
    );

    const remainingSeconds =
      seconds % 60;

    return `${String(minutes).padStart(
      2,
      "0"
    )}:${String(remainingSeconds).padStart(
      2,
      "0"
    )}`;
  }

  // =========================
  // Setup Screen
  // =========================

  if (!interviewStarted) {
    return (
      <div
        className="
          min-h-screen
          flex
          items-center
          justify-center
          p-6
        "
      >
        <div
          className="
            w-full
            max-w-2xl
            rounded-2xl
            border
            border-[var(--card-border)]
            bg-[var(--card-bg)]
            p-8
            shadow-xl
          "
        >
          <div className="mb-8 text-center">
            <h1
              className="
                text-3xl
                font-bold
                text-[var(--text-primary)]
              "
            >
              Setup Your Interview
            </h1>

            <p
              className="
                mt-2
                text-[var(--text-secondary)]
              "
            >
              Choose your technology and
              difficulty level before starting.
            </p>
          </div>

          {/* Stack */}

          <div className="mb-6">
            <label
              htmlFor="stack"
              className="
                mb-2
                block
                text-sm
                font-medium
                text-[var(--text-primary)]
              "
            >
              Select Technology / Stack
            </label>

            <select
              id="stack"
              value={stack}
              onChange={(e) =>
                setStack(e.target.value)
              }
              className="
                w-full
                rounded-lg
                border
                border-[var(--input-border)]
                bg-[var(--input-bg)]
                px-4
                py-3
                text-[var(--text-primary)]
                outline-none
                focus:border-[var(--primary-color)]
              "
            >
              <option value="">
                Select technology
              </option>

              <option value="JavaScript">
                JavaScript
              </option>

              <option value="React">
                React
              </option>

              <option value="Node.js">
                Node.js
              </option>

              <option value="MERN">
                MERN Stack
              </option>
            </select>
          </div>

          {/* Difficulty */}

          <div className="mb-6">
            <label
              htmlFor="difficulty"
              className="
                mb-2
                block
                text-sm
                font-medium
                text-[var(--text-primary)]
              "
            >
              Select Difficulty
            </label>

            <select
              id="difficulty"
              value={difficulty}
              onChange={(e) =>
                setDifficulty(e.target.value)
              }
              className="
                w-full
                rounded-lg
                border
                border-[var(--input-border)]
                bg-[var(--input-bg)]
                px-4
                py-3
                text-[var(--text-primary)]
                outline-none
                focus:border-[var(--primary-color)]
              "
            >
              <option value="">
                Select difficulty
              </option>

              <option value="Easy">
                Easy
              </option>

              <option value="Medium">
                Medium
              </option>

              <option value="Hard">
                Hard
              </option>
            </select>
          </div>

          {/* Details */}

          {selectedConfig && (
            <div
              className="
                mb-8
                grid
                grid-cols-2
                gap-4
              "
            >
              <div
                className="
                  rounded-xl
                  border
                  border-[var(--card-border)]
                  bg-[var(--input-bg)]
                  p-5
                "
              >
                <p
                  className="
                    text-sm
                    text-[var(--text-muted)]
                  "
                >
                  Duration
                </p>

                <p
                  className="
                    mt-1
                    text-xl
                    font-semibold
                    text-[var(--text-primary)]
                  "
                >
                  {selectedConfig.duration} minutes
                </p>
              </div>

              <div
                className="
                  rounded-xl
                  border
                  border-[var(--card-border)]
                  bg-[var(--input-bg)]
                  p-5
                "
              >
                <p
                  className="
                    text-sm
                    text-[var(--text-muted)]
                  "
                >
                  Questions
                </p>

                <p
                  className="
                    mt-1
                    text-xl
                    font-semibold
                    text-[var(--text-primary)]
                  "
                >
                  {selectedConfig.questions}
                </p>
              </div>
            </div>
          )}

          {/* Start */}

          <button
            type="button"
            disabled={!stack || !difficulty}
            onClick={handleStartInterview}
            className={`
              w-full
              rounded-lg
              px-5
              py-3
              font-semibold
              text-white
              transition

              ${
                stack && difficulty
                  ? "bg-[var(--primary-color)] hover:bg-[var(--primary-hover)]"
                  : "cursor-not-allowed bg-gray-400"
              }
            `}
          >
            Start Interview
          </button>
        </div>
      </div>
    );
  }

  // =========================
  // Interview Completed
  // =========================

  if (interviewFinished) {
    return (
      <div
        className="min-h-screen p-6"
        style={{
          background: "var(--bg-primary)",
          color: "var(--text-primary)",
        }}
      >
        <h1 className="text-3xl font-bold text-center">
          Interview Result 🎉
        </h1>

        {!feedback ? (
          <p
            className="text-center mt-6"
            style={{
              color: "var(--text-muted)",
            }}
          >
            Please wait while AI generates your feedback...
          </p>
        ) : (
          <div
            className="
              max-w-4xl
              mx-auto
              mt-8
              space-y-6
            "
          >
            {/* Scores */}

            <div
              className="
                grid
                grid-cols-1
                md:grid-cols-2
                gap-6
              "
            >
              <div
                className="p-6 rounded-xl shadow"
                style={{
                  background: "var(--card-bg)",
                  border:
                    "1px solid var(--card-border)",
                }}
              >
                <h2 className="text-lg font-semibold">
                  Technical Score
                </h2>

                <p className="text-4xl font-bold mt-2">
                  {feedback.technicalScore}/10
                </p>
              </div>

              <div
                className="p-6 rounded-xl shadow"
                style={{
                  background: "var(--card-bg)",
                  border:
                    "1px solid var(--card-border)",
                }}
              >
                <h2 className="text-lg font-semibold">
                  Communication Score
                </h2>

                <p className="text-4xl font-bold mt-2">
                  {feedback.communicationScore}/5
                </p>
              </div>
            </div>

            {/* Strong Areas */}

            <div
              className="p-6 rounded-xl shadow"
              style={{
                background: "var(--card-bg)",
                border:
                  "1px solid var(--card-border)",
              }}
            >
              <h2 className="text-xl font-semibold">
                Strong Areas
              </h2>

              <ul className="list-disc ml-6 mt-3">
                {feedback.strongAreas?.map(
                  (area, index) => (
                    <li key={index}>
                      {area}
                    </li>
                  )
                )}
              </ul>
            </div>

            {/* Weak Areas */}

            <div
              className="p-6 rounded-xl shadow"
              style={{
                background: "var(--card-bg)",
                border:
                  "1px solid var(--card-border)",
              }}
            >
              <h2 className="text-xl font-semibold">
                Areas to Improve
              </h2>

              <ul className="list-disc ml-6 mt-3">
                {feedback.weakAreas?.map(
                  (area, index) => (
                    <li key={index}>
                      {area}
                    </li>
                  )
                )}
              </ul>
            </div>

            {/* Feedback */}

            <div
              className="p-6 rounded-xl shadow"
              style={{
                background: "var(--card-bg)",
                border:
                  "1px solid var(--card-border)",
              }}
            >
              <h2 className="text-xl font-semibold">
                AI Feedback
              </h2>

              <p className="mt-3">
                {feedback.feedback}
              </p>
            </div>

            {/* 7-Day Roadmap */}

            <div
              className="p-6 rounded-xl shadow"
              style={{
                background: "var(--card-bg)",
                border:
                  "1px solid var(--card-border)",
              }}
            >
              <h2 className="text-xl font-semibold">
                7-Day Improvement Roadmap
              </h2>

              <div className="mt-4 space-y-3">
                {Object.entries(
                  feedback.roadMap || {}
                ).map(
                  ([day, task]) => (
                    <div key={day}>
                      <strong>
                        {day.replace(
                          "day",
                          "Day "
                        )}
                        :
                      </strong>{" "}
                      {task}
                    </div>
                  )
                )}
              </div>
            </div>

            <button
              className="
                w-full
                py-3
                rounded-xl
                font-semibold
              "
              style={{
                background:
                  "var(--primary-color)",
                color: "white",
              }}
              onClick={() =>
                navigate("/dashboard")
              }
            >
              Back to Dashboard
            </button>
          </div>
        )}
      </div>
    );
  }

  // =========================
  // Interview Screen
  // =========================

  return (
    <div
      className="
        min-h-screen
        flex
        flex-col
        items-center
        p-8
      "
    >
      {/* Header */}

      <div
        className="
          w-full
          max-w-5xl
          flex
          items-center
          justify-between
          mb-8
        "
      >
        <div>
          <h1
            className="
              text-2xl
              font-bold
              text-[var(--text-primary)]
            "
          >
            AI Interview
          </h1>

          <p
            className="
              text-sm
              text-[var(--text-secondary)]
            "
          >
            {stack} • {difficulty}
          </p>
        </div>

        <div
          className={`
            rounded-lg
            px-4
            py-2
            font-bold
            text-xl

            ${
              isLastMinute
                ? "bg-red-100 text-red-600"
                : "bg-[var(--input-bg)] text-[var(--text-primary)]"
            }
          `}
        >
          {formatTime(timer)}
        </div>
      </div>

      {/* AI */}

      <div
        className="
          mb-6
          text-center
        "
      >
        <img
          src={aiDummy}
          alt="AI"
          className="
            mx-auto
            h-48
            rounded-3xl
            shadow-lg
          "
        />

        <p
          className="
            mt-3
            font-medium
            text-[var(--text-secondary)]
          "
        >
          {isAiSpeaking
            ? "AI is speaking..."
            : "Your turn"}
        </p>
      </div>

      {/* Question */}

      <div
        className="
          w-full
          max-w-4xl
          rounded-2xl
          border
          border-[var(--card-border)]
          bg-[var(--card-bg)]
          p-6
          shadow-lg
        "
      >
        <div
          className="
            mb-4
            text-sm
            font-medium
            text-[var(--text-secondary)]
          "
        >
          Question {questionNumber} of{" "}
          {selectedConfig.questions}
        </div>

        <h2
          className="
            text-xl
            font-semibold
            text-[var(--text-primary)]
          "
        >
          {question}
        </h2>
      </div>

      {/* Answer */}

      <div
        className="
          mt-6
          w-full
          max-w-4xl
        "
      >
        <textarea
          value={answer}
          onChange={(e) => {
            setAnswer(e.target.value);

            answerRef.current =
              e.target.value;
          }}
          disabled={isAiSpeaking}
          placeholder={
            isAiSpeaking
              ? "AI is speaking..."
              : "Your answer will appear here..."
          }
          className="
            min-h-40
            w-full
            rounded-xl
            border
            border-[var(--input-border)]
            bg-[var(--input-bg)]
            p-4
            text-[var(--text-primary)]
            outline-none
            focus:border-[var(--primary-color)]
          "
        />

        <div
          className="
            mt-4
            flex
            justify-center
          "
        >
          <button
            disabled={isAiSpeaking}
            onClick={handleStartButton}
            className={`
              rounded-lg
              px-8
              py-3
              font-semibold
              text-white
              ${buttonColor}
            `}
          >
            {buttonText}
          </button>
        </div>
      </div>
    </div>
  );
}

export default NewInterview;


