import { askAI, getFeedbackFromAI } from "../controllers/auth/interview.js";
import { endInterviewSystemPrompt, startInterviewSystemPrompt } from "../utils/prompts.js";

const interviewSessions = new Map();

function interviewSocket(socket){
    const userId = socket.userId;

    // socket.on("first-message",(data)=>{
    //     console.log("first message recieved",data)

    //     socket.emit("confirm-interview",{message : "first message recieved good to start interview"})
    // })

    // socket.on("disconnect",(data)=>{
        
    //     console.log("socket connection closed")
    // })
    

    ////////
    // socket.on("start-interview",(data)=>{
    //     console.log("interview started",data);
    // })
    socket.on("start-interview",
        async({
            stack = "MERN",
            difficultyLevel = "Fresher",
            // difficulty_level = "Easy"
        }) => {
            try{

                console.log("interview started")
                //create session
                const session = {
                    userId,
                    stack,
                    difficultyLevel,
                    startedAt : new Date(),
                    conversation:[
                        {
                            role : "system",
                            content : startInterviewSystemPrompt(stack,difficultyLevel)
                        }
                    ]
                }
                
                // //Store conversation with socket id(to identify unique clients sockets //ex. one server and multiple clients)
                interviewSessions.set(socket.id,session)

                //Generate First Question
                const firstQuestion = await askAI({messages : session.conversation})

                //save AI Question
                session.conversation.push({
                    role: "assistant",
                    content: firstQuestion
                })
                socket.emit(
                    "ai-question",
                    {
                        question: 
                            firstQuestion
                    }
                )

            }catch (err){
                console.log(err);

                socket.emit(
                    "error",
                    {
                        message: 
                            err.message
                    }
                )
            }
        }
    )

    //User ans
    socket.on(
        "submit-answer",
        async ({answer})=>{
            console.log("Answer received:", answer);
            try{
                const session = interviewSessions.get(socket.id)
                console.log("Session:", session);

                if(!session) return

            //Save user answer for maintaining History of conversation

            //[{role : "system", content : "You are a senior softwer.."}, {role : "assistant", content : "What is javascript"}, {role : "user", content : "Javascript is a single threaded la..."}]
            session.conversation.push({
                role: "user",
                content: answer
            })

            //Ask next question 
            const nextQuestion = 
                await askAI({
                    messages: session.conversation
                })

                console.log("Next Question:", nextQuestion);

            //Save AI question
            session.conversation.push({
                role: "assistant",
                content : nextQuestion
            })

            socket.emit("ai-question",
                {
                    question:
                        nextQuestion
                }
            )
            }catch(err){
                console.log(err);
            }
        }
    )

    //View Conversation
    // socket.on(
    //     "get-conversation",
    //     ()=>{
    //         const session = 
    //             interviewSessions.get(
    //                 socket.id
    //             )

    //         socket.emit(
    //             "conversation-data",
                
    //             session?.conversation || []
    //         )
    //     }
    // )



    //End Interview
    socket.on(
        "end-interview",
        async ()=>{
            console.log("ending interview");
            const session = interviewSessions.get(socket.id)
            // console.log("Session:", session);
            

             // Before ending the interview get a feedback, get total score out of 10, get score for communication out of 5 and return an array for strong areas and weak areas also generate a week road map
            const lastConversation = {
                role: "system",
                content: endInterviewSystemPrompt()
            }

            session.endedAt = new Date();

            // Add last conversation into session.conversation
            session.conversation.push(lastConversation);



            // Ask ai to get complete feedback in json format

            const feedback = await getFeedbackFromAI({messages : session.conversation})

            /*
            if(feedback){
                // Call api to store interview details in database
              await addInterview(feedback)
            }

            */

            console.log("Final-Conversation");

            console.log(session?.conversation);

            interviewSessions.delete(
                socket.id
            )
        }
    )




    //Disconnect
    socket.on(
        "disconnect",
        ()=>{
            interviewSessions.delete(
                socket.id
            )
            console.log("Disconnected",socket.id);
        }
    )

}

export default interviewSocket;