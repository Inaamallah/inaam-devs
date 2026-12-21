/**
 * Copy for /services/ai-chatbots. Packages, prices and proof are read from copy.ts and projects.ts,
 * so this file only holds what is specific to this page. Facts confirmed by Inaam on 2026-12-10:
 * clients can choose the AI model; running costs usually under $30/month paid to providers;
 * any language the model supports, tested in English and Roman Urdu.
 */

export const chatbotPage = {
  slug: "ai-chatbots",
  name: "AI chatbots",
  seo: {
    title: "AI Chatbot Development for Small Businesses",
    description:
      "Custom AI chatbots that answer from your website and documents, cite sources and hand off to a human. From $450, live in 1–2 weeks. Try the live demo.",
  },

  hero: {
    eyebrow: "Service · AI chatbots",
    title: "AI chatbots that answer from your own content",
    answer:
      "I build custom AI chatbots for small businesses that answer customers instantly, day and night, so fewer enquiries are lost and your team handles fewer repeat questions. They answer from your own website, documents and policies, show the source of each answer, and hand the conversation to a person when they aren't sure. Builds start at $450 as a one-time, fixed price, and you own the code.",
    facts: ["Live in 1–2 weeks", "From $450, one-time", "You own the code and data", "Tested before launch"],
  },

  industries: {
    eyebrow: "Who it's for",
    title: "For businesses that answer the same questions every day",
    sub: "These are the businesses that most often ask for a chatbot, and where one saves the most time.",
    items: [
      {
        name: "Clinics and healthcare",
        text: "Answers questions about services, timings, prices and preparation, takes booking requests, and passes anything medical to your staff.",
        proof: { label: "AI chatbot for clinics", href: "/solutions/ai-chatbot-for-clinics" },
      },
      {
        name: "Real estate",
        text: "Replies to listing enquiries in seconds, any time of day, collects what the buyer is looking for, and sends you the enquiry with the details filled in.",
      },
      {
        name: "E-commerce stores",
        text: "Handles shipping, returns and product questions from your store's own policies and catalogue, so customers don't wait for an email reply.",
        proof: { label: "See Bazaar Cart", href: "/work/bazaar-cart" },
      },
      {
        name: "Education and training",
        text: "Answers admissions, fees, schedules and policy questions from your website and handbooks, with a link to the page each answer came from.",
        proof: { label: "See BU InfoBot", href: "/work/bu-infobot" },
      },
    ],
    note: "Also a good fit for law and accounting firms, agencies, and any team with a long FAQ or a shared drive full of documents.",
  },

  packagesIntro: {
    eyebrow: "Packages",
    title: "Three ways to start",
    sub: "Fixed prices, agreed in writing before any work begins. Most businesses start with the Knowledge Base Assistant.",
  },

  how: {
    eyebrow: "Under the hood",
    title: "How it answers a question",
    sub: "The AI model writes the reply, but only from passages it found in your content. That's what keeps it from making things up.",
    steps: [
      { name: "Your content goes in", text: "Website pages, FAQs, PDFs, Word files and policies are split into small passages and indexed." },
      { name: "It finds the right passages", text: "For each question it searches your content for the most relevant passages, not the open internet." },
      { name: "It answers from them", text: "The reply is written only from those passages, with a link to where each part came from." },
      { name: "It admits what it doesn't know", text: "If your content doesn't cover the question, it says so instead of guessing." },
      { name: "A person takes over", text: "Questions it can't answer, and anything sensitive, go to your team with the customer's details." },
    ],
  },

  demo: {
    eyebrow: "Live demo",
    title: "Try the clinic chatbot",
    sub: "A working chatbot for a fictional dental clinic, running on a real AI model. Ask about prices or timings, try to book, or ask something it shouldn't know.",
    label:
      "Honest label: this runs on sample data for a fictional business. If the free AI tier is busy, it switches to a scripted fallback and tells you.",
  },

  proof: {
    eyebrow: "Proof",
    title: "Measured, not promised",
    sub: "Most chatbot sellers promise \"no hallucinations\". I test it and publish the numbers, including the weak spots.",
    more: [
      { label: "Scholar RAG: answers across research papers, or a refusal", href: "/work/scholar-rag" },
      { label: "Document Q&A: chat with a PDF, with page citations", href: "/work/document-qa" },
    ],
  },

  compare: {
    eyebrow: "Build or subscribe?",
    title: "Custom chatbot or a chatbot subscription?",
    sub: "A subscription tool is sometimes the right answer. Here's the honest comparison.",
    columns: ["", "Chatbot subscription", "Custom build (InaamDevs)"],
    rows: [
      ["Upfront cost", "None or low", "From $450, one-time"],
      ["Monthly cost", "A plan fee that rises with messages or seats", "Only AI and hosting usage, usually under $30/month, paid to the providers"],
      ["Who owns it", "The vendor. If you cancel, it's gone", "You: the code, the accounts and the data"],
      ["Fits your process", "Their features and limits", "Built around your documents, tools and rules"],
      ["Integrations", "The ones they've built", "WhatsApp, CRMs, booking tools or your own API"],
      ["Accuracy", "Usually up to you to check", "Tested against your real questions before launch, with a report"],
    ],
    verdict:
      "Choose a subscription if you only need basic FAQ answers on one website and don't mind a monthly fee. Choose a custom build when answers must come from many documents, the chatbot needs to work inside your tools, or you want to own what you paid for.",
  },

  faq: {
    eyebrow: "Questions",
    title: "AI chatbot questions, answered",
    items: [
      {
        q: "How much does an AI chatbot cost to run each month?",
        a: "Usually under $30 a month for a small business. That covers AI model usage and hosting, and you pay the providers directly from your own accounts, so there's no markup and no lock-in. Ongoing care from me is optional, from $150/month.",
      },
      {
        q: "Which AI model does the chatbot use?",
        a: "You choose: OpenAI's GPT, Anthropic's Claude or Google's Gemini. I'll recommend one based on your budget, your languages and how complex the questions are, and explain the cost difference before we start.",
      },
      {
        q: "Can I update what the chatbot knows myself?",
        a: "Yes. Every build comes with a simple guide for updating its knowledge. Add or replace a page or document, and the chatbot answers from the new version.",
      },
      {
        q: "Will it work on my website or WhatsApp?",
        a: "Yes. It works on WordPress, Webflow, Shopify or a custom site as a small chat widget. WhatsApp is supported through the official WhatsApp Business API in the Advanced Business Chatbot package.",
      },
      {
        q: "What languages can the chatbot answer in?",
        a: "Any language the AI model supports. I've tested it in English and Roman Urdu, so it can reply in the language your customers write in.",
      },
      {
        q: "How do you stop a chatbot from making things up?",
        a: "It answers only from your content, cites its sources, says so when the content doesn't cover a question, and hands off to a person. Before launch I test it against a set of real questions and share the results. On BU InfoBot this approach scored 1.00 faithfulness on 20 test questions.",
      },
      {
        q: "Is my business data safe?",
        a: "Your documents and conversations stay in accounts you own, the code is yours, and I only use the access you give me for the project. I'm happy to sign an NDA before you share anything sensitive.",
      },
      {
        q: "What do you need from me to get started?",
        a: "A free 30-minute call about the questions you get, plus the content the chatbot should answer from: your website, FAQs, documents or policies. You'll get a written proposal with a fixed price within 48 hours.",
      },
    ],
  },

  cta: {
    title: "Want a chatbot that knows your business?",
    sub: "Tell me what customers keep asking. You'll get an honest view of whether a chatbot is worth it, and a fixed price if it is.",
    button: "Get a fixed quote",
  },
} as const;
