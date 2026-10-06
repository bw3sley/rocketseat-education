import { GoogleGenAI } from "@google/genai"
import { z } from "zod/v4"
import { outputConfig, prompt } from "./config"
import type { Category } from "../knn/classifier"

const responseSchema = z.array(z.object({ category: z.enum(["cat", "dog"]) })).min(1)

async function readImg(imageUrl: string): Promise<{ data: string; mimeType: string }> {
  const response = await fetch(imageUrl)
  if (!response.ok) {
    throw new Error(`Could not fetch image (${response.status})`)
  }

  const mimeType = response.headers.get("content-type")?.split(";")[0] ?? "image/jpeg"
  const data = Buffer.from(await response.arrayBuffer()).toString("base64")
  return { data, mimeType }
}

export async function llmClassifier(imageUrl: string): Promise<Category> {
  const image = await readImg(imageUrl)
  const genai = new GoogleGenAI({ apiKey: process.env.GOOGLE_GENAI_API_KEY })
  const response = await genai.models.generateContent({
    model: "gemini-2.0-flash",
    contents: [{ inlineData: image }, { text: prompt }],
    config: outputConfig,
  })

  if (!response.text) {
    throw new Error("LLM returned an empty response")
  }

  return responseSchema.parse(JSON.parse(response.text))[0].category
}
