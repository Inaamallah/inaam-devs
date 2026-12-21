/**
 * Copy for /services/ai-agents. Packages and prices come from copy.ts, proof from projects.ts.
 * Facts confirmed by Inaam on 2026-12-10: agents are built in custom code (Python, LangGraph, FastAPI),
 * with n8n or Make used when that's simpler and cheaper for the client; running costs are estimated
 * per project in the proposal.
 */

export const agentPage = {
  slug: "ai-agents",
  name: "AI agents",
  seo: {
    title: "AI Agent Development for Small Businesses",
    description:
      "Custom AI agents and workflow automation that qualify leads, update your CRM and draft follow-ups for your approval. From $800. Try the live demo.",
  },

  hero: {
    eyebrow: "Service · AI agents",
    title: "AI agents that follow up every lead and answer every call",
    answer:
      "I build custom AI agents and voice agents for small businesses so fewer leads go cold and fewer calls go unanswered. An agent reads an enquiry, email or form, decides what to do, and does it in your tools: it updates the CRM, drafts the follow-up and notifies the right person. You set the rules and approve anything important before it goes out. Builds start at $800 as a one-time, fixed price.",
    facts: ["Live in about 2 weeks", "From $800, one-time", "You approve before it acts", "You own the code"],
  },

  difference: {
    eyebrow: "Chatbot or agent?",
    title: "A chatbot answers. An agent acts.",
    chatbot: {
      name: "Chatbot",
      text: "Holds a conversation and answers questions from your content. Great when the job is answering.",
      link: { label: "AI chatbots", href: "/services/ai-chatbots" },
    },
    agent: {
      name: "AI agent",
      text: "Takes a goal, decides the steps, and uses your tools to complete them: look up a record, update a sheet, send a message. Great when the job ends in manual work.",
    },
    note: "Many projects combine both: a chatbot that answers, with an agent behind it that books, logs and follows up.",
  },

  useCases: {
    eyebrow: "What it can automate",
    title: "The repetitive work agents handle well",
    sub: "Agents are most reliable on specific, repeatable jobs with clear rules. These are the ones small businesses ask for most.",
    items: [
      {
        name: "Voice agent for calls outside business hours",
        text: "Answers routine phone calls from your own information, takes booking requests and messages, and passes urgent calls to a person, so callers don't reach voicemail. Built to order on a real phone number through a telephony provider and scoped together.",
        proof: { label: "Try the voice demo", href: "/#demos" },
      },
      {
        name: "Lead follow-up",
        text: "Reads every new enquiry, pulls out the budget, timeline and need, scores it with your rules, logs it in the CRM and drafts a reply, so no lead waits until Monday.",
        proof: { label: "Try the lead agent demo", href: "#demo" },
      },
      {
        name: "Inbox triage",
        text: "Sorts incoming email into categories, summarises what each one needs, and flags the urgent ones to the right person.",
      },
      {
        name: "Data entry between tools",
        text: "Moves details from emails, forms and chats into your CRM, spreadsheet, Airtable or Notion, without copy-paste.",
      },
      {
        name: "Bookings and reminders",
        text: "Checks availability, books the slot, sends confirmations and reminders, and tells staff about changes.",
      },
      {
        name: "Research and summaries",
        text: "Looks up a company or a prospect, gathers what's public, and writes a short brief before your call.",
      },
    ],
  },

  packagesIntro: {
    eyebrow: "Packages",
    title: "Start with one job, then grow",
    sub: "Fixed prices, agreed in writing before any work begins. Most businesses start with one agent on their most painful task.",
  },

  safety: {
    eyebrow: "Control",
    title: "You stay in control of what it does",
    sub: "An agent that can act needs limits. Every agent I build comes with these.",
    items: [
      { name: "Rules you set", text: "What it may do, which tools it can use, and what counts as a hot lead are written down and agreed with you." },
      { name: "Approval before it acts", text: "Anything that leaves the business, like an email or a message, waits for your OK until you decide to trust it." },
      { name: "An activity log", text: "Every step is recorded, so you can see what it read, what it decided and what it did." },
      { name: "Failures are visible", text: "If a tool is down or a step fails, it retries and then tells you, instead of failing silently." },
      { name: "Step limits", text: "Agents run with a capped number of steps, so they can't loop forever or run up the bill." },
    ],
  },

  demo: {
    eyebrow: "Live demo",
    title: "Try the lead qualification agent",
    sub: "Paste an enquiry or pick a sample. The agent extracts the facts, scores the lead with fixed rules, writes it to a CRM, drafts a reply for approval and routes it.",
    label:
      "Honest label: this runs on sample data for a fictional business. If the free AI tier is busy, it switches to a scripted fallback and tells you.",
  },

  proof: {
    eyebrow: "Proof",
    title: "Agents I've built",
    items: [
      {
        name: "Bazaar Cart",
        text: "A shopping agent that searches a product database and places orders by itself. It checks stock before checkout and its reasoning loop is capped at 4 steps.",
        link: { label: "Read the case study", href: "/work/bazaar-cart" },
      },
      {
        name: "QA test agent at Genetech Solutions",
        text: "During my AI Engineer internship I built an agent that turns manual QA test journeys into automated runs on real Android devices.",
        link: { label: "About me", href: "/#about" },
      },
      {
        name: "Voice agent demo",
        text: "Speak a question and it's transcribed, answered by a grounded assistant and read back to you. The same idea can answer routine phone calls.",
        link: { label: "Try it on the homepage", href: "/#demos" },
      },
    ],
  },

  compare: {
    eyebrow: "Custom or no-code?",
    title: "Custom agent or a no-code automation tool?",
    sub: "Tools like Zapier, Make, n8n and Lindy are good, and sometimes they're all you need. Here's how to choose.",
    columns: ["", "No-code tool (Zapier, Make, Lindy)", "Custom agent (InaamDevs)"],
    rows: [
      ["Best for", "Simple, predictable steps between popular apps", "Work that needs judgement, many steps or your own systems"],
      ["Setup", "You build and maintain it yourself", "Built, tested and documented for you"],
      ["Monthly cost", "A subscription that rises with tasks or runs", "AI and hosting usage only, estimated in your proposal"],
      ["Your systems", "Only the apps they support", "Anything with an API, plus your own database"],
      ["Control", "Their limits on logic and logging", "Your rules, approval points and a full activity log"],
      ["Who owns it", "Lives in their platform", "You own the code and accounts"],
    ],
    verdict:
      "If your task is a few fixed steps between popular apps, a no-code tool is often enough, and I'll tell you so. When it's simpler and cheaper for you, I build in n8n or Make myself. I write custom code when the work needs judgement, many steps, or your own systems.",
  },

  faq: {
    eyebrow: "Questions",
    title: "AI agent questions, answered",
    items: [
      {
        q: "What's the difference between an AI agent and a chatbot?",
        a: "A chatbot answers questions in a conversation. An agent takes actions: it looks things up, updates your CRM, sends a follow-up or notifies your team. Many projects combine both.",
      },
      {
        q: "How much does an AI agent cost to run each month?",
        a: "It depends on how many tasks it handles and which AI model it uses. Running costs are AI usage and hosting, paid directly to the providers from your own accounts, and I estimate them in your proposal before we start.",
      },
      {
        q: "Will the agent send things without my approval?",
        a: "Not unless you want it to. By default, anything that leaves your business, like an email or message, waits for your approval. You can remove that step later for tasks you trust it with.",
      },
      {
        q: "Can you build a voice agent that answers my phone calls?",
        a: "Yes. A voice agent answers routine calls from your own information, takes booking requests and messages, and hands urgent calls to a person. It runs on a real phone number through a telephony provider, so I scope it together with you. There is a working voice demo on the homepage.",
      },
      {
        q: "Which tools can it connect to?",
        a: "Email (Gmail, Outlook), CRMs such as HubSpot, Pipedrive and Zoho, Google Sheets, Airtable, Notion, Slack, WhatsApp, forms, calendars, and anything else with an API. If a tool has no API, we'll find a practical workaround in the discovery call.",
      },
      {
        q: "Do you use n8n, Make or Zapier, or write custom code?",
        a: "Both. I write custom agents in Python with LangGraph and FastAPI when the work needs judgement or your own systems, and I use n8n or Make when that's simpler and cheaper for you.",
      },
      {
        q: "What happens when the agent makes a mistake?",
        a: "Every step is logged, important actions wait for approval, and failures are reported instead of hidden. Before launch I run it through test scenarios with you and share the results, and I fix issues for 30 days after launch.",
      },
      {
        q: "How long does it take to build an AI agent?",
        a: "A single-task agent takes about 2 weeks. A multi-step workflow that connects 3–5 tools takes 3–4 weeks. Larger multi-agent or voice systems are scoped together.",
      },
      {
        q: "What do you need from me to get started?",
        a: "A free 30-minute call where you walk me through the task as your team does it today, and access to the tools involved. You'll get a written proposal with the workflow, a fixed price and a timeline within 48 hours.",
      },
    ],
  },

  cta: {
    title: "Got a task your team does the same way every day?",
    sub: "Walk me through it. You'll get an honest view of whether an agent, a simple automation or nothing at all is the right fix.",
    button: "Get a fixed quote",
  },
} as const;
