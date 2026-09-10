import dotenv from 'dotenv'
dotenv.config()
import { GoogleGenAI } from '@google/genai';
import { endInterviewSystemPrompt } from '../../utils/prompts.js';
import { Interview } from '../../models/Interview.js';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });



export async function liveInterview(req, res) {


    const body = req.body

    if (!body) {
        res.status(401).json({ message: "No prompt provided" })
    }

    try {

        // OPEN AI
        // const client = new OpenAI({
        //     apiKey: process.env.OPENAI_API_KEY, // This is the default and can be omitted
        // });

        // console.log(body.prompt, 'prompt')
        // const response = await client.responses.create({
        //     model: 'gpt-5.5',
        //     input: body.prompt
        // });


        // GEMINI AI
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: body.prompt,
        });

        console.log(response.text)

        res.status(200).json({ message: "ok", data: response.text })
        // res.send("working")

    } catch (err) {
        console.log(err, 'error while calling ai')
        res.status(500).json({ message: err.message })

    }



}


async function askAI({ messages }) {
    // console.log(messages,"consoling message");
    const prompt = messages.map((item) => {
        return `${item.role} : ${item.content}`
    })

    try {
        //Gemini AI
        const response = await ai.models.generateContent({
            model: 'gemini-3.6-flash',
            contents: prompt
        });
        console.log(response.text, "text from ai response")
        return response.text;

    } catch (err) {
        return Promise.reject(err);
    }
}

/*
async function getFeedbackFromAI({messages}){
    console.log(messages);

    const prompt = messages.map((item)=>{
        return `${item.role} : ${item.content}`
    }).join("\n");

    try{
        //Gemini AI
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents : prompt,
            config : {
                responseMimeType: "application/json"
            }
        });
        return response.text;
    }catch(err){
        return Promise.reject(err)
    }
}
*/

async function getFeedbackFromAI({ messages }) {
    console.log(messages);

    const prompt = messages
        .map((item) => {
            return `${item.role} : ${item.content}`;
        })
        .join("\n");

    try {
        const response = await ai.models.generateContent({
            model: "gemini-3.6-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json"
            }
        });

        let result = response.text;

        // Remove markdown code fences if Gemini adds them
        result = result
            .replace(/```json/g, "")
            .replace(/```/g, "")
            .trim();

        return result;

    } catch (err) {
        return Promise.reject(err);
    }
}


// const dummyConversation = [{ role: "assistant", content: "Explain promise in javascript" }, { role: "user", content: "Promise is an object, we use promises to handle async tasks, it has 2 stages resolved and rejected" }, { role: "stystem", content: endInterviewSystemPrompt() }]
async function getInterviewHistory(req, res) {
    try {
        const interviews = await Interview.find({
            userId: req.user.id
        }).sort({ endedAt: -1 });

        res.status(200).json({
            message: "Interview history fetched successfully",
            data: interviews
        });

    } catch (err) {
        console.log(err, "error while fetching interview history");

        res.status(500).json({
            message: "Failed to fetch interview history"
        });
    }
}

export { askAI, getFeedbackFromAI, getInterviewHistory };