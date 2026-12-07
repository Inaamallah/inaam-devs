# Phase 2: Brand and conversion strategy

## Positioning

**Inaam, AI Agent & Chatbot Developer.** I build custom AI assistants that answer customers, qualify leads and run repetitive workflows. They connect to the tools a business already uses, and they are tested before launch.

- **Category:** an independent developer who builds and ships. Not an "AI consultant" and not an agency.
- **Two offers only:** chatbots, which talk, and agents, which take action. RAG, LangGraph, FastAPI and the rest appear only as supporting capability inside projects and the About section.
- **Differentiator I can actually prove:** I measure quality before launch. The BU InfoBot evaluation, scored by an independent LLM judge with the weak numbers published too, is the evidence. Most freelancers at this price point show no measurement at all.
- **Honest stance on experience:** early career, so the site offers risk reversal instead of claims. Try the demos, read the code, start with a small fixed-price step. The FAQ answers "Why should I trust you?" directly.

## Headline choice

| Option | Verdict |
|---|---|
| "AI Agents That Work. Chatbots That Convert." | "Convert" promises a sales outcome I can't evidence. Rejected. |
| "Turn Business Workflows Into Intelligent AI Systems." | Abstract. A visitor can't picture the result. Rejected. |
| **"AI agents and chatbots that do the work, not just the talking."** | Says what (agents and chatbots), sets them apart from generic chatbots, and leads into a sub-line with three concrete jobs. **Chosen.** |

The 5-second test: the H1 says *what*, the eyebrow says *who* ("Inaam · AI Agent & Chatbot Developer"), the sub-line says *for whom* and *what outcome* (answer customers, qualify leads, run workflows). The CTA says *what next*.

## Target visitors (LinkedIn outreach)

1. Founders and owners of 5–50-person service businesses (clinics, agencies, e-commerce, real estate, education) with repetitive enquiries.
2. Operations managers drowning in documents and manual hand-offs.
3. Startups that want an AI feature built without hiring.

They arrive from a personal message on a phone, often between other tasks. That's why the page:
- shows the hero visual and proof row above the fold;
- puts the working demos *before* pricing (show, then sell);
- repeats the CTA (header, hero, every package, demo panel, mid-page band, case studies, contact);
- offers WhatsApp as a one-tap alternative to the form.

## Page order (and why)

| Section | Conversion reason |
|---|---|
| Hero | Five-second clarity and two CTAs: discuss, or try a demo. |
| Intro video (40s) | For visitors who prefer to watch. Silent-friendly with burned-in captions. |
| Problems → solution → benefit | The visitor recognises their own pain before seeing any technology. |
| Live demos | Proof they can touch. The strongest trust signal available without client work. |
| Services and packages | Now that they believe it, show what to buy, with an intent router ("Pick what sounds like you"). |
| Projects | Deeper evidence for the careful evaluator, with honest labels. |
| CTA band | Catches people who are convinced at this point. |
| Process | Lowers perceived risk: steps, a deliverable per step, a test report. |
| Why me | Trust factors I can actually stand behind. |
| About | A real person with a real background. |
| FAQ | Handles objections, including the "early career" one. |
| Contact | Form, WhatsApp, email and LinkedIn. |

No testimonials section, because there are no genuine testimonials yet. `Testimonials` content is deliberately absent. Add the section only when real ones exist.

## Pricing recommendation (REQUIRES YOUR APPROVAL BEFORE LAUNCH)

### Evidence (researched 2026-12-06)

- Fiverr's 2026 cost guides put the average AI chatbot project at about **$216–$520** and AI agent projects at about **$295**. Individual n8n and chatbot gigs range from **$80 to $1,500**. ([Fiverr: chatbot developer cost](https://www.fiverr.com/resources/guides/costs/chatbot-developer), [Fiverr: AI expert cost](https://fiverr.com/resources/guides/costs/ai-expert), [example gig tiers](https://fiverr.com/matrixstudios12/build-ai-agent-automation-n8n-langchain))
- Upwork's median rate for AI engineers is about **$35–$60/hr**. 2026 job posts for expert AI developers show a median of **$25–$45/hr**, and the top quartile reaches **$60+**. ([Upwork AI engineer cost](https://www.upwork.com/hire/artificial-intelligence-engineers/cost/), [UpHunt 2026 analysis](https://uphunt.io/blog/upwork-ai-consultant-hourly-rate-2026-data))
- Agency benchmarks for a custom RAG chatbot from a small or offshore team run **$12,000–$25,000** over 6–9 weeks. These are vendor pages with an interest in high quotes, so treat them as a ceiling. ([projectcostestimator](https://projectcostestimator.com/blog/chatbot-development-cost-2026), [Jahanzaib AI](https://dev.to/jahanzaibai/ai-chatbot-pricing-in-2026-what-you-will-actually-pay-after-109-builds-40ki))
- Hosted no-code chatbots (Chatbase and similar) cost **$19–$400/month**. That is the DIY alternative a buyer will compare against.

### Logic

You sit between marketplace gigs (cheap, generic, little testing) and agencies ($12k+). Without client case studies, the price has to be easy to say yes to. The site's own quality (working demos, an evaluation report, documentation) still justifies sitting **above** the Fiverr average. These prices work out to roughly $25–$40/hr of real effort, which matches the Upwork data for a credible early-career specialist.

| Package | Recommended | Typical effort |
|---|---|---|
| Website AI Chatbot | **From $450** | 12–18 h |
| Knowledge Base Assistant (RAG) | **From $1,200** | 30–40 h |
| Advanced Business Chatbot | **From $2,500** | 60–80 h |
| AI Agent Starter | **From $800** | 20–28 h |
| Business Automation Agent | **From $2,000** | 50–65 h |
| Advanced AI Agent Systems | **Custom quote** | scoped |
| Ongoing care | **From $150/month** | 4–5 h/month |

Terms shown on the site:
- 50% upfront, 50% on delivery.
- You own the code.
- AI and hosting usage paid at cost.
- 30 days of fixes after launch.

**Each one is a commitment. Approve them or change them.**

- No fake discounts, scarcity or "limited-time" offers.
- To hide every price at once, set `SHOW_PRICES = false` in `src/content/copy.ts`. The cards then show "Custom quote".
- Raise prices after the first 2–3 paid projects and real testimonials.

## Visual direction

- **Paper and ink, with one signal colour (#C8F03C).** Warm off-white sections alternate with near-black "night" bands for the demos, "why me" and the footer. It reads as a studio, not an "AI template". There are no robots, purple neon or floating blobs.
- **Type:** Instrument Serif for display headings (editorial, confident), Geist for UI and body text, Geist Mono for technical labels such as tool calls and timings. The mono labels are what signal "engineer".
- **Motion (GSAP):**
  - masked line reveals on headings;
  - batched fade-ups;
  - a looping agent-run illustration in the hero;
  - the lead-agent workflow lighting up step by step;
  - a scroll-scrubbed process timeline;
  - a cursor spotlight on package cards;
  - animated tab and mobile-menu transitions.
- Everything respects `prefers-reduced-motion`, and the content is visible without JavaScript. Smooth-scroll hijacking was deliberately left out: it hurts mobile scrolling and accessibility, which matters more for this audience.
