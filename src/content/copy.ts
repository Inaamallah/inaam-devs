/**
 * All page copy. Rules: no invented clients, results, years or counts.
 * Prices are RECOMMENDATIONS that Inaam must approve before launch (docs/02-strategy.md).
 */

export const hero = {
  eyebrow: "Inaam · AI & Web Developer",
  headline: ["Turn missed calls", "and slow replies", "into booked customers."],
  sub: "AI chatbots, voice agents and automations that capture more leads, answer customers after hours and give your team their time back. Built for small businesses, connected to the tools you already use and tested before launch.",
  primary: { label: "Discuss your project", href: "#contact" },
  secondary: { label: "Try a live demo", href: "#demos" },
  proof: [
    "4 working demos on this page",
    "Open-source code on GitHub",
    "Direct work with the developer, no account managers",
    "Reply within 24 hours",
  ],
} as const;

export const video = {
  title: "The one-minute version",
  sub: "The problems I fix, the four things I build and how a project with me works. In my own voice.",
  duration: "0:49",
  durationLabel: "49-second",
  src: "/video/intro.mp4",
  poster: "/video/intro-poster.jpg",
  captions: "/video/intro.vtt",
  transcript: [
    "Slow replies lose customers, and repetitive work eats your team's day. I'm Inaam, and I build AI that fixes both.",
    "AI chatbots answer your customers from your own documents, day and night, and show where every answer came from.",
    "AI agents go further: they read an enquiry, qualify the lead, update your CRM and draft the follow-up.",
    "Need something bigger? I build custom AI software around the way you work, and fast, modern websites that turn visitors into enquiries.",
    "Every project starts from your business problem, fits your tools, and is tested before launch.",
    "Tell me where your business loses time or customers. Let's discuss your project.",
  ],
} as const;

export const problems = {
  eyebrow: "What you get",
  title: "Where small businesses lose customers and hours, and what changes",
  sub: "Most businesses don't need \"more AI\". They need a few leaks plugged: missed calls, slow replies and repetitive work. Here is what each fix changes for you.",
  items: [
    {
      problem: "Calls and messages go unanswered after hours.",
      solution: "A voice agent for calls and a website or WhatsApp assistant that pick up around the clock, answer routine questions and take booking requests.",
      benefit: "Customers who reach you at night get an answer, instead of calling your competitor.",
      kind: "agent",
    },
    {
      problem: "Leads go cold because nobody follows up fast enough.",
      solution: "A lead qualification agent that replies at once, asks the right questions, logs the lead in your CRM and hands hot leads to you.",
      benefit: "Every enquiry gets a same-minute response, so more of them become conversations.",
      kind: "agent",
    },
    {
      problem: "Your team answers the same customer questions all day.",
      solution: "A support chatbot trained on your FAQs, policies and product information.",
      benefit: "Your team's day goes to the conversations that need a person.",
      kind: "chatbot",
    },
    {
      problem: "Employees spend hours digging through documents.",
      solution: "A knowledge assistant over your handbooks, SOPs and PDFs that answers with the exact source.",
      benefit: "Answers in seconds, with a link to check them.",
      kind: "chatbot",
    },
    {
      problem: "Manual copy-paste between tools slows everything down.",
      solution: "A workflow agent that reads, decides and updates your CRM, sheets and inbox for you.",
      benefit: "Fewer manual steps, fewer copy-paste mistakes and hours back every week.",
      kind: "agent",
    },
    {
      problem: "Your website looks fine but doesn't bring in enquiries.",
      solution: "A fast, mobile-first website built around one clear next step, with an AI assistant on it if you want one.",
      benefit: "Visitors understand what you do and how to reach you within seconds, and enquiries reach you at any hour.",
      kind: "website",
    },
    {
      problem: "Off-the-shelf software doesn't fit the way you work.",
      solution: "Custom AI software built around your process: internal tools, document processing, or AI features in your own product.",
      benefit: "One tool that fits, instead of three that almost do.",
      kind: "software",
    },
    {
      problem: "You tried a chatbot once and it made things up.",
      solution: "Grounded answers, source citations and a safe \"I'll pass this to the team\" reply when the bot isn't sure.",
      benefit: "A bot you can put in front of customers without worrying what it will say.",
      kind: "chatbot",
    },
  ],
} as const;

export type Package = {
  id: string;
  name: string;
  price: string;
  priceNote: string;
  timeline: string;
  idealFor: string;
  solves: string;
  features: string[];
  deliverables: string[];
  integrations: string;
  popular?: boolean;
  cta: string;
};

export type Offer = {
  id: "agents" | "chatbots" | "software" | "websites";
  label: string;
  title: string;
  what: string;
  canDo: string[];
  packages: Package[];
};

/** Set to false to replace every price with "Custom quote" without touching anything else. */
export const SHOW_PRICES = true;

export const services: { eyebrow: string; title: string; sub: string; offers: Offer[]; terms: string[]; care: { title: string; price: string; text: string } } = {
  eyebrow: "Services",
  title: "Four ways I help you win and keep customers",
  sub: "A chatbot answers people. An agent, including a voice agent on the phone, takes action. Custom software and websites are the systems around them. Many businesses start with one and add the rest later. Website and software projects are quoted after a free call, because scope varies the most.",
  offers: [
    {
      id: "chatbots",
      label: "AI Chatbots",
      title: "Answer customers instantly, day and night",
      what: "A chatbot answers customers and staff the moment they ask, so fewer enquiries are lost and your team handles fewer repeat questions. It holds conversations with customers or staff. Mine answer from your own content, such as your website, FAQs, PDFs and policies, rather than from the model's general knowledge, and they show where each answer came from.",
      canDo: [
        "Answer customer questions on your website or WhatsApp, day and night",
        "Search company documents and cite the exact source",
        "Capture more leads and booking requests, even after hours",
        "Hand the conversation to a human when it isn't sure",
      ],
      packages: [
        {
          id: "website-chatbot",
          name: "Website AI Chatbot",
          price: "From $450",
          priceNote: "one-time build",
          timeline: "1–2 weeks",
          idealFor: "Small businesses whose team answers the same questions every day.",
          solves: "Repetitive enquiries and questions that arrive after hours.",
          features: [
            "Trained on your website, FAQs and up to ~50 pages of documents",
            "Branded chat widget for any website",
            "Captures name, email and question for follow-up",
            "Safe fallback when it doesn't know",
          ],
          deliverables: ["Live chatbot on your site", "Admin guide to update its knowledge", "Short handover call"],
          integrations: "Any website (WordPress, Webflow, Shopify, custom). Leads go to your email or a Google Sheet.",
          cta: "Start with a website chatbot",
        },
        {
          id: "knowledge-assistant",
          name: "Knowledge Base Assistant",
          price: "From $1,200",
          priceNote: "one-time build",
          timeline: "2–3 weeks",
          idealFor: "Teams with lots of documents: handbooks, SOPs, policies, product manuals.",
          solves: "Staff or customers spending hours hunting for the right answer.",
          features: [
            "Retrieval over your documents (RAG) with source citations",
            "Handles PDFs, Word files, web pages and scanned documents",
            "Refuses to guess when the documents don't answer",
            "Tested against a set of real questions before launch",
          ],
          deliverables: ["Deployed assistant (web or internal)", "Accuracy test report", "Document update workflow", "Documentation"],
          integrations: "Google Drive, Notion, SharePoint or uploaded files. Slack or Teams on request.",
          popular: true,
          cta: "Build my knowledge assistant",
        },
        {
          id: "business-chatbot",
          name: "Advanced Business Chatbot",
          price: "From $2,500",
          priceNote: "scoped per project",
          timeline: "3–5 weeks",
          idealFor: "Businesses that want the chatbot to act inside their systems, not just answer.",
          solves: "Conversations that end in manual work: bookings, order lookups, CRM entry.",
          features: [
            "Everything in Knowledge Base Assistant",
            "WhatsApp Business integration",
            "Live lookups: orders, bookings, availability",
            "Human handoff and conversation history",
          ],
          deliverables: ["Production deployment", "Conversation logs and simple analytics", "Test report", "Documentation and handover"],
          integrations: "WhatsApp Business API, CRMs (HubSpot, Pipedrive, Zoho), booking tools, your own API.",
          cta: "Scope an advanced chatbot",
        },
      ],
    },
    {
      id: "agents",
      label: "AI Agents",
      title: "Capture more leads and answer every call",
      what: "An AI agent follows up every lead, books appointments and handles routine calls with a voice agent, so nothing waits until morning. It doesn't just reply. It reads a situation, decides what to do, and uses your tools to do it: it updates the CRM, sends the follow-up and notifies the right person. You set the rules and the points where a human must approve.",
      canDo: [
        "Qualify inbound leads in a minute and route them to you",
        "Answer routine phone calls and handle off-hours calling with a voice agent",
        "Draft and send follow-ups for your approval",
        "Move data between email, CRM and spreadsheets",
        "Research companies and summarise findings",
      ],
      packages: [
        {
          id: "agent-starter",
          name: "AI Agent Starter",
          price: "From $800",
          priceNote: "one-time build",
          timeline: "~2 weeks",
          idealFor: "Founders who want to automate one painful, well-defined task first.",
          solves: "A single repetitive job, such as triaging enquiries or summarising inbound emails.",
          features: [
            "One agent, one clear job",
            "Connects to 1–2 tools (email, Sheets, a CRM)",
            "Human approval step before anything is sent",
            "Activity log so you can see what it did",
          ],
          deliverables: ["Working agent, deployed", "Run log and simple dashboard", "Documentation"],
          integrations: "Gmail or Outlook, Google Sheets, Slack, one CRM, webhooks.",
          cta: "Start with one agent",
        },
        {
          id: "automation-agent",
          name: "Business Automation Agent",
          price: "From $2,000",
          priceNote: "one-time build",
          timeline: "3–4 weeks",
          idealFor: "Teams with a multi-step process that currently runs on people and copy-paste.",
          solves: "Slow lead follow-up, manual data entry and steps that fall through the cracks.",
          features: [
            "Multi-step workflow: read, decide, act and notify",
            "Connects 3–5 of your tools",
            "Rules and approval points you control",
            "Error handling and retries, so failures are visible",
          ],
          deliverables: ["Deployed agent workflow", "Workflow diagram", "Test scenarios and results", "Handover call and documentation"],
          integrations: "CRMs, email, WhatsApp, forms, calendars, Sheets, Airtable, Notion, REST APIs.",
          popular: true,
          cta: "Automate my workflow",
        },
        {
          id: "voice-agent",
          name: "Voice Agent for Calls",
          price: "Custom quote",
          priceNote: "after a discovery call",
          timeline: "Scoped together",
          idealFor: "Businesses that miss calls after hours or spend staff time on routine phone questions.",
          solves: "Missed calls and callers who hang up instead of leaving a message.",
          features: [
            "Answers routine calls from your own information",
            "Takes booking requests and messages, and passes urgent calls to a person",
            "Works on a real phone number through a telephony provider",
            "Tested on realistic call scripts before launch",
          ],
          deliverables: ["Deployed voice agent", "Call scripts and test results", "Documentation and handover call"],
          integrations: "A telephony provider and phone number, your calendar or booking tool, your CRM or a Google Sheet.",
          cta: "Discuss a voice agent",
        },
        {
          id: "advanced-agents",
          name: "Advanced AI Agent Systems",
          price: "Custom quote",
          priceNote: "after a discovery call",
          timeline: "Scoped together",
          idealFor: "Companies with complex processes, several agents or long-running tasks.",
          solves: "End-to-end processes that need planning, memory and many tools.",
          features: [
            "Multi-agent systems (LangGraph)",
            "Long-running tasks with memory",
            "Evaluation suite to measure quality over time",
          ],
          deliverables: ["Architecture and plan", "Phased delivery", "Evaluation reports", "Full documentation"],
          integrations: "Anything with an API, plus internal databases.",
          cta: "Discuss an advanced system",
        },
      ],
    },
    {
      id: "software",
      label: "AI Software",
      title: "Software that fits how you work",
      what: "One tool built around your process saves the hours you lose to workarounds. When a chatbot or a single agent isn't enough, I build the whole application: a web app, internal tool or API, with AI where it saves the most time. Python and FastAPI on the back end, React and Next.js on the front, deployed to your accounts.",
      canDo: [
        "Internal tools and dashboards for your team",
        "Document processing: read, extract, check and file",
        "AI features added to a product you already have",
        "APIs and integrations between your systems",
      ],
      packages: [
        {
          id: "ai-tool",
          name: "AI Tool or MVP",
          price: "Custom quote",
          priceNote: "fixed price after a free call",
          timeline: "Usually 3–6 weeks",
          idealFor: "Founders and teams who need one focused, AI-powered app or internal tool.",
          solves: "A manual process that needs its own screen and workflow, not just a chat window.",
          features: [
            "Web app with login and user roles",
            "An AI workflow at its core: extraction, search or drafting",
            "Admin view and activity log",
            "Tested on your real examples before launch",
          ],
          deliverables: ["Deployed app in your accounts", "Source code and documentation", "Test results", "Handover call"],
          integrations: "Your database, Google Workspace, Microsoft 365, payment providers, any REST API.",
          popular: true,
          cta: "Scope my AI tool",
        },
        {
          id: "ai-features",
          name: "AI Features for Your Product",
          price: "Custom quote",
          priceNote: "after a discovery call",
          timeline: "Scoped together",
          idealFor: "Software companies that want AI inside the product they already sell.",
          solves: "Users asking for search, summaries or automation that your team hasn't had time to build.",
          features: [
            "Q&A or semantic search over your product's data",
            "Summaries, drafting and classification",
            "Usage limits and cost controls",
            "An evaluation set, so quality is measured rather than guessed",
          ],
          deliverables: ["Feature merged into your codebase", "API and code documentation", "Evaluation report"],
          integrations: "Your stack: Python, Node or TypeScript, React or Next.js, PostgreSQL.",
          cta: "Add AI to my product",
        },
      ],
    },
    {
      id: "websites",
      label: "Websites",
      title: "A website that brings in enquiries",
      what: "A fast, mobile-first website that says what you do in seconds and makes contacting you effortless. Designed and built by me in Next.js, like the site you're on now, with an AI chatbot available as an add-on.",
      canDo: [
        "A clear message and one obvious next step",
        "Fast on phones, accessible and search-ready",
        "Enquiries straight to your inbox or WhatsApp",
        "Ready for a chatbot now or later",
      ],
      packages: [
        {
          id: "business-website",
          name: "Business Website",
          price: "Custom quote",
          priceNote: "fixed price after a free call",
          timeline: "Usually 2–3 weeks",
          idealFor: "Small businesses and professionals who need a credible site that brings in enquiries.",
          solves: "An outdated site, or no site at all, sending customers to competitors.",
          features: [
            "Up to 5 pages, custom design (no template)",
            "Mobile-first, fast-loading and accessible",
            "Contact form plus WhatsApp and email links",
            "SEO basics: titles, descriptions, sitemap, social previews",
          ],
          deliverables: ["Live website on your domain", "Guide to editing your content", "Handover call"],
          integrations: "Your domain, analytics, email, WhatsApp, booking links (Calendly, Cal.com).",
          cta: "Plan my website",
        },
        {
          id: "website-ai",
          name: "Website + AI Assistant",
          price: "Custom quote",
          priceNote: "fixed price after a free call",
          timeline: "Usually 3–4 weeks",
          idealFor: "Businesses whose website visitors ask the same questions every day.",
          solves: "Visitors leaving with unanswered questions, and enquiries that arrive at night.",
          features: [
            "Everything in Business Website",
            "AI chatbot trained on your content, with sources",
            "Enquiries captured and sent to you",
            "Landing pages for campaigns and outreach",
          ],
          deliverables: ["Website and chatbot live", "Admin guide", "Chatbot test report", "Handover call"],
          integrations: "Everything in Business Website, plus Google Sheets or your CRM for leads.",
          popular: true,
          cta: "Get a website with AI",
        },
      ],
    },
  ],
  terms: [
    "Fixed price agreed before work starts",
    "50% to begin, 50% on delivery",
    "You own the code and the accounts",
    "AI and hosting usage billed by the provider at cost, estimated upfront",
    "30 days of fixes after launch",
  ],
  care: {
    title: "Ongoing care",
    price: "From $150/month",
    text: "Monitoring, knowledge updates, prompt tuning and small improvements after launch. Optional, and you can cancel at any time.",
  },
};

export const intents = [
  { label: "Customers keep asking the same questions", offer: "chatbots", pkg: "website-chatbot" },
  { label: "My team can't find answers in our documents", offer: "chatbots", pkg: "knowledge-assistant" },
  { label: "I want one repetitive task off my plate", offer: "agents", pkg: "agent-starter" },
  { label: "We miss calls and messages after hours", offer: "agents", pkg: "voice-agent" },
  { label: "Leads and follow-ups slip through the cracks", offer: "agents", pkg: "automation-agent" },
  { label: "I need a tool built around how we work", offer: "software", pkg: "ai-tool" },
  { label: "My website doesn't bring in enquiries", offer: "websites", pkg: "business-website" },
] as const;

export const process = {
  eyebrow: "How it works",
  title: "From first call to a working system",
  sub: "No black box. You see progress every week and approve each stage before the next one starts.",
  steps: [
    { name: "Discovery", text: "A 30-minute call about the problem, your tools and what success looks like.", tag: "Free call" },
    { name: "Plan", text: "A written proposal: the solution, the workflow, a fixed price and a timeline.", tag: "Proposal in 48h" },
    { name: "Build", text: "I build it, whether that's a chatbot, an agent, software or a website, and share a working preview early.", tag: "Weekly updates" },
    { name: "Integrate", text: "Connect your website, WhatsApp, CRM, documents and APIs.", tag: "Your tools" },
    { name: "Test", text: "Run it against real questions, edge cases and real devices. You get the results.", tag: "Test report" },
    { name: "Launch", text: "Deploy, monitor the first days closely and hand over the documentation.", tag: "Go live" },
    { name: "Support", text: "30 days of fixes included, then optional ongoing care.", tag: "30 days" },
  ],
} as const;

export const why = {
  eyebrow: "Why work with me",
  title: "What you can expect",
  items: [
    { title: "Problem first, model second", text: "We start with where your team loses time. The technology is picked to fit that, not the other way round." },
    { title: "You talk to the builder", text: "No account managers or hand-offs. The person on the call is the person writing the code." },
    { title: "Tested before launch", text: "I measure answers against real questions before launch. My university chatbot was graded by an independent AI judge, and you get the same kind of report." },
    { title: "Built for your stack", text: "It connects to the website, WhatsApp, CRM and documents you already use. You don't have to switch platforms." },
    { title: "Clear scope, fixed price", text: "A written proposal before any work starts: what's included, what isn't, and what it costs." },
    { title: "Documented and yours", text: "You own the code and the accounts, with documentation your next developer can follow." },
  ],
} as const;

export const about = {
  eyebrow: "About",
  title: "Hi, I'm Inaam.",
  paragraphs: [
    "I build AI agents and chatbots, plus the custom software and websites around them. The AI kind answers real questions from real documents, uses tools and hands off to a human when it should.",
    "I'm studying for a BS in Artificial Intelligence at Bahria University, Karachi, and I recently completed an AI Engineer internship at Genetech Solutions, where I built an AI agent that turns manual QA test journeys into automated runs on real Android devices.",
    "My largest project so far is an information chatbot for my university. It crawls the whole public website, PDFs included, answers with sources and gives a safe reply when the sources don't cover the question. I tested it with an independent AI judge, and that habit of measuring before launch is what I bring to client work.",
    "I take on a small number of projects at a time, so each one gets my full attention.",
  ],
  facts: [
    { label: "Based in", value: "Karachi, Pakistan · GMT+5" },
    { label: "Internship", value: "AI Engineer Intern, Genetech Solutions (2026)" },
    { label: "Studying", value: "BS Artificial Intelligence, Bahria University" },
    { label: "Also", value: "Team Lead, Bahria University AI Club" },
  ],
  stack: ["Python", "FastAPI", "LangChain", "LangGraph", "RAG", "pgvector", "ChromaDB", "PostgreSQL", "TypeScript", "React", "Next.js", "Tailwind CSS", "Docker", "Groq · Gemini · OpenAI · Claude"],
} as const;

export const faq = {
  eyebrow: "FAQ",
  title: "Questions business owners ask",
  items: [
    {
      q: "What's the difference between a chatbot and an AI agent?",
      a: "A chatbot answers questions in a conversation. An agent takes actions: it can look things up, update your CRM, send a follow-up or notify your team. Many projects combine both, for example a chatbot that answers and an agent that acts on the result.",
    },
    {
      q: "Do you also build websites and full software, or only AI?",
      a: "Both. I design and build websites (this one included) and custom web applications with AI inside them, such as internal tools, document processing and AI features for an existing product. Many projects mix them: a new website with a chatbot on it, or an internal tool with an agent behind it.",
    },
    {
      q: "Can the chatbot use my company's documents?",
      a: "Yes. That's the most common request. It reads your PDFs, Word files, web pages and help articles, answers from them and shows which document each answer came from. When the documents don't cover a question, it says so instead of guessing.",
    },
    {
      q: "What happens if the AI gives a wrong answer?",
      a: "I design for that. Answers are grounded in your content and cite their sources, and the bot hands off to a person when it isn't confident. Before launch I test it against a list of real questions and share the results. After launch, the conversation logs show where it needs improving. No AI system is 100% accurate, and anyone who promises that isn't being straight with you.",
    },
    {
      q: "Can you connect it to WhatsApp or my CRM?",
      a: "Yes. WhatsApp through the official WhatsApp Business API, and CRMs such as HubSpot, Pipedrive and Zoho, or anything else with an API. If your tool has no API, we'll find a practical workaround in the discovery call.",
    },
    {
      q: "How long does a project take?",
      a: "A website chatbot usually takes 1–2 weeks. A knowledge assistant, a single-task agent or a business website takes 2–3 weeks, and multi-step automations take 3–5 weeks. Custom AI software is scoped per project, usually 3–6 weeks. You get the exact timeline in the proposal.",
    },
    {
      q: "How much does it cost?",
      a: "The prices on this page are starting points; websites and custom software are quoted after a free call. The final fixed price depends on your scope and goes into a written proposal before any work begins. Running costs for AI usage and hosting are usually small (often under $30/month for a small business) and are paid directly to the providers.",
    },
    {
      q: "Do I need technical knowledge?",
      a: "No. You explain the problem in plain language and I handle the technical side. You'll get a simple guide for updating the bot's knowledge yourself.",
    },
    {
      q: "Do you handle deployment and maintenance?",
      a: "Yes. I deploy to your accounts (or set them up with you), monitor the first days, fix issues for 30 days, and offer optional monthly care after that.",
    },
    {
      q: "Who owns the code and data?",
      a: "You do. The code, the accounts and your data stay yours. I'm happy to sign an NDA before we discuss anything sensitive.",
    },
    {
      q: "You're early in your career. Why should I trust you with this?",
      a: "Fair question. Don't take my word for it: try the demos on this page, read the code on GitHub and look at how I tested my university chatbot. Then we agree a small, fixed-price first step, so you're never risking much before you see results.",
    },
  ],
} as const;

export const contactCopy = {
  eyebrow: "Contact",
  title: "Tell me where your business loses customers.",
  sub: "Share a few details and I'll reply within 24 hours with initial thoughts and, if it's a fit, a time for a free 30-minute discovery call. No sales pitch.",
  services: [
    "AI Chatbot",
    "Knowledge Base Assistant (RAG)",
    "AI Agent / Workflow Automation",
    "WhatsApp integration",
    "Voice agent",
    "AI software development",
    "Custom website design",
    "Not sure yet",
  ],
  budgets: ["Under $500", "$500 – $1,500", "$1,500 – $5,000", "$5,000+", "Not sure yet"],
} as const;
