# Phase 5: Conversion audit

I reviewed the site as a critical buyer who got the link in a LinkedIn message: a startup founder, a small-business owner, an operations manager, someone shopping for a chatbot, and someone who wants a workflow automated. I scored it twice, before and after the fixes, against the brief's rubric. **I did not round any score up to reach the target.**

## The 15 buyer questions (final state)

| # | Question | Answer |
|---|---|---|
| 1 | Do I get what he offers within 5 seconds? | **Yes.** The H1 reads "AI agents and chatbots that do the work, not just the talking.", with a role eyebrow and his face right above it. It paints in about 0.85 s on throttled mobile. |
| 2 | Is the positioning clear? | **Yes.** He offers two services, chatbots and agents. LLM, RAG and FastAPI only appear as supporting skills. |
| 3 | Can I tell the two services apart? | **Yes.** Services opens with "A chatbot talks to people. An agent takes action." Each offer has its own tab, plus "what it can do" and "best for" lists. |
| 4 | Is there real evidence? | **Partly.** BU InfoBot is a full case study with measured scores, including the weak ones. There are three personal builds with public code. **None of it is client work**, and the site says so. |
| 5 | Do the demos actually work? | **Yes.** All four run on real models (Groq) and are tested end to end. If the model is unavailable, they switch to a scripted fallback and show a label saying so. |
| 6 | Does it build trust? | **Moderately.** It has honest labels, "honest limits" sections, the evaluation method, his real photo, Genetech named, and a privacy page. It lacks testimonials, client logos, a domain email and a face-to-camera video. |
| 7 | Does it communicate business value? | **Yes.** The problem → solution → benefit table, a "For your business" line on every demo, and "What this means for your business" on the case study. |
| 8 | Are the packages understandable? | **Yes.** Three packages per service, each with a "from" price, a timeline, what's included, what's not, and a "best for" line. |
| 9 | Are the offers compelling? | **Reasonably.** Prices are set below agency rates and above marketplace gigs, there's one recommended starting package, and terms are fixed-price. Six packages plus a care plan is still a lot to choose from. The intent-router chips help with that. |
| 10 | Is there a clear reason to get in touch? | **Yes.** Every package has its own CTA that pre-fills the form. The form promises a reply within 24 hours and a free 30-minute call with no pitch. |
| 11 | Can I contact him easily? | **Yes.** WhatsApp, email, LinkedIn, and a form. If email sending fails, the form switches to a one-tap email or WhatsApp message with the details filled in. |
| 12 | Does it look professional on mobile? | **Yes.** Tested at 360–1920 px with no horizontal overflow. The menu has a focus trap and the header keeps a persistent "Let's talk" CTA. |
| 13 | Does anything look fake or exaggerated? | **No.** The demo businesses are labelled fictional, and the case study publishes its weak retrieval score. Every claim on the old portfolio that the evidence didn't support was removed (see `01-discovery.md`). |
| 14 | Would I seriously consider hiring him? | **For a first, well-scoped project at these prices, yes.** For a large or mission-critical system, a buyer will still want a reference. |
| 15 | What would stop me getting in touch? | No client references. A Gmail address. No calendar booking link. |

## Scorecard

| Category | Max | Pass 1 | Pass 2 (final) |
|---|---:|---:|---:|
| Positioning and messaging | 15 | 13 | 14 |
| Visual design and UX | 15 | 13 | 14 |
| Service clarity and offers | 15 | 13 | 13 |
| Project evidence and demonstrations | 20 | 16 | 17 |
| Trust and credibility | 15 | 10 | 11 |
| Conversion and CTAs | 10 | 8 | 9 |
| Performance and mobile experience | 10 | 7 | 9 |
| **Total** | **100** | **80** | **87** |

## Weaknesses found, and what was done

| # | Problem | Why it matters | Fix | Status |
|---|---|---|---|---|
| 1 | The hero headline appeared only after JavaScript hydrated, the fonts loaded and SplitText ran. LCP was **3.6 s** on throttled mobile. | LinkedIn traffic is mostly mobile, often on slow connections. A blank hero for 3 s loses people before they read the offer. | The hero (and the case-study header) now use a CSS-only entrance that starts on first paint. | **Fixed.** LCP is now **0.80–0.90 s** (Pixel 7 emulation, 4× CPU throttle, ~1.6 Mbps, 150 ms latency). CLS is 0. |
| 2 | On phones the header CTA wrapped onto two lines. Hiding it would have left mobile visitors with no persistent CTA. | The header is the one CTA visible at every scroll position. | Phones show a short "Let's talk" button; larger screens keep "Discuss your project". | **Fixed** |
| 3 | His face appeared only in About, two-thirds of the way down the page. | People buy from a person. A face above the fold makes the LinkedIn → site handoff feel continuous. | Added his avatar, with an "available" dot, to the hero eyebrow. The name is dropped on very small screens so the eyebrow doesn't wrap. | **Fixed** |
| 4 | On a fast scroll, some fade-in blocks stayed partly transparent for up to ~4 s, because large batches stacked up long staggers. | Content that looks faded reads as broken and fails contrast checks. | Elements already scrolled past now appear instantly, the stagger is capped at 0.4 s per batch, and a page-end safety net shows anything still hidden. | **Fixed.** Covered by a test (all reveals visible after scrolling) and verified on repeated runs. |
| 5 | The two external Streamlit "Live demo" links open a "this app has gone to sleep" page. | A buyer who clicks "Live demo" and sees "Zzzz" assumes it's broken. | Relabelled "Live demo (free host, ~30s to wake)". The four on-site demos are the main proof anyway. | **Mitigated.** The real fix is the remaining task "Keep Streamlit demos awake" in `04-handover.md`. |
| 6 | Knowledge-assistant citations relied on the model writing inline `[§x]` markers, which it sometimes skipped. | Visible citations are the main selling point of a RAG assistant. | Added a "Cited:" row built from the validated citation list, so sources always show. | **Fixed** |
| 7 | An unknown `/work/...` URL returned HTTP 200 (a side effect of streaming). | That's a soft 404: bad for SEO, and the link checker can't catch broken links. | `proxy.ts` returns a real 404 for unknown project slugs. | **Fixed** |
| 8 | A hydration error (#418): GSAP edited the DOM before React finished hydrating. | It can blank the H1 and delay interactivity. | Motion now waits for a page-ready signal from each route. | **Fixed.** No console errors on any page. |
| 9 | No client testimonials, client logos or paid case studies. | This is the biggest trust gap. Buyers want proof that someone like them was happy. | Not fixable honestly today. The site uses measurable evidence instead: scores, working demos and public code. It doesn't fake social proof. | **Your input.** Add the first genuine testimonial after the first paid project. Ask for permission to name the client. |
| 10 | The contact email is a Gmail address. | A domain email (for example hello@inaamdevs.com) looks more established. | Change `site.contact.email` once the domain is live. | **Your input** |
| 11 | No calendar booking link. | Some founders would rather pick a slot than write a message. | The form promises a reply within 24 hours and WhatsApp offers a fast route. Adding a Cal.com or Calendly link is a 2-minute change in `site.ts` once you have an account. | **Your input (optional)** |
| 12 | The intro video is animated motion graphics, not you on camera. | A face-to-camera clip builds more trust than motion graphics. | The current video is honest: real demos and real numbers, no fabricated footage, captions included. | **Your input (optional).** Record 30–45 s to camera and swap the file. |
| 13 | Prices and terms are recommendations you haven't approved yet. | Publishing prices you won't honour damages trust. | Every figure lives in one file. `SHOW_PRICES = false` switches every card to "Custom quote" at once. | **Your input, required before launch** |
| 14 | About 680 KB of JavaScript (uncompressed) on the home page: React, GSAP and four demo UIs. | That's heavy for low-end Android phones. | Mitigated: the content above the fold no longer depends on JS, and the animations pause off-screen. Further savings would mean lazy-loading the demo panels. | **Accepted for now** |

## Why it's 87, not 90+

What keeps the score below 90 is **trust, and evidence from client work**. Neither can be built in code without fabricating something, which the brief forbids. These steps would close the gap:

| Action | Owner | Expected effect |
|---|---|---|
| Approve prices and terms; add `RESEND_API_KEY` so the form emails you directly | You (about 15 min) | +1 Conversion |
| Domain email instead of Gmail | You, after the domain | +1 Trust |
| A short face-to-camera intro video | You | +1 Trust |
| The first real testimonial or named client project | You, after the first paid job | +2 Trust, +1 Evidence |

With the first three done, the site honestly scores about **90**. With a genuine client testimonial on top, it scores about **92–93**.

## Test evidence (final run)

- `npm run typecheck`, `npm run lint` and `npm run build`: clean, with no warnings.
- Playwright, on desktop at 1440×900 and mobile (Pixel 7): **27 passed, 1 skipped** (the mobile-only menu test is skipped on desktop). Two repeated full runs before the final tweaks were also green. Coverage:
  - home H1 and anchors, all reveals visible, no console errors
  - no horizontal overflow from 360 to 1920 px
  - every internal link and anchor resolves; `sitemap`, `robots`, OG image, video, captions and photo all return 200; an unknown project slug returns 404
  - contact links (WhatsApp, email, LinkedIn)
  - all four demos answer on the live models
  - package CTAs pre-fill the form
  - form validation, focus management and the not-configured fallback
  - mobile menu: focus trap, Escape to close, link navigation
  - reduced motion shows everything at once
  - the case-study page renders
  - **axe (WCAG 2.1 AA): no serious or critical violations** on `/`, `/work/bu-infobot` and `/privacy`
- SEO:
  - each page has a unique title and description, plus a canonical URL
  - OG and Twitter images
  - `lang="en"` and a single H1
  - JSON-LD: ProfessionalService and FAQPage
  - sitemap and robots (`/api/` is disallowed)
  - every image has alt text
- External links: all GitHub links return 200. The LinkedIn URL is correct, though LinkedIn blocks bots (status 999). The Streamlit apps work but were asleep (see item 5).
