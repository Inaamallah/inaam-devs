/**
 * Guide: /guides/chatbot-vs-ai-agent. Prices and timelines come from copy.ts packages; the comparison
 * reflects the definitions used across the site (FAQ, service pages).
 */
import type { Guide } from "./types";

export const chatbotVsAgentGuide: Guide = {
  slug: "chatbot-vs-ai-agent",
  published: "2026-12-10",
  updated: "2026-12-10",
  readMinutes: 6,
  seo: {
    title: "Chatbot vs AI Agent: Which Do You Need?",
    description:
      "The difference between an AI chatbot and an AI agent, with examples, costs and a 5-question checklist to decide which your business needs first.",
  },
  title: "Chatbot vs AI agent: which does your business need?",
  answer:
    "A chatbot answers questions in a conversation. An AI agent takes actions in your tools, like updating a CRM, booking a slot or sending a follow-up. If the job ends when someone gets an answer, you need a chatbot. If it ends in manual work, you need an agent, or a chatbot with an agent behind it.",
  ogPoints: ["Answers vs actions", "Real examples", "A 5-question checklist"],
  sections: [
    {
      id: "definitions",
      h2: "The difference in one sentence each",
      blocks: [
        {
          type: "list",
          items: [
            "An AI chatbot holds a conversation and answers questions, ideally only from your own content, with sources.",
            "An AI agent is given a goal, decides the steps, and uses your tools to complete them: it reads, looks things up, writes records and sends messages.",
          ],
        },
        {
          type: "p",
          text: "Both use the same kind of language model. The difference is what they're allowed to do. A chatbot's output is a reply. An agent's output is a change in one of your systems.",
        },
      ],
    },
    {
      id: "compare",
      h2: "Side by side",
      blocks: [
        {
          type: "table",
          head: ["", "AI chatbot", "AI agent"],
          rows: [
            ["What it produces", "An answer in a conversation", "Actions in your tools"],
            ["Typical example", "Answers questions about prices, hours and policies", "Reads each new enquiry, scores it, logs it in the CRM and drafts a reply"],
            ["Where it runs", "Website chat, WhatsApp, an internal help page", "Behind the scenes: email, forms, CRM, calendar, spreadsheets"],
            ["Main risk", "A wrong answer", "A wrong action"],
            ["Main safeguard", "Answer only from your content, cite sources, hand off", "Rules, approval before important actions, an activity log"],
            ["My starting price", "From $450, about 1–2 weeks", "From $800, about 2 weeks"],
          ],
          caption: "Prices are starting points for a one-time build; running costs are separate and usually small.",
        },
      ],
    },
    {
      id: "examples",
      h2: "Which one fits these common jobs?",
      blocks: [
        {
          type: "table",
          head: ["The job", "Best fit", "Why"],
          rows: [
            ["Customers ask the same questions every day", "Chatbot", "The job ends when they get a correct answer"],
            ["Staff can't find answers in handbooks and policies", "Chatbot (knowledge assistant)", "It's search plus an answer with the source"],
            ["New leads wait hours for a reply", "Agent", "Someone has to read, sort, log and follow up"],
            ["Details are copied from emails into a CRM or sheet", "Agent", "It's data entry between tools"],
            ["Customers ask, then want to book", "Both", "The chatbot answers; an agent checks availability and books"],
            ["Orders and shipping questions", "Both", "Answers need a live lookup in your order system"],
          ],
        },
      ],
    },
    {
      id: "both",
      h2: "When you need both",
      blocks: [
        {
          type: "p",
          text: "Many real projects combine them. The customer talks to a chatbot. When the conversation turns into a task, like a booking, an order lookup or a callback, an agent behind it does the work and the chatbot confirms the result.",
        },
        {
          type: "p",
          text: "You don't have to build both at once. Starting with the chatbot gets answers right first; the agent can be added later on the same foundation.",
        },
      ],
    },
    {
      id: "checklist",
      h2: "Five questions to decide",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            "When the conversation ends, is the job done? If yes, start with a chatbot.",
            "Does someone on your team copy, update or send something afterwards? That part is agent work.",
            "Which tools would it need to use? List them; each one is an integration.",
            "What must a person approve before it happens? Those become approval points in the agent.",
            "What happens if it gets one wrong? The higher the cost of a mistake, the more checks and approvals it needs.",
          ],
        },
        {
          type: "p",
          text: "If you're still unsure, start with the smallest version that removes the most repetitive work, and measure it for a few weeks.",
        },
      ],
    },
    {
      id: "start",
      h2: "How to get started",
      blocks: [
        { type: "cta", text: "If your job ends in an answer, see", href: "/services/ai-chatbots", label: "AI chatbots" },
        { type: "cta", text: "If it ends in manual work, see", href: "/services/ai-agents", label: "AI agents" },
      ],
    },
  ],
  faq: {
    eyebrow: "Questions",
    title: "Chatbot vs agent FAQ",
    items: [
      {
        q: "Is ChatGPT a chatbot or an AI agent?",
        a: "Used as a chat window, ChatGPT is a chatbot. When it's given tools, like browsing or running code, and decides on its own to use them to reach a goal, it's acting as an agent. The same is true of the systems I build: the tools and permissions make the difference.",
      },
      {
        q: "Are AI agents risky for a small business?",
        a: "They can be if they act without limits. Well-built agents follow written rules, ask for approval before anything leaves the business, log every step and report failures instead of hiding them. Start with one well-defined task.",
      },
      {
        q: "Can a chatbot become an agent later?",
        a: "Yes. A chatbot built on your content is often the first step. Agent actions, like booking or logging leads, can be added later once the answers are reliable.",
      },
      {
        q: "Which is cheaper, a chatbot or an agent?",
        a: "A chatbot is usually cheaper to build because it answers rather than acts. My packages start at $450 for a website chatbot and $800 for a single-task agent. Running costs for both are usually small and depend on volume.",
      },
      {
        q: "Should I use Zapier or n8n instead of an AI agent?",
        a: "If the task is a few fixed steps between popular apps, a no-code automation is often enough. Use an AI agent when the work needs judgement, like reading messy emails, deciding what a lead needs or writing a reply.",
      },
    ],
  },
  sources: [],
  related: [
    { label: "AI agents: packages and live demo", href: "/services/ai-agents" },
    { label: "AI chatbots: packages and live demo", href: "/services/ai-chatbots" },
    { label: "How much does an AI chatbot cost in 2026?", href: "/guides/ai-chatbot-cost" },
  ],
  cta: {
    title: "Not sure which one you need?",
    sub: "Describe the job in a few sentences. I'll tell you honestly whether it's a chatbot, an agent, a simple automation, or nothing at all.",
    button: "Ask me",
  },
};
