import { GoogleGenAI } from "@google/genai";
import { SYSTEM_PROMPT } from "../utils/system_prompt.js";


export async function MessageToAI(req,res) {

    // console.log(req.body);
    const { message, history } = req.body;

    // Validation
    if (!message || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: "Message is required",
      });
    }

    const updatedHistory = [
        ...history,
        {
            role:"user",
            parts:[{ text: message }]
        }
    ]

    const ai = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY
    });
    try {
       const chat = await ai.models.generateContent({
        model:'gemini-3.5-flash',
        contents: updatedHistory,
        config: {
            systemInstruction: SYSTEM_PROMPT,

            // More controlled & stable
            temperature: 0.2,

             // Prevent very long responses
             maxOutputTokens: 600,

             // Better focused response
             topP: 0.8, // Controls probability selection.Lower = safer and more focused.
             topK: 20, // Limits word choices.Smaller value = more controlled outputs.

            //  Force plain/text
            responseMimeType: "text/plain"
        }
       }) 

       const response = chat.candidates[0].content.parts[0].text;

       return res.status(200).json({
        success: true,
        data: response,
        message: "Helped Successfully"
       })
    } catch (error) {
        console.error("AI Error:", error);
        res.status(500).json({
            success: false,
            message: "AI generation failed"
        })
    }
}