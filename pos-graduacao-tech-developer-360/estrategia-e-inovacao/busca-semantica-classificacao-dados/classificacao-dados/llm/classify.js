import { GoogleGenAI } from "@google/genai"

import fs from "node:fs"

dotenv.config()

const genai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })

const embeddings = JSON.parse(fs.readFileSync("../nearest-neighbor/embeddings.json", "utf-8"))

const testInstances = embeddings.filter(embedding => embedding["split"] === "test").map(embedding => {
    return {
        trueClass: embedding["class"],
        path: "../nearest-neighbor/" + embedding["path"].slice(1) 
    }
})

function readImg(path) {
    return fs.readFileSync(path, { encoding: "base64" })
}

function toInlineData(imgBase64) {
    return {
        inlineData: {
            mimeType: "image/jpeg",
            data: imgBase64
        }
    }
}

const prompt = `Classify the image above into one of the following categories: 'cat', 'dog', or 'other'. Provide only the category name as the output. Return the color of the image as well in the format: 'category: color'. If the image is not a cat or dog, return 'other: color'.`

const outputConfig = {
    responseMimeType: "application/json",
    responseSchema: {
        type: "array",
        items: {
            type: "object",
            properties: {
                category: {
                    type: "string",
                    enum: ["dog", "cat"]
                }
            }
        }
    }
}

const image = await genai.files.upload({
    file: testPaths[50],
    config: { mimeType: "image/jpeg" }
})

async function geminiRequest(contents) {
    const response = await genai.models.generateContent({
        model: "gemini-2.0-flash",
        contents,
        config: outputConfig
    })
}

async function llmClassifier(path) {
    const imgBase64 = readImg(path)
    const imgInlineData = toInlineData(imgBase64)

    const contents = [imgInlineData, { text: prompt }]
    
    const response = await geminiRequest(contents)

    return JSON.parse(response.text)[0].category
}

function calculateAccuracy(results) {
    let nCorrect = 0

    for (const result of results) {
        if (result["predictedClass"] === result["trueClass"]) {
            nCorrect++
        }
    }

    return nCorrect / results.length
}

const requests = testInstances.map(instance => llmClassifier(instance.path);

await Promise.all(requests)

console.log(requests)

for (let i = 0; i < testInstances.length; i++) {
    testInstances[i]["predictedClass"] = await requests[i]
}

console.log(calculateAccuracy(testInstances))