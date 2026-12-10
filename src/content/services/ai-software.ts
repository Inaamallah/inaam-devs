/** Copy for /services/ai-software. Packages, prices and timelines come from copy.ts; proof from projects.ts. */
import type { ServicePageConfig } from "./types";

export const softwarePage: ServicePageConfig = {
  path: "/services/ai-software",
  offer: "software",
  breadcrumb: { parent: { name: "Services", href: "/#services" }, name: "AI software" },
  seo: {
    title: "AI Software Development for Small Businesses",
    description:
      "Custom web apps, internal tools and AI features built in Python, FastAPI, React and Next.js, tested on your real examples and deployed to your accounts.",
  },
  schema: { name: "Custom AI software development", serviceType: "AI software development", audience: "Small businesses, startups and software companies" },
  hero: {
    eyebrow: "Service · AI software",
    title: "Custom software with AI at its core",
    answer:
      "When a chatbot or a single agent isn't enough, I build the whole application: a web app, internal tool or API, with AI where it saves the most time. It's built in Python, FastAPI, React and Next.js, tested on your real examples and deployed to accounts you own, at a fixed price agreed after a free call.",
    facts: ["Usually 3–6 weeks", "Fixed price after a free call", "Deployed to your accounts", "You own the code"],
  },
  ogLabel: "AI software development",
  sections: [
    {
      type: "cards",
      id: "what",
      eyebrow: "What I build",
      title: "Software for work that needs its own screen",
      sub: "A chat window isn't always the right shape. These projects need a proper workflow, users and data.",
      cols: 2,
      items: [
        { name: "Internal tools and dashboards", text: "A focused app for your team, with logins, roles and an activity log, built around how the work is actually done today." },
        {
          name: "Document processing",
          text: "Read incoming documents, extract the fields you need, check them against your rules and file the result, with a person reviewing anything unclear.",
          link: { label: "See a document app I built", href: "/work/document-qa" },
        },
        { name: "AI features in your product", text: "Search or Q&A over your product's data, summaries, drafting and classification, added to the product your customers already use." },
        { name: "APIs and integrations", text: "Connections between your systems, so data moves on its own instead of through spreadsheets and copy-paste." },
      ],
    },
    { type: "packages", eyebrow: "Packages", title: "Two ways to start", sub: "Scope varies most for software, so each project gets a fixed price in a written proposal after a free call.", canDoLabel: "Every project includes" },
    {
      type: "steps",
      id: "quality",
      eyebrow: "Quality",
      title: "How I make sure the AI part works",
      sub: "AI features fail quietly if nobody measures them. These are built in from the start.",
      items: [
        { name: "An evaluation set", text: "A set of your real examples with known answers, so quality is measured rather than guessed." },
        { name: "Tested before launch", text: "The app runs against those examples before you see it live, and you get the results." },
        { name: "Cost controls", text: "Usage limits on AI calls, so a busy day can't produce a surprise bill." },
        { name: "Admin view and log", text: "You can see what the AI did, for whom and when." },
        { name: "Documentation", text: "Source code, setup and how-it-works docs, so another developer can take over." },
      ],
    },
    {
      type: "cards",
      id: "proof",
      eyebrow: "Proof",
      title: "Applications I've built",
      cols: 3,
      items: [
        { name: "BU InfoBot", text: "A FastAPI back end and React chat widget over 13,035 chunks of a university's websites, evaluated with DeepEval (faithfulness 1.00).", link: { label: "Read the case study", href: "/work/bu-infobot" } },
        { name: "Document Q&A", text: "A FastAPI + React app that answers questions about one PDF with page citations. Read-only by design, with clear error messages.", link: { label: "Read the case study", href: "/work/document-qa" } },
        { name: "QA test agent at Genetech Solutions", text: "During my AI Engineer internship I built an agent that turns manual QA test journeys into automated runs on real Android devices.", link: { label: "About me", href: "/#about" } },
      ],
    },
    { type: "process" },
  ],
  faq: {
    eyebrow: "Questions",
    title: "AI software questions, answered",
    items: [
      {
        q: "How much does custom AI software cost?",
        a: "Every software project gets a fixed price after a free call, because scope varies more than for chatbots or agents. You'll get a written proposal with the price, the workflow and the timeline within 48 hours of the call.",
      },
      {
        q: "How long does it take to build?",
        a: "A focused AI tool or MVP usually takes 3–6 weeks. Adding AI features to an existing product is scoped together, because it depends on your codebase.",
      },
      {
        q: "What technology do you use?",
        a: "Python and FastAPI on the back end, React and Next.js on the front end, and PostgreSQL for data. For AI features in an existing product, I work in your stack, including Node or TypeScript.",
      },
      {
        q: "Can you add AI to a product we already have?",
        a: "Yes. Common requests are search or Q&A over your product's data, summaries, drafting and classification, with usage limits and an evaluation report so you know how well it works.",
      },
      {
        q: "Who owns the code?",
        a: "You do. The code, the accounts and your data stay yours, and the app is deployed to your accounts. I'm happy to sign an NDA before we discuss anything sensitive.",
      },
      {
        q: "What happens after launch?",
        a: "I monitor the first days, fix issues for 30 days, and hand over documentation. Ongoing care is optional, from $150/month.",
      },
    ],
  },
  cta: {
    title: "Got a process that needs its own app?",
    sub: "Walk me through it. You'll get an honest view of what to build first, and a fixed price if it's worth building.",
    button: "Get a fixed quote",
  },
};
