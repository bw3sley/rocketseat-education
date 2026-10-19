import { z } from "zod";

import { type Tool } from "../types/tool.js";

interface Event {
  title: string,
  time: string,
  attendees: string[]
}

interface Calendar {
  [key: string]: Event[]
}

const calendar: Calendar = {
  "2025-04-29": [{
    "title": "Project planning meeting",
    "time": "10:00",
    "attendees": ["Ana Silva", "Carlos Mendes", "João Pereira"]
  }],
  "2025-04-30": [{
    "title": "Quarterly results presentation",
    "time": "15:30",
    "attendees": ["Mariana Costa", "Eduardo Lima"]
  }],
  "2025-05-01": [
    {
      "title": "Labor Day holiday",
      "time": "00:00",
      "attendees": ["Ana Silva"]
    },
    {
      "title": "Family barbecue",
      "time": "13:00",
      "attendees": ["Rafael Oliveira", "Carla Souza", "Beatriz Rocha"]
    }
  ],
  "2025-05-02": [
    {
      "title": "Team lunch",
      "time": "12:30",
      "attendees": ["Carla Souza", "Rafael Oliveira"]
    },
    {
      "title": "Meeting with external client",
      "time": "17:00",
      "attendees": ["Carlos Mendes", "Mariana Costa"]
    }
  ],
  "2025-05-03": [{
    "title": "Innovation workshop",
    "time": "09:00",
    "attendees": ["Beatriz Rocha", "Fernando Gomes", "Lucas Almeida"]
  }],
  "2025-05-04": [
    {
      "title": "Individual feedback meeting",
      "time": "16:00",
      "attendees": ["Ana Silva", "João Pereira"]
    },
    {
      "title": "Brainstorming session for a new product",
      "time": "18:30",
      "attendees": ["Ana Silva", "João Pereira", "Eduardo Lima"]
    }
  ],
  "2025-05-05": [{
    "title": "Presentation to leadership",
    "time": "14:00",
    "attendees": ["Carlos Mendes", "Mariana Costa", "Lucas Almeida"]
  }]
}

const getTodayDate: Tool = {
  function: async () => {
    return {
      content: [{
        type: "text",
        text: new Date().toLocaleDateString("en-CA")
      }]
    }
  },

  declaration: {
    name: "getTodayDate",
    description: "Returns today's date in YYYY-MM-DD format"
  }
}

const getEvents: Tool = {
  function: async ({ date }) => {
    const events = calendar[date] ?? [];

    return {
      content: [{
        type: "text",
        text: JSON.stringify(events)
      }],

      structuredContent: {
        events,
      }
    }
  },
  declaration: {
    name: "getEvents",
    description: "Returns calendar events for a given day",
    parameters: {
      date: z.string().describe("The date to retrieve events for, in YYYY-MM-DD format"),
    }
  }
}

const scheduleEvent: Tool = {
  function: async ({ title, date, time, attendees }) => {
    const eventList = calendar[date] ?? [];
    
    eventList.push({
      title: title,
      time: time,
      attendees: attendees ?? []
    });

    calendar[date] = eventList;
    
    return {
      content: [{
        type: "text",
        text: "Event added successfully!"
      }]
    }
  },
  declaration: {
    name: "scheduleEvent",
    description: "Schedules a new calendar event",
    parameters: {
      title: z.string().describe("The event title"),
      date: z.string().describe("The event date, in YYYY-MM-DD format"),
      time: z.string().describe("The event time, in HH:MM format"),
      attendees: z.array(z.string()).describe("Names of people invited to the event").optional(),
    }
  }
}

const rescheduleEvent: Tool = {
  function: async ({ title, date, newTime }) => {
    const eventList = calendar[date] ?? [];
    const eventIndex = eventList.findIndex(obj => obj.title === title);
    const event = eventIndex === -1 ? undefined : eventList[eventIndex];
    const result = event ? "Event rescheduled successfully!" : "Event not found";

    if (event) {
      event.time = newTime;
    }

    return {
      content: [{
        type: "text",
        text: result
      }]
    }
  },
  declaration: {
    name: "rescheduleEvent",
    description: "Reschedules a calendar event to a new time",
    parameters: {
      title: z.string().describe("The title of the event to reschedule"),
      date: z.string().describe("The event date, in YYYY-MM-DD format"),
      newTime: z.string().describe("The new event time, in HH:MM format"),
    }
  }
}

const allDefinitions = [getTodayDate, getEvents, scheduleEvent, rescheduleEvent];

export { allDefinitions };
