/**
 * Case studies. Every fact comes from the project's own repository or evaluation files
 * (see docs/01-discovery.md §4). Labels are deliberate: none of these is client work.
 */

export type Flow = { label: string; detail: string }[];

export type Project = {
  slug: string;
  name: string;
  label: "University project" | "Personal build" | "In progress";
  kind: string;
  oneLiner: string;
  /** Search-result title (the " | InaamDevs" suffix is added by the layout template) and meta description. */
  seo: { title: string; description: string };
  problem: string;
  solution: string;
  features: string[];
  flow: Flow;
  evidence?: { value: string; label: string; note?: string }[];
  evidenceNote?: string;
  limits: string[];
  tech: string[];
  links: { label: string; href: string }[];
  forBusiness: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "bu-infobot",
    name: "BU InfoBot",
    label: "University project",
    kind: "RAG chatbot · Knowledge assistant",
    oneLiner: "A chatbot that answers questions about Bahria University from its entire public website, with sources.",
    seo: {
      title: "RAG Chatbot Case Study: BU InfoBot (1.00 Faithfulness)",
      description:
        "How I built a bilingual RAG chatbot over 13,035 chunks of a university website: pgvector, reranking, answer checks and DeepEval scores, weak spots included.",
    },
    problem:
      "Prospective students and parents ask the same questions about fees, deadlines, programmes, eligibility and contacts. The answers exist, but they're spread across thousands of web pages and PDFs on two university websites, many of them merit lists, notices and scanned documents.",
    solution:
      "A full retrieval-augmented chatbot. A polite crawler collects every public page and file and extracts the text from HTML, PDFs and scanned images. It classifies each page, blocks pages with personal data and splits everything into searchable chunks. When someone asks a question (in English or Roman Urdu), the bot understands it, finds the right chunks, writes an answer with numbered sources and checks that answer before showing it. If the check fails twice, or nothing relevant is found, it gives a safe reply instead of guessing.",
    features: [
      "Whole-site crawler: robots.txt aware, rate-limited, resumable",
      "Extraction from HTML, tables, PDFs and OCR of scanned images",
      "Personal-data pages detected and never stored",
      "Hybrid retrieval with bge-m3 embeddings in pgvector, plus a reranker",
      "Three-model fallback chain (Gemini, Qwen, GPT-OSS) for reliability",
      "Answer checks with one rewrite, then a safe reply",
      "Numbered source citations on every answer",
      "FastAPI backend and React chat widget with a campus picker",
    ],
    flow: [
      { label: "Crawl", detail: "Every public page and file" },
      { label: "Extract", detail: "HTML, PDF and OCR" },
      { label: "Chunk + embed", detail: "13,035 chunks, bge-m3" },
      { label: "Retrieve", detail: "Search, rerank, top 8" },
      { label: "Generate", detail: "LLM with fallback models" },
      { label: "Check", detail: "Verify, or give a safe reply" },
    ],
    evidence: [
      { value: "1.00", label: "Faithfulness", note: "20/20 golden questions" },
      { value: "1.00", label: "Answer relevancy", note: "20/20 golden questions" },
      { value: "0.79", label: "Retrieval recall", note: "97 questions, 13,035 chunks" },
      { value: "~2.5s", label: "Answer generation", note: "average per question" },
    ],
    evidenceNote:
      "Scored with DeepEval using Claude Sonnet as an independent judge. In the full end-to-end test the answers stayed faithful (0.98), but only 35% of the retrieved text was relevant. Retrieval is the part I'm still improving, and I publish that number on purpose.",
    limits: [
      "Retrieval precision is the current weak point (contextual relevancy 0.35 end-to-end).",
      "Ran on a CPU development machine. Retrieval there was slow, which is a hardware limit rather than a design one, and production would use a GPU or a hosted embedding API.",
      "A university project, not commissioned by Bahria University.",
    ],
    tech: ["Python", "FastAPI", "PostgreSQL + pgvector", "bge-m3", "Reranker", "Redis", "MinIO", "Playwright", "Tesseract OCR", "Gemini · Groq", "DeepEval", "React"],
    links: [{ label: "Code available on request", href: "/#contact" }],
    forBusiness:
      "The same pipeline works for any business with a lot of content: a help centre, product manuals, policies or a large website. Your customers get answers with sources instead of searching.",
    featured: true,
  },
  {
    slug: "bazaar-cart",
    name: "Bazaar Cart",
    label: "Personal build",
    kind: "Tool-using AI agent",
    oneLiner: "A shopping agent that searches a product database and places orders by itself, with guardrails.",
    seo: {
      title: "AI Shopping Agent Case Study: Bazaar Cart",
      description:
        "A ReAct agent that searches products with SQL and checks stock before checkout. Architecture, guardrails, limits and a live demo you can try.",
    },
    problem:
      "Most \"AI assistants\" on stores can only talk. A customer who says \"two wireless mice under $50\" still has to search, filter and check out by hand.",
    solution:
      "An agent built on a custom ReAct (reason and act) loop. The model decides when to search the product database and when to call the checkout tool. Each tool runs real SQL against a SQLite store and returns structured results to the model.",
    features: [
      "Custom ReAct loop capped at 4 steps, so costs stay bounded",
      "Natural-language product search, including price limits (\"under $50\")",
      "Checkout tool checks stock before it writes to the database",
      "Multi-turn memory (\"what's my total?\")",
      "Chat UI with a manual catalogue search fallback",
    ],
    flow: [
      { label: "Message", detail: "\"2 mice under $50\"" },
      { label: "Reason", detail: "LLM picks a tool" },
      { label: "search_products", detail: "SQL with ranking" },
      { label: "checkout", detail: "Stock check, then write" },
      { label: "Reply", detail: "Order summary" },
    ],
    limits: ["Demo store with sample products and mock checkout. No real payments.", "The free hosting sleeps when idle, so the first load can take 30–60 seconds."],
    tech: ["Python", "LangChain Core", "Groq", "SQLite", "Streamlit"],
    links: [
      { label: "Live demo (free host, ~30s to wake)", href: "https://bazaar-cart.streamlit.app" },
      { label: "GitHub", href: "https://github.com/Inaamallah/Bazaar-Cart" },
    ],
    forBusiness:
      "The same pattern, an agent with tools and limits, powers order lookups, booking agents and internal assistants that act inside your systems.",
  },
  {
    slug: "scholar-rag",
    name: "Scholar RAG",
    label: "Personal build",
    kind: "Document Q&A · Hybrid search",
    oneLiner: "Ask questions across research papers and get answers that cite the exact passage, or a refusal.",
    seo: {
      title: "Hybrid Search RAG Case Study: Scholar RAG",
      description:
        "Why semantic search misses acronyms and codes, and how BM25 + vector search, rank fusion and a cross-encoder fix it. Live demo and code.",
    },
    problem:
      "Plain semantic search misses exact terms like acronyms and product codes, and long contexts make models lose details in the middle. Both lead to confident wrong answers.",
    solution:
      "A five-stage pipeline. PDFs are converted to clean text and de-duplicated. Each query runs through keyword search (BM25) and meaning-based search (ChromaDB) at the same time. Reciprocal rank fusion merges the two result lists, a cross-encoder re-ranks them to the best 3 passages, and the model must either cite them or decline.",
    features: [
      "Hybrid search: BM25 keywords plus dense embeddings",
      "Reciprocal rank fusion and cross-encoder re-ranking",
      "Strict prompting: cite the passage or decline to answer",
      "Duplicate-free ingestion using content hashes",
    ],
    flow: [
      { label: "PDFs", detail: "Extract to markdown" },
      { label: "BM25 + vectors", detail: "Two searches at once" },
      { label: "Fuse", detail: "Reciprocal rank fusion" },
      { label: "Re-rank", detail: "Cross-encoder, top 3" },
      { label: "Answer", detail: "Cite or decline" },
    ],
    limits: ["Not formally evaluated like BU InfoBot.", "The free hosting sleeps when idle, so the first load can take 30–60 seconds."],
    tech: ["Python", "ChromaDB", "BM25", "bge-small", "Cross-encoder", "Gemini", "Streamlit"],
    links: [
      { label: "Live demo (free host, ~30s to wake)", href: "https://scholars-rag.streamlit.app" },
      { label: "GitHub", href: "https://github.com/Inaamallah/Scholar-RAG" },
    ],
    forBusiness:
      "Useful anywhere exact wording matters, such as contracts, technical manuals and compliance documents: the answer comes with the passage that proves it.",
  },
  {
    slug: "document-qa",
    name: "Document Q&A",
    label: "Personal build",
    kind: "RAG over PDFs · FastAPI + React",
    oneLiner: "A chat page that answers questions about one PDF and cites the page each claim came from.",
    seo: {
      title: "Chat With a PDF: Document Q&A Case Study",
      description:
        "A FastAPI + React app that answers questions about one long PDF and cites the page for every claim. How it parses, retrieves and stays read-only.",
    },
    problem:
      "Teams often need answers from one long document, like a policy, a contract or a manual, without anyone reading it end to end.",
    solution:
      "Docling converts the PDF and splits it along the document's structure. bge-m3 embeds the chunks into ChromaDB. A FastAPI backend retrieves the relevant chunks and asks a Groq-hosted model to answer with page citations. The web app is read-only and locked to the ingested document, so it can only answer from that file.",
    features: [
      "Structure-aware PDF parsing and chunking (Docling)",
      "Page-level citations on every claim",
      "Says so when the document doesn't answer",
      "Retrieval locked to a single document by a metadata filter",
    ],
    flow: [
      { label: "PDF", detail: "Docling parse" },
      { label: "Chunk", detail: "Hybrid chunker" },
      { label: "Embed", detail: "bge-m3 into ChromaDB" },
      { label: "Ask", detail: "FastAPI + Groq" },
      { label: "Answer", detail: "With page numbers" },
    ],
    limits: ["Runs locally, with no hosted demo.", "Answers about one document at a time by design."],
    tech: ["Python", "FastAPI", "Docling", "bge-m3", "ChromaDB", "Groq", "React"],
    links: [{ label: "GitHub", href: "https://github.com/Inaamallah/RAG---Privacy-Policy-Retrieval" }],
    forBusiness:
      "A fast way to make one important document, such as an employee handbook or a product spec, answerable by your whole team.",
  },
];

export const inProgress = {
  name: "Darkhwast",
  text: "A LangGraph planning agent that turns study-abroad applications into a deadline-aware plan, re-plans when something slips and never sends anything without the user's approval. In active development: the scheduler and the AI gateway are built, and the agent graph is next.",
  href: "https://github.com/Inaamallah/Darkhwast",
};
