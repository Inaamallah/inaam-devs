import { chatbotCostGuide } from "./ai-chatbot-cost";
import { chatbotVsAgentGuide } from "./chatbot-vs-ai-agent";
import { hallucinationGuide } from "./stop-chatbot-hallucinations";

/** All guides, newest first. The /guides index, sitemap and llms.txt read this list. */
export const guides = [hallucinationGuide, chatbotVsAgentGuide, chatbotCostGuide] as const;

export const guidesIndex = {
  eyebrow: "Guides",
  title: "Plain answers about AI for small businesses",
  sub: "What things cost, how they work and when they're worth it, written from building them.",
  seo: {
    title: "AI Chatbot and Agent Guides for Small Businesses",
    description: "Plain-English guides on AI chatbot and agent costs, how they work and when they're worth it, from a developer who builds them.",
  },
} as const;
