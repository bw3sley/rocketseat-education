import { HumanMessage, SystemMessage } from "@langchain/core/messages";
import { DynamicStructuredTool } from "@langchain/core/tools";
import { createReactAgent } from "@langchain/langgraph/prebuilt";
import { z } from "zod";
import { ai } from "../lib/google";
import type { State } from "../state";

const scheduleAppointment = new DynamicStructuredTool({
    name: "schedule_appointment",
    description: "Schedule a new appointment",
    schema: z.object({}),
    func: async () => {
        console.log("Scheduling an appointment...");
        return "Appointment scheduled successfully!";
    },
});

const rescheduleAppointment = new DynamicStructuredTool({
    name: "reschedule_appointment",
    description: "Reschedule an appointment",
    schema: z.object({}),
    func: async () => {
        console.log("Rescheduling an appointment...");
        return "Appointment rescheduled successfully!";
    },
});

const cancelAppointment = new DynamicStructuredTool({
    name: "cancel_appointment",
    description: "Cancel an appointment",
    schema: z.object({}),
    func: async () => {
        console.log("Canceling an appointment...");
        return "Appointment canceled successfully!";
    },
});

const agent = createReactAgent({
    llm: ai,
    tools: [scheduleAppointment, rescheduleAppointment, cancelAppointment],
    prompt: new SystemMessage(
        "You manage appointments at a medical practice. You need no additional information to schedule, reschedule, or cancel an appointment. Review the conversation and take the appropriate action without asking the client questions."
    ),
});

export const scheduling = async (state: typeof State.State) => {
    const result = await agent.invoke(state);
    const response = result.messages[result.messages.length - 1]?.content;

    return {
        messages: [new HumanMessage({
            content: "Scheduling Specialist: " + (response || "No response generated"),
        })],
    };
};
