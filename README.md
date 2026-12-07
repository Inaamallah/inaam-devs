# InaamDevs: AI Agent & Chatbot Developer website

The client-acquisition site for Inaam (Inaamallah Sarfraz). It is built to turn visitors from LinkedIn outreach into enquiries.

- **Stack:** Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS v4, GSAP 3.15 (ScrollTrigger, SplitText) with `@gsap/react`, and lucide-react.
- **Live demos:** route handlers calling Groq: an LLM fallback chain, Whisper speech-to-text and optional Orpheus text-to-speech. Each demo has a labelled scripted fallback.
- **Contact form:** goes through Resend. With no key, it offers to send the enquiry by email or WhatsApp in one tap.
- **Intro video:** 49 s with Inaam's voice-over, rendered from code with Remotion (`video/`). Output: `public/video/intro.mp4`.
- **Tests:** Playwright and axe (`tests/`).

## Run locally

```bash
npm install
cp .env.example .env.local        # add GROQ_API_KEY (and RESEND_API_KEY if you want real emails)
npm run dev                       # http://localhost:3000
```

Production check:

```bash
npm run typecheck && npm run lint && npm run build
npm start -- -p 3100              # in one terminal
npx playwright install chromium   # once
npm run test:e2e                  # in another terminal
```

## Project structure

```
src/
  app/                      routes: home, /work/[slug], /privacy, 404, sitemap, robots, OG image, icon
    api/demo/{support,knowledge,lead,voice,speak}/route.ts   live demo endpoints (rate-limited)
    api/contact/route.ts    enquiry → Resend email
  components/
    layout/                 Header (mobile menu, focus trap), Footer
    sections/               Hero, IntroVideo, Problems, Demos, Services, Projects, Process, Why/About, Faq, Contact, CtaBand
    demos/                  SupportChatDemo, KnowledgeDemo, LeadAgentDemo, VoiceDemo
    motion/Motion.tsx       site-wide GSAP reveal system ([data-split], [data-reveal])
    work/FlowDiagram.tsx    architecture diagrams for case studies
  content/                  ALL copy, prices, projects and demo data. Edit text here, not in components.
  lib/                      groq (server-only), demos (agents), retrieve (BM25), rate-limit, validation, gsap, prefill
video/                      Remotion project for the intro video (separate package.json)
tests/site.spec.ts          end-to-end, link, demo, form, mobile, reduced-motion and axe tests
docs/                       discovery, strategy, audit and handover notes
```

## Editing content

| To change… | Edit |
|---|---|
| Headline, services, prices, FAQ, about | `src/content/copy.ts` |
| Hide all prices ("Custom quote") | `SHOW_PRICES = false` in `src/content/copy.ts` |
| Contact details, nav | `src/content/site.ts` |
| Case studies | `src/content/projects.ts` |
| Demo businesses and knowledge | `src/content/demo-data.ts` |
| Photo | replace `public/images/inaam.jpeg` (portrait, at least 800px tall) |
| Intro video | Re-record into `assets-input/voice/Line 1–6`, edit caption text in `video/scripts/audio.py` (`CHUNKS`), then in `video/`: `npm run audio`, `npm run render`, `npm run render:square`, `npm run poster`. Visuals: `video/src/Intro.tsx` |

See [docs/04-handover.md](docs/04-handover.md) for deployment, the domain and the remaining to-dos.
