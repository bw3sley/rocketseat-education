import { ChatPromptTemplate, MessagesPlaceholder } from "@langchain/core/prompts";
import { z } from "zod";
import { ai } from "../lib/google";
import type { State } from "../state";

const routingTool = {
    name: "routingTool",
    description: "Select the next agent to handle the client's request",
    schema: z.object({
        next: z.enum(["financial", "scheduling", "comms"]),
    }),
};

const prompt = ChatPromptTemplate.fromMessages([
    ["system", "You are the supervisor of a medical practice. Choose the best action for the client based on the conversation. Once the request is handled, call the communications specialist to email the client. The graph ends after that step."],
    new MessagesPlaceholder("messages"),
    ["human", "Choose the next agent: 'financial', 'scheduling', or 'comms'. Choose 'comms' when no other action is needed."],
]);

export const orchestrator = async (state: typeof State.State) => {
    const chain = prompt.pipe(ai.bindTools([routingTool]));
    const response = await chain.invoke({ messages: state.messages });
    const next = response.tool_calls?.[0]?.args.next;

    return { nextNode: next ?? "comms" };
};
