import { HumanMessage, SystemMessage } from "@langchain/core/messages";
import { DynamicStructuredTool } from "@langchain/core/tools";
import { createReactAgent } from "@langchain/langgraph/prebuilt";
import { z } from "zod";
import type { State } from "../state";
import { ai } from "../lib/google";

const payBill = new DynamicStructuredTool({
    name: "pay_bill",
    description: "Pay the client's bill",
    schema: z.object({}),
    func: async () => {
        console.log("Paying the client's bill...");
        return "Bill paid successfully!";
    },
});

const createBill = new DynamicStructuredTool({
    name: "create_bill",
    description: "Create a bill for the client to pay, using the specified amount in Brazilian reais",
    schema: z.object({ price: z.number() }),
    func: async ({ price }) => {
        console.log(`Creating a bill of ${price} reais for the client...`);
        return `Bill of ${price} reais created successfully!`;
    },
});

const getBill = new DynamicStructuredTool({
    name: "get_bill",
    description: "Get the client's bill",
    schema: z.object({}),
    func: async () => {
        console.log("Getting the client's bill...");
        return "The client's bill is 300 reais.";
    },
});

const agent = createReactAgent({
    llm: ai,
    tools: [payBill, createBill, getBill],
    prompt: new SystemMessage(
        "You are a financial analyst at a medical practice. Review the conversation and take the best action to help the client."
    ),
});

export const financial = async (state: typeof State.State) => {
    const result = await agent.invoke(state);
    const response = result.messages[result.messages.length - 1]?.content;

    return {
        messages: [new HumanMessage({
            content: "Financial Specialist: " + (response || "No response generated"),
        })],
    };
};
