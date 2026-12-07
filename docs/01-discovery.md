# Phase 1: Discovery and Audit

Date: 2026-12-06. The new site is built in `d:\Projects\Portfolio\inaam-engineer\`. It does not touch the existing portfolio.

## 1. The existing portfolio (must not be broken)

- Live at **https://www.inaam.engineer** (apex redirects to www). Hosted on Vercel. It is a Vite + React SPA titled "My Portfolio".
- Its source repo is **not on this machine**, so nothing local can be modified by accident.
- The CV is served at `/Inaamallah_Sarfraz_CV.pdf` (200, 7.7 KB).
- Domain cut-over is a separate step that you approve. Until then the new site deploys to a Vercel preview URL.

### Claims on the live site that the new site will not repeat

| Claim | Why |
|---|---|
| "QuantraDev Solutions (Freelancing) … delivered production AI systems" | You confirmed these are personal projects, not client work. |
| "Bazaar Car (Automotive Market Valuation)" | Bazaar-Cart is a shopping agent. The description is wrong. |
| "Selected from over 25+ completed initiatives" | Unverifiable. |
| "Enterprise-grade, hallucination-free" (Scholar-RAG) | No measurement supports it. "Cites its sources or declines to answer" is accurate. |
| "Zero runtime token leakages", "100% container dependency lock" | Jargon that cannot be verified. |
| User-submitted "endorsements" section | Anyone can post to it, so it is not genuine client testimony. |

## 2. Verified identity and contact details

| Item | Value | Source |
|---|---|---|
| Name | Inaamallah Sarfraz ("Inaam") | GitHub profile, live site |
| Email | inaamallah554@gmail.com | GitHub profile README |
| LinkedIn | https://www.linkedin.com/in/inaamallah/ | GitHub profile README, live site |
| GitHub | https://github.com/Inaamallah (34 public repos) | GitHub API |
| WhatsApp | +92 331 372 5487 (wa.me/923313725487) | You (2026-12-06) |
| Booking link | None. The slot stays out of the site until one exists. | |
| Photo | Only the GitHub avatar is available | live site uses `github.com/Inaamallah.png` |

## 3. Background (from the live site; confirm before publishing)

- BS Artificial Intelligence, Bahria University Karachi, Sep 2023 – Jun 2027. CGPA 3.63/4.00.
- Team Lead, Bahria University AI Club (BUAIC), Mar 2025 – present.
- **AI Engineer Intern, Genetech Solutions, Karachi, Aug 2026 – present.** Builds an AI tool that replays manual QA user journeys on real Android devices from APK files.
- AI Data Analyst Intern, Excelerate (remote), Feb–Mar 2026. Built an ML model that predicts learning outcomes.
- Microsoft Power BI Data Analyst certificate (Coursera), Aug 2025.

## 4. Project evidence, ranked by relevance to buyers of agents and chatbots

| # | Project | What it proves | Evidence | Public? | Label |
|---|---|---|---|---|---|
| 1 | **BU InfoBot** (local: Bahria-Chatbot) | A production-style RAG chatbot. It crawls a whole website (HTML, PDF, OCR), extracts facts, uses pgvector with bge-m3 embeddings and a reranker, chains three LLMs with fallback, checks answers and gives a "safe reply" when unsure, cites its sources, and has a FastAPI backend and a React widget. | **Measured.** Generator: faithfulness 1.00 and answer relevancy 1.00 on 20 golden questions (Claude Sonnet judge). RAG triad: faithfulness 0.98, contextual relevancy 0.35 (an honest weak point). Retrieval over 13,035 chunks: recall 0.79 and precision 0.73 on 97 questions. Answers in about 2.5 s; retrieval was slow on a CPU dev machine (~5 min per question). | Repo private. Code on request. | University project. **Approved: full case study.** |
| 2 | **Bazaar-Cart** | A tool-using agent. A custom ReAct loop searches a database and runs checkout with inventory guards and an iteration cap. | Live Streamlit app (sleeps when idle), public repo | Yes | Personal demo build |
| 3 | **Scholar-RAG** | Hybrid retrieval: BM25 plus dense search, rank fusion and a cross-encoder rerank, with citations or a refusal. | Live Streamlit app, public repo | Yes | Personal demo build |
| 4 | **Document Q&A** (RAG---Privacy-Policy-Retrieval) | PDF question answering with page citations, locked to one document. FastAPI and React. | Public repo | Yes | Personal demo build |
| 5 | **Darkhwast** | A LangGraph planning agent with human approval before it sends anything, an LLM gateway with a mock mode, and CI. | Public repo. **At Sprint 3 of many**: the planner and LLM gateway are done, the agent graph is not. | Yes | "In progress". Show only as a work-in-progress, or leave out. |
| 6 | Review Intelligence | An NLP analytics pipeline. Not an agent or chatbot. | Live Streamlit app, public repo | Yes | Supporting at most |
| 7 | Genetech QA automation agent | Agentic automation at a real company. | Internship, no artefacts | No | About section only, no code |
| – | LangGraph-Practice, Langchain-revision | Learning exercises | Public repo | Yes | Not shown as projects |

Computer-vision, Power BI and data-analysis repos (Deep-Fake-Detector, Weapon-Segmentation and others) are left out, so the positioning stays on agents and chatbots.

**Gap:** there are no client projects or testimonials. Trust has to come from working demos, the BU InfoBot evaluation evidence, open code and a transparent process.

## 5. Reference site (numanwebs.com): conversion lessons

Adopt:
- An outcome-led hero with a reply-time promise.
- A short "film" placed before How-it-works.
- Three-tier cards (name, timeline, "starting from" price, 4 bullets, CTA) with a "most popular" anchor.
- Intent cards ("Pick what sounds like you").
- Deliverable tags on each process step.
- Clear payment terms (50/50) and ownership terms.
- The primary CTA repeated through the page, all leading to one form.

Avoid:
- Unverified scarcity ("taking 3 projects this week").
- Counts that cannot be checked.
- Anonymous testimonials.
- Inconsistent delivery claims.

## 6. Toolchain

- Node 26.13, npm 11.20, Python 3.12, uv, git.
- Chrome and Edge are installed. Playwright Chromium 1248 is cached.
- No system ffmpeg. Remotion ships its own compositor, so **a real MP4 export of the intro video is feasible**.
- No Vercel CLI or `gh`. Deployment uses `npx vercel` or a git push.

## 7. Decisions recorded (2026-12-06)

1. BU InfoBot: full, named case study labelled as a university project. The repo stays private, so the site says "code available on request".
2. Demos: a real LLM through a server route calling Groq's free tier (key on the server only), rate-limited per visitor, with an automatic, clearly labelled scripted fallback.
3. QuantraDev: drop it. Portfolio builds are presented as self-initiated.
4. Contact: form (via Resend), email, LinkedIn and WhatsApp +92 331 372 5487.
5. Genetech: you approved naming the internship and describing the QA-automation work.
6. Headshot: you will provide one.

## 8. Still needed from you

- The headshot file, placed in `inaam-engineer/assets-input/`.
- A Groq API key and a Resend API key, at deploy time. Both have free tiers.
- Approval of the recommended prices (Phase 2).
