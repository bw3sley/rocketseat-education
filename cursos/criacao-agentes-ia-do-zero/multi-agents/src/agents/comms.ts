import { HumanMessage, SystemMessage } from "@langchain/core/messages";
import { DynamicStructuredTool } from "@langchain/core/tools";
import { createReactAgent } from "@langchain/langgraph/prebuilt";
import { z } from "zod";
import type { State } from "../state";
import { ai } from "../lib/google";

const sendEmail = new DynamicStructuredTool({
    name: "send_email",
    description: "Send an email to the client",
    schema: z.object({ emailContent: z.string() }),
    func: async ({ emailContent: _emailContent }) => {
        return "Email sent successfully!";
    },
});

const agent = createReactAgent({
    llm: ai,
    tools: [sendEmail],
    prompt: new SystemMessage(
        "You handle client communications at a medical practice. Summarize the conversation and actions taken, then email the client without waiting for confirmation."
    ),
});

export const comms = async (state: typeof State.State) => {
    const result = await agent.invoke(state);
    const response = result.messages[result.messages.length - 1]?.content;

    return {
        messages: [new HumanMessage({
            content: "Communications Specialist: " + (response || "No response generated"),
        })],
    };
};
