import { zodResponseFormat, zodTextFormat } from "openai/helpers/zod.mjs";
import { client } from "@/lib/openai";
import { z } from "zod";
import type { ChatCompletionMessageParam, ChatCompletionTool } from "openai/resources/chat/completions/completions.mjs";
import { productsOutOfStock } from "@/db/init";
import { productsInStock } from "@/db/init";
import { AiResponseRefusalError } from "../errors/ai-response-refusal-error";
import type { ReadStream } from "node:fs";

export const productSchema = z.object({
  products: z.array(z.string()),
});

const tools: ChatCompletionTool[] = [
  {
    type: "function",
    function: {
      name: "products_in_stock",
      description: "List the products that are currently in stock.",
      parameters: {
        type: "object",
        properties: {},
        additionalProperties: false,
      },
      strict: true,
    },
  },
  {
    type: "function",
    function: {
      name: "products_out_of_stock",
      description: "List the products that are currently out of stock.",
      parameters: {
        type: "object",
        properties: {},
        additionalProperties: false,
      },
      strict: true,
    },
  },
];

const toolsMap: Record<string, () => string[]> = {
  products_in_stock: productsInStock,
  products_out_of_stock: productsOutOfStock,
};

const parseFinalResponse = async (messages: ChatCompletionMessageParam[]) => {
  const completion = await client.chat.completions.parse({
    model: "gpt-4o-mini",
    max_tokens: 256,
    response_format: zodResponseFormat(productSchema, "products_schema"),
    messages,
  });

  if (completion.choices[0].message.refusal) {
    throw new AiResponseRefusalError();
  }

  return completion.choices[0].message.parsed;
}

export const generateCompletion = async (messages: ChatCompletionMessageParam[]) => {
    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      max_tokens: 256,
      tools,
      messages,
    });

  if (completion.choices[0].message.refusal) {
    throw new AiResponseRefusalError();
  }

  return completion;
}

export const generateProducts = async (message: string) => {
  const messages: ChatCompletionMessageParam[] = [
    {
      role: "developer",
      content:
        "Use the available functions to get real product data. Then return a list of product names that meet the user\"s needs.",
    },
    {
      role: "user",
      content: message,
    },
  ];

  const completion = await generateCompletion(messages);

  const { tool_calls } = completion.choices[0].message;

  if (tool_calls) {
    messages.push(completion.choices[0].message);

    for (const toolCall of tool_calls) {
      if (toolCall.type !== "function") continue;

      const fn = toolsMap[toolCall.function.name];

      if (!fn) continue;

      messages.push({
        role: "tool",
        tool_call_id: toolCall.id,
        content: JSON.stringify(fn()),
      });
    }
  }

  return parseFinalResponse(messages);
};

export const generateCart = async (input: string, products: string[]) => {
  const response = await client.responses.parse({
    model: "gpt-4o-mini",
    instructions: `Retorne uma lista de até 5 produtos que satisfação a necessidade do usuário. Os produtos disponíveis são os seguintes: ${JSON.stringify(products)}`,
    input,
    tools: [
      {
        type: "file_search",
        vector_store_ids: ["vs_6813d154e3c88191ab8aacfc66052e7e"],
      }
    ],
    text: {
      format: zodTextFormat(productSchema, "cart"),
    }
  })

  if (!response.output_parsed) {
    return null;
  }

  return response.output_parsed;
}

export const uploadFile = async (file: ReadStream) => {
  const uploaded = await client.files.create({
    file,
    purpose: 'assistants',
  });

  console.log(uploaded);
}

export const createVectorStore = async () => {
  const vectorStore = await client.vectorStores.create({
    name: 'node-ia-vector-store',
    file_ids: ['file-2GMRzcyTDZp1HjxEx5pfd1']
  })
 
  console.log(vectorStore);
}