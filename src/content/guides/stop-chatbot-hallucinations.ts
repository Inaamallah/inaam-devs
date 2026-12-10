/**
 * Guide: /guides/stop-chatbot-hallucinations. Every number about BU InfoBot comes from projects.ts
 * (its DeepEval evaluation); every design detail comes from the BU InfoBot and Scholar RAG case studies.
 */
import type { Guide } from "./types";

export const hallucinationGuide: Guide = {
  slug: "stop-chatbot-hallucinations",
  published: "2026-12-10",
  updated: "2026-12-10",
  readMinutes: 8,
  seo: {
    title: "How to Stop an AI Chatbot From Making Things Up",
    description:
      "Six practical steps to stop AI chatbot hallucinations: answer only from your content, retrieve well, cite sources, check answers, hand off, and measure it.",
  },
  title: "How to stop an AI chatbot from making things up",
  answer:
    "Make the chatbot answer only from your own content, retrieve the right passages for each question, require it to cite them, check each answer against those passages before showing it, and hand off to a person when nothing relevant is found. Then measure it with a fixed set of real questions, so you know how often it's right.",
  ogPoints: ["Answer from your content", "Check before replying", "Measure it"],
  sections: [
    {
      id: "why",
      h2: "Why AI chatbots make things up",
      blocks: [
        {
          type: "p",
          text: "A language model writes the most likely next words. It doesn't look facts up unless you make it, and it knows nothing about your prices, policies or opening hours. Ask it something it can't answer and it will often produce a confident, plausible reply anyway. That's a hallucination.",
        },
        {
          type: "p",
          text: "In business chatbots, most wrong answers come from three places:",
        },
        {
          type: "list",
          items: [
            "No grounding: the model answers from general knowledge instead of your content.",
            "Bad retrieval: the chatbot searches your content but brings back the wrong passages, and the model fills the gap.",
            "Too much context: long, loosely related text makes models miss the detail that matters, especially in the middle of the context.",
          ],
        },
        {
          type: "p",
          text: "You can't make a model incapable of hallucinating. You can build the system around it so that wrong answers are rare, caught before they're shown, and measured.",
        },
      ],
    },
    {
      id: "ground",
      h2: "Step 1: Answer only from your own content",
      blocks: [
        {
          type: "p",
          text: "This is retrieval-augmented generation (RAG). Your website pages, FAQs, PDFs and policies are split into small passages and indexed. For each question, the chatbot finds the most relevant passages and the model is told to answer only from them.",
        },
        {
          type: "p",
          text: "On BU InfoBot, a chatbot I built over a university's public websites, that meant crawling every public page and file, extracting text from HTML, PDFs and scanned images, and indexing 13,035 chunks. The model never answers from memory; it answers from those chunks or not at all.",
        },
      ],
    },
    {
      id: "retrieve",
      h2: "Step 2: Retrieve the right passages",
      blocks: [
        {
          type: "p",
          text: "Grounding only works if the search finds the right text. Many \"hallucinations\" in RAG chatbots are really retrieval misses. Three techniques make the biggest difference:",
        },
        {
          type: "list",
          items: [
            "Hybrid search: run keyword search (BM25) and meaning-based search together. Keyword search catches exact terms like product codes, acronyms and names that meaning-based search often misses.",
            "Re-ranking: take the top candidates and have a second model (a cross-encoder) read the question and each passage together, keeping only the best few.",
            "Small, clean chunks: split documents along their structure, remove duplicates and keep page or source references with each chunk.",
          ],
        },
        {
          type: "p",
          text: "My Scholar RAG project uses all three: keyword and vector search merged with reciprocal rank fusion, then a cross-encoder that narrows 10 candidates to the best 3 before the model sees them.",
        },
        { type: "cta", text: "See how it's built in the", href: "/work/scholar-rag", label: "Scholar RAG case study" },
      ],
    },
    {
      id: "cite",
      h2: "Step 3: Make it cite its sources",
      blocks: [
        {
          type: "p",
          text: "Require every answer to point to the passage it came from: a numbered source, a page number or a link. Citations do two jobs. Customers can check the answer themselves, and you can see at a glance when the chatbot leaned on the wrong document.",
        },
        {
          type: "p",
          text: "A strict instruction helps: the model may either answer with a citation or say the content doesn't cover the question. Nothing in between.",
        },
      ],
    },
    {
      id: "check",
      h2: "Step 4: Check the answer before showing it",
      blocks: [
        {
          type: "p",
          text: "Add a verification step between the model and the customer. A second check compares the draft answer with the retrieved passages and flags claims the passages don't support.",
        },
        {
          type: "p",
          text: "BU InfoBot does this on every answer. If the check fails, the answer is rewritten once. If it fails again, or if nothing relevant was found in the first place, the chatbot gives a safe reply instead of guessing.",
        },
      ],
    },
    {
      id: "handoff",
      h2: "Step 5: Say \"I don't know\" and hand off",
      blocks: [
        {
          type: "p",
          text: "A good business chatbot is allowed to not know. When the content doesn't cover a question, or the question is sensitive (medical, legal, billing disputes), it should say so plainly and pass the conversation to a person with the customer's details attached.",
        },
        {
          type: "p",
          text: "This is a design choice, not a weakness. Customers forgive \"let me get someone for you\". They don't forgive a confident wrong answer about a price or a policy.",
        },
      ],
    },
    {
      id: "measure",
      h2: "Step 6: Measure it, don't guess",
      blocks: [
        {
          type: "p",
          text: "\"No hallucinations\" is a claim, not a measurement. Before launch, write down a set of real questions with known answers (often called golden questions) and score the chatbot on them with an evaluation tool such as DeepEval, using a separate model as the judge. The metrics that matter most:",
        },
        {
          type: "table",
          head: ["Metric", "What it measures", "BU InfoBot result"],
          rows: [
            ["Faithfulness", "Share of the answer's claims that agree with the retrieved passages", "1.00 on 20 golden questions"],
            ["Answer relevancy", "Whether the answer actually addresses the question", "1.00 on 20 golden questions"],
            ["Retrieval recall", "Whether search found the passages needed for the answer", "0.79 on 97 questions"],
            ["Contextual relevancy", "How much of the retrieved text was relevant", "0.35 end-to-end, the current weak point"],
          ],
          caption: "Scored with DeepEval using Claude Sonnet as an independent judge. End-to-end faithfulness was 0.98.",
        },
        {
          type: "p",
          text: "Notice the last row. A perfect faithfulness score means the answers agreed with what was retrieved. It doesn't prove the search found the best text. That's why you measure retrieval separately, and why I publish the weak number too: it shows exactly what to improve next.",
        },
        { type: "cta", text: "Read the full evaluation in the", href: "/work/bu-infobot", label: "BU InfoBot case study" },
      ],
    },
    {
      id: "checklist",
      h2: "Questions to ask before you buy or build a chatbot",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            "Does it answer only from our content, or can it fall back on general knowledge?",
            "How does it search our content, and how do you know it finds the right passages?",
            "Does every answer show its source?",
            "Is there a check between the model's draft and what the customer sees?",
            "What happens when it doesn't know? Who gets the conversation?",
            "Which test questions did you use, and what were the scores?",
          ],
        },
        {
          type: "p",
          text: "If a vendor can't answer the last question with numbers, they're guessing too.",
        },
      ],
    },
  ],
  faq: {
    eyebrow: "Questions",
    title: "Chatbot hallucination FAQ",
    items: [
      {
        q: "Can AI chatbot hallucinations be eliminated completely?",
        a: "No. You can make them rare, catch most of them before they reach a customer, and measure how often they happen. Grounding in your content, citations, an answer check and a human handoff together get you most of the way.",
      },
      {
        q: "Does a better or more expensive AI model stop hallucinations?",
        a: "It helps a little, but it doesn't fix the cause. A top model with poor retrieval still answers from the wrong text. Better search, re-ranking and answer checks usually improve accuracy more than switching models.",
      },
      {
        q: "What is a faithfulness score?",
        a: "The share of claims in an answer that agree with the passages the chatbot retrieved. A score of 1.00 means none of the answer's claims contradicted its sources. It should be read together with retrieval scores, which show whether the right passages were found.",
      },
      {
        q: "How many test questions do I need to evaluate a chatbot?",
        a: "Start with 20 to 50 real questions your customers actually ask, with known correct answers, and add the ones it gets wrong as you find them. BU InfoBot was scored on 20 golden questions for answer quality and 97 questions for retrieval.",
      },
      {
        q: "Does all this make the chatbot slower or more expensive?",
        a: "Slightly. Re-ranking and an answer check add a fraction of a second and a little AI usage per message. For a small business that's usually cents a day, far cheaper than one wrong answer about a price or a policy.",
      },
    ],
  },
  sources: [
    { label: "DeepEval: Faithfulness metric", href: "https://www.deepeval.com/docs/metrics-faithfulness" },
    { label: "Lost in the Middle: How Language Models Use Long Contexts (Liu et al.)", href: "https://arxiv.org/abs/2307.03172" },
    { label: "BU InfoBot case study and evaluation", href: "/work/bu-infobot" },
  ],
  related: [
    { label: "AI chatbots that answer from your own content", href: "/services/ai-chatbots" },
    { label: "How much does an AI chatbot cost in 2026?", href: "/guides/ai-chatbot-cost" },
    { label: "Chatbot vs AI agent: which does your business need?", href: "/guides/chatbot-vs-ai-agent" },
  ],
  cta: {
    title: "Want a chatbot you can trust with customers?",
    sub: "I'll build it on your content, test it on your real questions before launch, and show you the scores.",
    button: "Get a fixed quote",
  },
};
