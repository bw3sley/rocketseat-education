import { cos_sim } from "@huggingface/transformers"
import { ImageEmbedder } from "./embedder"

export type Category = "cat" | "dog"

export type KnowledgeEmbedding = {
  embedding: number[]
  class: Category
  split: string
}

export async function knnClassifier(imageUrl: string, k: number, knowledgeBase: KnowledgeEmbedding[]): Promise<Category> {
  const imageEmbedding = await ImageEmbedder.embedImg(imageUrl)
  const nearest = knowledgeBase
    .map((entry) => ({ distance: cos_sim(imageEmbedding, entry.embedding), category: entry.class }))
    .sort((a, b) => b.distance - a.distance)
    .slice(0, k)

  if (nearest.length === 0) {
    throw new Error("KNN knowledge base is empty")
  }

  const counts: Record<Category, number> = { cat: 0, dog: 0 }
  for (const neighbor of nearest) {
    counts[neighbor.category]++
  }

  return counts.cat >= counts.dog ? "cat" : "dog"
}
