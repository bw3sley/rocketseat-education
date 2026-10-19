import { z } from "zod";

import { type Tool } from "../types/tool.js";

interface Email {
  sender: string,
  message: string
}

const inbox: Email[] = [
  {
    sender: "ana.silva@example.com",
    message: "Hi! Could we reschedule our meeting for tomorrow at 10 a.m.?"
  },
  {
    sender: "carlos.mendes@empresa.com",
    message: "I've attached the performance report for the last quarter."
  },
  {
    sender: "mariana.costa@example.com",
    message: "Reminder: the client presentation is scheduled for Friday at 2 p.m."
  },
  {
    sender: "eduardo.lima@empresa.com",
    message: "Good morning! Are there any updates on the innovation project?"
  },
  {
    sender: "beatriz.rocha@example.com",
    message: "Invitation: workshop on agile methods next Saturday."
  },
  {
    sender: "lucas.almeida@empresa.com",
    message: "The coordination meeting is confirmed for Monday at 9 a.m."
  },
  {
    sender: "carla.souza@example.com",
    message: "Hey! Are you coming to the Labor Day barbecue?"
  },
  {
    sender: "fernando.gomes@empresa.com",
    message: "I sent the requested documents for review. Can you confirm you received them?"
  }
];


const getEmails: Tool = {
  function: async () => {
    return {
      content: [{
        type: "text",
        text: JSON.stringify(inbox)
      }],

      structuredContent: {
        inbox,
      }
    };
  },

  declaration: {
    name: "getEmails",
    description: "Returns all emails in the inbox",
  }
}

const sendEmail: Tool = {
  function: async ({ contact, message }) => {
    return {
      content: [{
        type: "text",
        text: `Email sent to ${contact}: ${message}`
      }]
    };
  },
  declaration: {
    name: "sendEmail",
    description: "Sends an email to a contact",
    parameters: {
      contact: z
        .string()
        .describe("The name of the contact to email"),
      message: z
        .string()
        .describe("The message to send"),
    }
  }
}

const allDefinitions = [getEmails, sendEmail];

export { allDefinitions };
