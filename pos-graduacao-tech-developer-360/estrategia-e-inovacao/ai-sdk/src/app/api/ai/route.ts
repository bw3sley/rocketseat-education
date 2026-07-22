import { openrouter } from "@/ai/open-router";

import { tools } from "@/ai/tools";

import {
  convertToModelMessages,
  createUIMessageStreamResponse,
  isStepCount,
  streamText,
  toUIMessageStream,
  tool,
  type UIMessage,
} from "ai";

export async function POST(request: Request) {
  const { messages }: { messages: UIMessage[] } = await request.json()

  const result = streamText({
    model: openrouter.chat('openai/gpt-4o-2024-11-20'),
    messages: await convertToModelMessages(messages),
    system: "Sempre responda em markdown sem aspas no início ou fim da mensagem.",
    tools,
    stopWhen: isStepCount(5),
    onStepFinish({ toolResults }) {
      console.log(toolResults)
    }
  })

  return createUIMessageStreamResponse({
    stream: toUIMessageStream({ stream: result.stream }),
  });
}
