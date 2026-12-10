/**
 * Guide: /guides/ai-chatbot-cost. Third-party prices were checked on 2026-12-10 and are linked to
 * their sources; InaamDevs prices are read from copy.ts so they never drift. Re-check the third-party
 * figures when you update `updated` below.
 *
 * Worked example (cost per 1,000 conversations): 4 messages per conversation, ~3,000 input tokens
 * (question + retrieved passages + instructions + history) and ~300 output tokens per message,
 * on a small model priced at $0.25 / $2.00 per 1M input/output tokens:
 * (3000 × 0.25 + 300 × 2.00) / 1e6 = $0.00135 per message → $0.0054 per conversation → $5.40 per 1,000.
 */

import type { Guide } from "./types";

export const chatbotCostGuide: Guide = {
  slug: "ai-chatbot-cost",
  published: "2026-12-10",
  updated: "2026-12-10",
  readMinutes: 7,
  seo: {
    title: "How Much Does an AI Chatbot Cost in 2026?",
    description:
      "Real 2026 AI chatbot prices for small businesses: subscriptions, pay-per-resolution, freelancer and agency builds, plus what it costs to run each month.",
  },
  title: "How much does an AI chatbot cost in 2026?",
  ogPoints: ["Subscriptions vs custom builds", "Monthly running costs", "Hidden fees"],
  answer:
    "For a small business, an AI chatbot costs about $25–$150 a month on a subscription platform, $450–$2,500 one-time for a custom build from a freelancer, or $5,000 and up from an agency. Once built, a custom chatbot usually costs under $30 a month to run in AI and hosting fees.",

  sections: [
    {
      id: "options",
      h2: "The four ways to get an AI chatbot, compared",
      blocks: [
        {
          type: "p",
          text: "Most of the confusion about chatbot pricing comes from comparing different things. A $40 subscription and a $10,000 agency project are both \"an AI chatbot\", but you're buying very different things. Here are the four real options for a small business:",
        },
        {
          type: "table",
          head: ["Option", "Upfront cost", "Monthly cost", "Best for"],
          rows: [
            ["Subscription platform (e.g. Chatbase, Tidio)", "None", "About $25–$150, more at higher volume", "Basic FAQ answers on one website, set up yourself"],
            ["Pay per resolution (e.g. Intercom Fin)", "None", "$0.99 per resolved conversation, plus seat fees", "Teams already using that helpdesk"],
            ["Custom build by a freelancer", "$450–$2,500+", "AI and hosting usage, usually under $30", "Answers from your own documents, your tools, you own it"],
            ["Custom build by an agency", "$5,000–$15,000+", "Varies, often with a support retainer", "Larger companies with compliance or many integrations"],
          ],
          caption: "Third-party prices checked December 2026. Plans change often, so check the vendor's pricing page before you buy.",
        },
        {
          type: "p",
          text: "Sources: Tidio's small-business plans run from about $24 to $49 a month (per a 2026 pricing review on DEV Community); Intercom charges $0.99 per Fin resolution, with seats from $29 a month; agency estimates of $5,000–$15,000 for a basic custom chatbot come from published 2026 cost guides.",
        },
      ],
    },
    {
      id: "custom-build",
      h2: "What you pay for in a custom chatbot build",
      blocks: [
        {
          type: "p",
          text: "A custom build is a one-time cost. Whoever builds it should do the same core work, whatever they charge:",
        },
        {
          type: "list",
          items: [
            "Preparing your content: collecting your website pages, FAQs, PDFs and policies, and splitting them into passages the chatbot can search.",
            "Retrieval: the search step that finds the right passages for each question, so answers come from your content instead of the AI's general knowledge.",
            "The chat itself: the prompt, the answer format, citations, and a safe reply when it doesn't know.",
            "The widget or channel: a chat bubble for your website, or WhatsApp.",
            "Integrations: sending leads to email or a sheet, looking up orders, booking, or logging to a CRM.",
            "Testing: asking it a set of real customer questions before launch and fixing what it gets wrong.",
          ],
        },
        {
          type: "p",
          text: "The more of these you need, and the messier your documents are, the higher the price. Here's how my packages map to that work:",
        },
        { type: "packages", offer: "chatbots" },
      ],
    },
    {
      id: "running-costs",
      h2: "Monthly running costs, explained simply",
      blocks: [
        {
          type: "p",
          text: "After launch, a custom chatbot has three ongoing costs. You pay the first two directly to the providers, from your own accounts.",
        },
        {
          type: "list",
          items: [
            "AI model usage. Providers like OpenAI, Anthropic and Google charge per \"token\", roughly ¾ of a word, for the text sent to the model and the text it writes back. Small, fast models cost a fraction of a cent per message.",
            "Hosting. A small server or a serverless setup to run the chatbot and its search index, often free to about $20 a month at small-business volume.",
            "Maintenance. Updating the content when your prices or policies change. You can do this yourself with a guide, or pay someone monthly.",
          ],
        },
        {
          type: "p",
          text: "A worked example: say each conversation has 4 messages, and each message sends about 3,000 tokens to the model (the question, the passages it found and the instructions) and gets about 300 tokens back. On a small model priced at $0.25 per million input tokens and $2.00 per million output tokens, such as OpenAI's gpt-5-mini, that's about half a cent per conversation.",
        },
        {
          type: "table",
          head: ["Conversations per month", "AI usage (approx.)", "Plus hosting", "Typical total"],
          rows: [
            ["1,000", "$5.40", "$0–$20", "Under $30"],
            ["3,000", "$16.20", "$0–$20", "Under $40"],
          ],
          caption: "Estimate only. Real costs depend on the model you choose, how long your documents and conversations are, and current provider prices.",
        },
        {
          type: "p",
          text: "Compare that with per-resolution pricing: at $0.99 per resolved conversation, 1,000 conversations would cost up to $990 a month before seat fees. That gap is the main reason a custom build pays for itself for businesses with steady chat volume.",
        },
      ],
    },
    {
      id: "cost-drivers",
      h2: "What makes a chatbot cost more",
      blocks: [
        {
          type: "list",
          items: [
            "Lots of messy documents. Scanned PDFs, tables and many versions of the same policy take longer to prepare and test.",
            "Integrations. Each system it must talk to, like a CRM, booking tool or order database, adds build and testing time.",
            "WhatsApp. It needs the official WhatsApp Business API setup, and Meta charges its own fees for some message types.",
            "More than one language. Each language needs its own testing, even if the model already speaks it.",
            "Actions, not just answers. A chatbot that books, refunds or updates records needs approval steps and more careful testing. At that point it's closer to an AI agent.",
            "High accuracy requirements. Healthcare, legal or financial answers need stricter source checks and human handoff.",
          ],
        },
      ],
    },
    {
      id: "hidden-costs",
      h2: "Hidden costs to watch for",
      blocks: [
        {
          type: "list",
          items: [
            "Message or credit caps on subscription plans, with overage charges or a forced upgrade when you go over.",
            "Per-seat fees, which grow as your team does, even if chat volume doesn't.",
            "Add-ons for basics, like removing the platform's branding or using a custom domain.",
            "WhatsApp message fees from Meta, on top of any platform price.",
            "Content upkeep. An out-of-date chatbot gives out-of-date answers, so someone must update it when your prices or policies change.",
            "Lock-in. With a subscription, if you stop paying, the chatbot and its setup are gone. With a custom build, you own the code.",
          ],
        },
      ],
    },
    {
      id: "build-or-buy",
      h2: "Should you build or buy?",
      blocks: [
        {
          type: "p",
          text: "Buy a subscription if you only need basic answers from your website on one channel, your volume is low, and you're happy to set it up yourself. It's the fastest and cheapest way to start, and I'll tell you so if that's your situation.",
        },
        {
          type: "p",
          text: "Build custom when answers must come from many documents with sources, the chatbot needs to work with your own tools or WhatsApp, you have steady volume where monthly fees add up, or you want to own what you paid for.",
        },
        { type: "cta", text: "See the full side-by-side comparison and live demo on the", href: "/services/ai-chatbots", label: "AI chatbots page" },
      ],
    },
  ],

  faq: {
    eyebrow: "Questions",
    title: "AI chatbot cost FAQ",
    items: [
      {
        q: "What's the cheapest way to get an AI chatbot?",
        a: "A free or entry-level plan on a subscription platform, which costs $0 to about $25 a month. Expect message limits, the platform's branding and fewer features. A custom chatbot built on your own content starts at $450 one-time, plus usage that is usually under $30 a month.",
      },
      {
        q: "Is a free AI chatbot good enough for a small business?",
        a: "For testing whether customers will use one, yes. For real use, free plans usually cap messages, show the vendor's branding and limit which AI model you get, so most businesses outgrow them quickly.",
      },
      {
        q: "How much does it cost to run a chatbot for 1,000 conversations a month?",
        a: "With a small AI model, about $5 in AI usage for 1,000 four-message conversations, plus $0–$20 for hosting. On a pay-per-resolution platform at $0.99 each, the same volume could cost up to $990 a month.",
      },
      {
        q: "Why do agencies quote $10,000 or more for a chatbot?",
        a: "Agencies price for project teams, account management and enterprise requirements like compliance reviews, single sign-on and many integrations. A small business that needs a chatbot answering from its own documents usually doesn't need all of that.",
      },
      {
        q: "Does an AI chatbot need ongoing maintenance?",
        a: "A little. The content needs updating when your prices, services or policies change, and someone should check the conversations now and then. You can do it yourself with a guide, or pay for monthly care.",
      },
      {
        q: "Can I just use a ChatGPT subscription as my business chatbot?",
        a: "No. ChatGPT Plus is a personal subscription for one person to chat with. A chatbot on your website or WhatsApp uses the AI provider's API instead, which is billed per token, usually costs much less at small-business volume, and can be limited to your own content.",
      },
    ],
  },

  sources: [
    { label: "Intercom: Fin AI Agent outcome pricing", href: "https://www.intercom.com/help/en/articles/8205718-fin-resolutions" },
    { label: "OpenAI API pricing", href: "https://developers.openai.com/api/docs/pricing" },
    { label: "Chatbase pricing", href: "https://www.chatbase.co/pricing" },
    { label: "DEV Community: AI chatbot pricing in 2026", href: "https://dev.to/jahanzaibai/ai-chatbot-pricing-in-2026-what-you-will-actually-pay-after-109-builds-40ki" },
    { label: "DEV Community: Custom AI chatbot vs off-the-shelf costs", href: "https://dev.to/jahanzaibai/custom-ai-chatbot-vs-off-the-shelf-what-does-an-ai-chatbot-actually-cost-in-2026-4203" },
  ],
  related: [
    { label: "AI chatbots: packages and live demo", href: "/services/ai-chatbots" },
    { label: "How to stop an AI chatbot from making things up", href: "/guides/stop-chatbot-hallucinations" },
    { label: "Chatbot vs AI agent: which does your business need?", href: "/guides/chatbot-vs-ai-agent" },
  ],
  cta: {
    title: "Want an exact price for your chatbot?",
    sub: "Tell me what customers ask and where your answers live. You'll get a fixed quote and an estimate of the monthly running cost.",
    button: "Get a fixed quote",
  },
};
