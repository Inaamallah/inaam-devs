import { chatbotCostGuide } from "./ai-chatbot-cost";

/** All guides, newest first. The /guides index, sitemap and llms.txt read this list. */
export const guides = [chatbotCostGuide] as const;

export const guidesIndex = {
  eyebrow: "Guides",
  title: "Plain answers about AI for small businesses",
  sub: "What things cost, how they work and when they're worth it, written from building them.",
  seo: {
    title: "Guides: AI Chatbots and Agents for Small Businesses",
    description: "Plain-English guides on AI chatbot and agent costs, how they work and when they're worth it, from a developer who builds them.",
  },
} as const;
