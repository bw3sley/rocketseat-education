import { llmClassifier } from "./classifier"
import type { Category } from "../knn/classifier"

export async function classify(imageUrl: string): Promise<Category> {
  return llmClassifier(imageUrl)
}
