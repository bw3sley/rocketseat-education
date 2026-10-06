import type { Collection } from "chromadb";
import { GoogleGenAI } from "@google/genai";

import { env } from "../env";
import { OMDB_IMAGE_BASE_URL } from "../constants/chroma";

export async function queryWithGeminiEmbedding(collection: Collection, queryText: string, nResults: number) {
  if (!env.VITE_GOOGLE_GEN_AI_API_KEY) {
    throw new Error("Missing VITE_GOOGLE_GEN_AI_API_KEY.");
  }

  const genai = new GoogleGenAI({ apiKey: env.VITE_GOOGLE_GEN_AI_API_KEY });

  const response = await genai.models.embedContent({
    model: "models/text-embedding-004",
    contents: queryText,
    config: { taskType: "RETRIEVAL_QUERY" },
  });

  const queryEmbedding = response.embeddings?.[0]?.values;
  if (!queryEmbedding?.length) {
    throw new Error("Gemini returned no query embedding.");
  }

  return collection.query({ queryEmbeddings: [queryEmbedding], nResults });
}

export function queryWithDefaultEmbedding(collection: Collection, queryText: string, nResults: number) {
  return collection.query({ queryTexts: [queryText], nResults });
}

export function normalizeDistance(distance: number | null) {
  return distance === null ? null : ((1 - distance) + 1) / 2;
}

export function buildPosterUrl(imdbId: string) {
  const url = new URL(OMDB_IMAGE_BASE_URL);
  url.searchParams.set("apikey", env.VITE_OMDB_API_KEY);
  url.searchParams.set("i", imdbId);
  return url.toString();
}
