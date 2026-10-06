import { z } from "zod";

export const searchFormSchema = z.object({
  queryText: z
    .string()
    .trim()
    .min(3, "Digite pelo menos 3 caracteres.")
    .max(500, "Máximo de 500 caracteres."),
});

export type SearchFormValues = z.infer<typeof searchFormSchema>;
