import "dotenv/config";

import { ChatGoogleGenerativeAI } from "@langchain/google-genai";

export const ai = new ChatGoogleGenerativeAI({
    model: process.env.GOOGLE_MODEL ?? "gemini-3.8-flash",
    apiKey: process.env.GOOGLE_API_KEY
})
