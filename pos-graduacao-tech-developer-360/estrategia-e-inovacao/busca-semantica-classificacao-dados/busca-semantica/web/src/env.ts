import { z } from "zod";

const envSchema = z.object({
  VITE_OMDB_API_KEY: z.string().min(1, "Missing VITE_OMDB_API_KEY."),
  VITE_GOOGLE_GEN_AI_API_KEY: z.string().min(1).optional(),
});

export const env = envSchema.parse(import.meta.env);
