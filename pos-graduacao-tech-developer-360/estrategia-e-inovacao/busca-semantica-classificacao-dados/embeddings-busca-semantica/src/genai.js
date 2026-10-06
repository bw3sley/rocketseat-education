import { cos_sim } from "@huggingface/transformers";

import { GoogleGenAI } from "@google/genai";

const genai = new GoogleGenAI({ apiKey: process.env.GOOGLE_GEN_AI_API_KEY })

async function embedWithGoogle(text) {
    return genai.models.embedContent({
        model: "models/text-embedding-004",
        contents: [text]
    }).then(r => r.embeddings[0].values);
}

console.log(cos_sim(await embedWithGoogle("Hello World"), await embedWithGoogle("Hi, my name is Wesley")));