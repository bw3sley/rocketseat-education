import { GoogleGenAI, mcpToTool, type Content } from "@google/genai";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import dotenv from "dotenv";
import readline from "readline";
import { fileURLToPath } from "node:url";

dotenv.config();

const apiKey = process.env.GOOGLE_GENAI_API_KEY;

if (!apiKey) {
    throw new Error("GOOGLE_GENAI_API_KEY is required");
}

const ai = new GoogleGenAI({ apiKey });

const serverParams = new StdioClientTransport({
    command: process.execPath,
    args: [fileURLToPath(new URL("./index.js", import.meta.url))]
});

const client = new Client({
    name: "secretary-client",
    version: "1.0.0"
});

await client.connect(serverParams);

const contents: Content[] = [];

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

while (true) {
    const query = await new Promise<string>(resolve => {
        rl.question("You: ", resolve);
    });

    contents.push({
        role: "user",
        parts: [{ text: query }]
    });

    const response = await ai.models.generateContent({
        model: "gemini-2.5-pro",
        contents,
        config: {
            tools: [mcpToTool(client)]
        }
    });

    contents.push(...(response.automaticFunctionCallingHistory?.slice(1) ?? []));

    const modelContent = response.candidates?.[0]?.content;
    
    if (modelContent) {
        contents.push(modelContent);
    }

    console.log("AI:", response.text ?? "No text response was returned.");
}
