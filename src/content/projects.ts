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
  /** When the build was finished (repository's last commit), shown on the page and as dateCreated. */
  built?: { label: string; date: string };
  /** Hard numbers about the build itself, for projects without measured results. */
  facts?: { value: string; label: string }[];
  /** Why it was built this way: the decisions a reader can learn from. */
  decisions?: { title: string; text: string }[];
  /** What was and wasn't tested, stated plainly. */
  testing?: { summary: string; items: string[] };
};

export const projects: Project[] = [
  {
    slug: "bu-infobot",
    name: "BU InfoBot",
    label: "University project",
    kind: "RAG chatbot · Knowledge assistant",
    oneLiner:
      "A chatbot that answers questions about Bahria University from its entire public website, with sources.",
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
      {
        value: "1.00",
        label: "Answer relevancy",
        note: "20/20 golden questions",
      },
      {
        value: "0.79",
        label: "Retrieval recall",
        note: "97 questions, 13,035 chunks",
      },
      {
        value: "~2.5s",
        label: "Answer generation",
        note: "average per question",
      },
    ],
    evidenceNote:
      "Scored with DeepEval using Claude Sonnet as an independent judge. In the full end-to-end test the answers stayed faithful (0.98), but only 35% of the retrieved text was relevant. Retrieval is the part I'm still improving, and I publish that number on purpose.",
    limits: [
      "Retrieval precision is the current weak point (contextual relevancy 0.35 end-to-end).",
      "Ran on a CPU development machine. Retrieval there was slow, which is a hardware limit rather than a design one, and production would use a GPU or a hosted embedding API.",
      "A university project, not commissioned by Bahria University.",
    ],
    tech: [
      "Python",
      "FastAPI",
      "PostgreSQL + pgvector",
      "bge-m3",
      "Reranker",
      "Redis",
      "MinIO",
      "Playwright",
      "Tesseract OCR",
      "Gemini · Groq",
      "DeepEval",
      "React",
    ],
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
    oneLiner:
      "A shopping agent that searches a product database and places orders by itself, with guardrails.",
    seo: {
      title: "AI Shopping Agent Case Study: Bazaar Cart",
      description:
        "A ReAct agent that searches products with SQL and checks stock before checkout. Architecture, guardrails, limits and a live demo you can try.",
    },
    problem:
      'Most "AI assistants" on stores can only talk. A customer who says "two wireless mice under $50" still has to search, filter and check out by hand.',
    solution:
      "An agent built on a custom ReAct (reason and act) loop. The model decides when to search the product database and when to call the checkout tool. Each tool runs real SQL against a SQLite store and returns structured results to the model.",
    features: [
      "Custom ReAct loop capped at 4 steps, so costs stay bounded",
      'Natural-language product search, including price limits ("under $50")',
      "Checkout tool checks stock before it writes to the database",
      'Multi-turn memory ("what\'s my total?")',
      "Chat UI with a manual catalogue search fallback",
    ],
    flow: [
      { label: "Message", detail: '"2 mice under $50"' },
      { label: "Reason", detail: "LLM picks a tool" },
      { label: "search_products", detail: "SQL with ranking" },
      { label: "checkout", detail: "Stock check, then write" },
      { label: "Reply", detail: "Order summary" },
    ],
    limits: [
      "Demo store with sample products and mock checkout. No real payments.",
      "The free hosting sleeps when idle, so the first load can take 30–60 seconds.",
      "Keyword search, not semantic search: when nothing matches the budget, it can return near misses.",
    ],
    tech: ["Python", "LangChain Core", "Groq", "SQLite", "Streamlit"],
    links: [
      {
        label: "Live demo (free host, ~30s to wake)",
        href: "https://bazaar-cart.streamlit.app",
      },
      { label: "GitHub", href: "https://github.com/Inaamallah/Bazaar-Cart" },
    ],
    built: {
      label: "May 2026",
      date: "2026-05-30",
    },
    facts: [
      {
        value: "105",
        label: "products in 10 categories",
      },
      {
        value: "4",
        label: "max reasoning steps per reply",
      },
      {
        value: "2",
        label: "tools: search and checkout",
      },
      {
        value: "0",
        label: "orders written without a stock check",
      },
    ],
    decisions: [
      {
        title: "A hand-written agent loop instead of a framework",
        text: "I wrote the reason-and-act loop myself instead of using LangGraph, and capped it at 4 turns. A shop assistant only needs two tools, and a fixed cap keeps the cost and response time of every conversation predictable.",
      },
      {
        title: "Product search in plain Python",
        text: "The search tool splits the question into words, drops filler words like “show me”, pulls out a price limit such as “under $50” with a regular expression, and ranks matching products by how many words they match, then by rating. For a 105-product catalogue this is fast, free to run and easy to debug.",
      },
      {
        title: "The database has the final say on stock",
        text: "The checkout tool reads the stock level before it writes an order. The model can ask to sell five of something, but the code refuses if only three are in stock, so a confident model can’t oversell.",
      },
      {
        title: "Customer details come from context",
        text: "The customer’s name and address are added to the conversation before the agent runs, so it can complete a checkout without asking for details it already has.",
      },
      {
        title: "It stays on topic",
        text: "The instructions tell the agent to refuse anything outside the store, including competitor sites, in one sentence and steer back to shopping.",
      },
    ],
    testing: {
      summary:
        "Not formally evaluated with an AI judge yet. In December 2026 the search tool was tested on its own against the sample catalogue with 10 typical shopper questions:",
      items: [
        "Price limits held every time: all 4 questions with a limit (“under $50”, “below $200” and so on) returned only products within budget.",
        "8 of 10 questions returned products. “webcam” and “monitor below $200” correctly returned nothing, because the catalogue has no webcams or monitors.",
        "Near misses: “wireless mouse under $50” returned wireless headphones, and “bluetooth speaker under $40” returned earbuds, because no mouse or speaker fits those budgets. The agent then has to tell the customer the exact item isn’t available.",
        "Found and fixed: one-letter words matched too much. The “c” in “usb-c charger” pulled in unrelated items, including a soccer ball. The search now ignores single letters, and “usb-c charger” returns only the 2 USB-C products.",
      ],
    },
    forBusiness:
      "The same pattern, an agent with tools and limits, powers order lookups, booking agents and internal assistants that act inside your systems.",
  },
  {
    slug: "scholar-rag",
    name: "Scholar RAG",
    label: "Personal build",
    kind: "Document Q&A · Hybrid search",
    oneLiner:
      "Ask questions across research papers and get answers that cite the exact passage, or a refusal.",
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
    limits: [
      "Not formally evaluated like BU InfoBot.",
      "The free hosting sleeps when idle, so the first load can take 30–60 seconds.",
    ],
    tech: [
      "Python",
      "ChromaDB",
      "BM25",
      "bge-small",
      "Cross-encoder",
      "Gemini",
      "Streamlit",
    ],
    links: [
      {
        label: "Live demo (free host, ~30s to wake)",
        href: "https://scholars-rag.streamlit.app",
      },
      { label: "GitHub", href: "https://github.com/Inaamallah/Scholar-RAG" },
    ],
    built: {
      label: "May 2026",
      date: "2026-05-25",
    },
    facts: [
      {
        value: "31",
        label: "research papers indexed",
      },
      {
        value: "3,204",
        label: "text chunks searched",
      },
      {
        value: "10 → 3",
        label: "candidates, re-ranked to the best 3",
      },
      {
        value: "< 3s",
        label: "per answer once the app is warm",
      },
    ],
    decisions: [
      {
        title: "Fast text extraction instead of vision models",
        text: "The papers are converted straight from the PDF’s text layer to clean markdown with pymupdf4llm, without slow OCR or vision models. Research papers from arXiv already contain real text, so this is quicker and just as accurate.",
      },
      {
        title: "Duplicates removed before indexing",
        text: "Each chunk gets an MD5 fingerprint, and identical chunks are stored once, so repeated text can’t fill the search results with copies of itself.",
      },
      {
        title: "Two searches on every question",
        text: "Keyword search (BM25) catches exact terms such as “LoRA” or “RLHF” that meaning-based search often misses, and meaning-based search (bge-small embeddings in ChromaDB) catches questions phrased differently from the paper.",
      },
      {
        title: "Merging by rank, not by score",
        text: "The two searches score results on different scales, so reciprocal rank fusion combines them by position in each list. Passages that rank well in both rise to the top 10.",
      },
      {
        title: "Fewer, better passages for the model",
        text: "A cross-encoder (ms-marco-MiniLM) reads the question and each of the 10 passages together and keeps only the best 3. Models answer more reliably from a short, relevant context than from a long one where details get lost in the middle.",
      },
      {
        title: "Cite or decline",
        text: "The prompt allows only two outcomes: an answer that cites the exact passage, or a clear statement that the papers don’t cover the question.",
      },
    ],
    testing: {
      summary:
        "Not formally evaluated yet. Unlike BU InfoBot, there are no accuracy scores for this project. What is measured:",
      items: [
        "Answers return in under 3 seconds once the models are loaded.",
        "On the free host, the first load after a quiet period takes 60–90 seconds while the embedding and re-ranking models download.",
        "The papers include Attention Is All You Need, BERT, LoRA, QLoRA, Mixtral 8x7B, the original RAG paper and RAGAS.",
      ],
    },
    forBusiness:
      "Useful anywhere exact wording matters, such as contracts, technical manuals and compliance documents: the answer comes with the passage that proves it.",
  },
  {
    slug: "document-qa",
    name: "Document Q&A",
    label: "Personal build",
    kind: "RAG over PDFs · FastAPI + React",
    oneLiner:
      "A chat page that answers questions about one PDF and cites the page each claim came from.",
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
    limits: [
      "Runs locally, with no hosted demo.",
      "Answers about one document at a time by design.",
      "Preparing a document is slow on a regular computer (Docling and bge-m3 on CPU), though it only happens once per document.",
    ],
    tech: [
      "Python",
      "FastAPI",
      "Docling",
      "bge-m3",
      "ChromaDB",
      "Groq",
      "React",
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/Inaamallah/RAG---Privacy-Policy-Retrieval",
      },
    ],
    built: {
      label: "August 2026",
      date: "2026-08-31",
    },
    facts: [
      {
        value: "1",
        label: "document per deployment, by design",
      },
      {
        value: "Page",
        label: "citation on every claim",
      },
      {
        value: "0",
        label: "upload routes in the web app",
      },
      {
        value: "3",
        label: "command-line tools for debugging",
      },
    ],
    decisions: [
      {
        title: "Split by structure, not by length",
        text: "Docling reads the PDF’s layout, and its hybrid chunker splits the text along headings and sections, so a chunk doesn’t cut a table or a paragraph in half. Each chunk keeps its page number for citations.",
      },
      {
        title: "One embedding model, defined in one place",
        text: "The same bge-m3 model must turn both the document and every question into vectors, or the search silently breaks. The code defines it in one place so the two can’t drift apart.",
      },
      {
        title: "Read-only by design",
        text: "The web app has no upload route, and every search is filtered to one document. It can only answer from the PDF you approved, which matters for policies and contracts.",
      },
      {
        title: "Failures that say what to fix",
        text: "When something goes wrong, the API returns a clear message instead of a vague error: a bad request, a missing setup step (with the command to run), or a model that didn’t respond.",
      },
      {
        title: "Tools to find where a wrong answer came from",
        text: "Separate commands run only the search, or only the embedding, without calling the model. That shows whether a bad answer came from retrieving the wrong passages or from the model itself.",
      },
    ],
    testing: {
      summary:
        "Tested on a 4-page research paper, “A Privacy Budgeting Framework for Online Experimentation”. There’s no formal accuracy evaluation yet; the automated check confirms the chat page renders correctly after changes.",
      items: [],
    },
    forBusiness:
      "A fast way to make one important document, such as an employee handbook or a product spec, answerable by your whole team.",
  },
];

export const inProgress = {
  name: "Darkhwast",
  text: "A LangGraph planning agent that turns study-abroad applications into a deadline-aware plan, re-plans when something slips and never sends anything without the user's approval. In active development: the scheduler and the AI gateway are built, and the agent graph is next.",
  href: "https://github.com/Inaamallah/Darkhwast",
};
