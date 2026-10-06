import { ChromaClient } from "chromadb";

import csv from "csv-parser";

import fs from "node:fs"

import { GoogleGenAI } from "@google/genai";

const genai = new GoogleGenAI({ apiKey: process.env.GOOGLE_GEN_AI_API_KEY });

const chromaClient = new ChromaClient();
const collection = await chromaClient.getOrCreateCollection({ name: "movies_gemini" })

const ids = [];
const documents = [];
const metadatas = []

fs.createReadStream("mpst_full_data.csv").pipe(csv()).on("data", (row) => {
    const document = { "title": row["title"], "tags": row["tags"], "synopsis": row["plot_synopsis"] }

    ids.push(row["imdb_id"]);
    documents.push(JSON.stringify(document));
    metadatas.push(document);
}).on("end", async () => {
    let startIndex = 0

    while (startIndex < ids.length) {
        let endIndex = startIndex + 100;

        console.log(`Embedding documents from ${startIndex} to ${endIndex}`)

        const documentsToEmbed = documents.slice(startIndex, endIndex);

        const response = await genai.models.embedContent({
            model: "models/text-embedding-004",
            contents: documentsToEmbed,
            config: { "task_type": "retrieval_document" }
        });

        console.log(`Adding documents from ${startIndex} to ${endIndex}`)

        await collection.add({
            ids: ids.slice(startIndex, endIndex),
            embeddings: response.embeddings.map(e => e.values),
            metadatas: metadatas.slice(startIndex, endIndex),
        });

        startIndex = endIndex;
    }

    console.log("Done!")
})
