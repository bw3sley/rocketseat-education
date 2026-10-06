import fs from "node:fs/promises"
import { z } from "zod/v4"
import { knnClassifier, type Category } from "./classifier"

const embeddingSchema = z.array(z.object({
  embedding: z.array(z.number()),
  class: z.enum(["cat", "dog"]),
  split: z.string(),
}))

let knowledgeBase: z.infer<typeof embeddingSchema> | null = null

export async function init() {
  const contents = await fs.readFile("../nearest-neighbor/embeddings.json", "utf-8")
  knowledgeBase = embeddingSchema.parse(JSON.parse(contents)).filter((entry) => entry.split === "train")
}

export async function classify(imageUrl: string, k: number): Promise<Category> {
  if (knowledgeBase === null) {
    await init()
  }

  return knnClassifier(imageUrl, k, knowledgeBase!)
}
