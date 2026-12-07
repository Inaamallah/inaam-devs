# Phase 6: Handover

## 1. What was built

The new site is a separate project in `d:\Projects\Portfolio\inaam-engineer\`, which is **not** a copy of the old portfolio.

**Pages**
- **Home:** hero, intro video, problems → solutions, four live demos, services and packages (AI chatbots, AI agents, AI software, websites), projects, a CTA band, process, why me, about, FAQ, contact.
- `/work/bu-infobot`, `/work/bazaar-cart`, `/work/scholar-rag`, `/work/document-qa`: case studies.
- `/privacy`, a custom 404, `sitemap.xml`, `robots.txt`, an Open Graph image and a favicon.

**Server endpoints**
- `/api/demo/support`, `/knowledge`, `/lead`, `/voice`, `/speak`: the live demos, rate-limited.
- `/api/contact`: the enquiry form.

The existing portfolio at **www.inaam.engineer was not touched**. Its source isn't on this machine; I only read the live site during discovery. Nothing in this project deploys to or changes it.

## 2. Technologies

| Area | Choice |
|---|---|
| Framework | Next.js 16.5 (App Router, Cache Components, `proxy.ts`), React 19, TypeScript |
| Styling | Tailwind CSS v4: design tokens in `src/app/globals.css` (`@theme`) |
| Motion | GSAP 3.15 with ScrollTrigger and SplitText, plus `@gsap/react`. A CSS entrance for content above the fold. Respects `prefers-reduced-motion`. |
| Icons | lucide-react, plus custom SVGs for GitHub, LinkedIn and WhatsApp |
| AI (demos) | Groq API, server-side only: an LLM fallback chain, Whisper speech-to-text and optional Orpheus text-to-speech. Retrieval is a small BM25 search in TypeScript. |
| Email | Resend (REST API, no SDK) |
| Video | Remotion 4, rendered from code in `video/` |
| Testing | Playwright with axe-core |

## 3. Run it locally

```bash
cd d:\Projects\Portfolio\inaam-engineer
npm install
# .env.local already exists with GROQ_API_KEY. To recreate it: copy .env.example to .env.local and fill it in
npm run dev                         # http://localhost:3000
```

Full production check:

```bash
npm run typecheck && npm run lint && npm run build
npx next start -p 3100              # terminal 1
npx playwright install chromium     # first time only
npm run test:e2e                    # terminal 2 (BASE_URL defaults to http://localhost:3100)
```

## 4. Environment variables

Set these in **Vercel → Project → Settings → Environment Variables** (Production and Preview). Never put them in code.

| Variable | Required | What it does | Without it |
|---|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | **Yes** | Canonical URLs, sitemap, OG tags, for example `https://inaamdevs.com` (no trailing slash) | Defaults to `https://inaamdevs.com` |
| `GROQ_API_KEY` | **Yes** | Powers the four live demos (free tier) | Demos run in a labelled scripted fallback |
| `RESEND_API_KEY` | **Yes** | Emails each enquiry to you | Visitors get a one-tap "send by email or WhatsApp" with their details filled in |
| `CONTACT_TO_EMAIL` | **Yes** | Where enquiries arrive | Defaults to your Gmail |
| `CONTACT_FROM_EMAIL` | Optional | Sender address. Until you verify a domain in Resend, keep the default `onboarding@resend.dev`. That sender only delivers to **your Resend account's own email**, so sign up to Resend with the same address as `CONTACT_TO_EMAIL`. | Uses the default |
| `GROQ_MODELS` | Optional | Model fallback order | `openai/gpt-oss-120b,qwen/qwen3.8-27b,openai/gpt-oss-20b` |
| `GROQ_TTS_ENABLED` / `GROQ_TTS_VOICE` | Optional | Server-side voice for the voice demo. First accept the Orpheus model terms in the Groq console. | The visitor's browser voice is used |

**Costs:** Groq's and Resend's free tiers cover expected outreach traffic (Resend allows 3,000 emails a month). Groq's free tier is limited to about 8,000 tokens a minute. When it's busy, the demos switch to the fallback and say so. Each visitor IP is capped at 10–20 calls per demo per 10 minutes (lower for the lead and voice demos) and at 5 enquiries per hour.

## 5. Deploy to Vercel

1. Push the project to a **new** GitHub repository, for example `inaamdevs-site`. `.env.local` is git-ignored, so the key stays out of the repository.
2. Go to vercel.com → **Add New → Project** → import the repository. Vercel detects Next.js automatically; keep the defaults.
3. Add the environment variables from section 4, then click **Deploy**.
4. Open the `*.vercel.app` URL. Try one demo, then send yourself a test enquiry.

The `video/` folder is a separate package that isn't part of the site build. The rendered files are already in `public/video/`.

## 6. Connect the domain

The business name is **InaamDevs** (chosen 2026-12-07). On that day `inaamdevs.com` and `inaamdevs.dev` were unregistered; buy the `.com` soon. Before printing the name anywhere, also search it in the WIPO Global Brand Database and with IPO Pakistan.

1. Buy the domain from any registrar (Namecheap, Porkbun, Cloudflare and so on).
2. Go to Vercel → Project → **Settings → Domains**. Add `inaamdevs.com` **and** `www.inaamdevs.com`, and choose which one redirects to the other.
3. At your registrar, add exactly the DNS records Vercel shows. Usually that's an **A** record for `@` pointing to Vercel's IP, and a **CNAME** for `www` pointing to Vercel's DNS host. Alternatively, switch the domain's nameservers to Vercel's.
4. HTTPS is set up automatically once DNS has propagated (minutes to a few hours).
5. Set `NEXT_PUBLIC_SITE_URL` to the final address and redeploy. This updates the canonical URL, sitemap and OG tags.
6. **Optional, recommended:** verify the domain in Resend. Then set `CONTACT_FROM_EMAIL="Website <hello@inaamdevs.com>"` and use a domain email on the site (`src/content/site.ts`).

**About inaam.engineer:** it still points to your old portfolio. When you're ready, you can either:
- move it to this Vercel project and redirect it to the new domain, or
- leave it as your general portfolio.

That's your decision. Nothing here changes it.

## 7. Video assets

| File | Use |
|---|---|
| `public/video/intro.mp4` | 49 s, 1920×1080, about 5 MB. Your voice-over over original music, mixed to −14 LUFS (the online-video standard). Captions burned in. |
| `public/video/intro-poster.jpg` | Poster frame shown before playback |
| `public/video/intro.vtt` | Captions track for the site player, generated from the voice timings |
| `public/video/intro.srt` | Captions for uploading to LinkedIn |
| `video/out/intro-square.mp4` | **1080×1080 version for LinkedIn posts and DMs**. Git-ignored; copy it somewhere safe. |
| `assets-input/voice/enhanced_1.mp3` | Your enhanced take of all six lines: **this is the voice in the video** (kept untouched) |
| `assets-input/voice/Line 1–6.mp4` | Your first raw recordings (kept untouched). Used only if `enhanced_1.mp3` is removed. |
| `video/scripts/audio.py` | Voice processing (high-pass, noise reduction, EQ, de-esser, compression, loudness match), timeline and captions from the word timings, and the final mix with music ducking. Needs Python with numpy and scipy. |
| `video/voice/enhanced_full.json` | Word timings transcribed once from the enhanced take, so the pipeline runs offline (`line1–6.json`: same for the first recordings) |
| `video/public/music.wav` | Background music: an original instrumental composed in code by `video/scripts/make-music.mjs`, arranged to the scene timings, so it's royalty-free and yours |
| `video/public/soundtrack.wav` | The final mix the video uses |
| `video/src/Intro.tsx` | Visuals. Timings come from `video/src/timeline.json`. To redo the voice: replace `assets-input/voice/enhanced_1.mp3` (or delete it to use per-line `Line N` files), then inside `video/` run `npm run audio`, `npm run render`, `npm run render:square` and `npm run poster`. If the words change, update `CHUNKS` in `audio.py` and the transcript in `src/content/copy.ts` (`video.transcript`), and re-transcribe (`video/voice/enhanced_full.json`). |

The video is your own voice over motion graphics made from the real demos. There's no stock footage, no licensed music and no fabricated clients. To swap in a track you've licensed, replace `video/public/music.wav` (48 kHz WAV, keep the name), run `python scripts/audio.py mix` and render again.

## 8. Assets and documents created

- `docs/01-discovery.md`: audit of the old site, evidence ranking, reference-site lessons
- `docs/02-strategy.md`: positioning, page structure, **pricing research and recommendations**, visual direction
- `docs/03-audit.md`: the conversion audit, scored twice
- `docs/04-handover.md`: this file
- `public/images/inaam.jpeg`: your photo (1442×1451)
- **InaamDevs logo and brand kit:** `brand/` (marks, lockups, LinkedIn profile picture and banner). The guide is in `docs/06-brand.md`.
- `src/app/icon.svg`, `src/app/apple-icon.tsx`, `src/app/opengraph-image.tsx`: favicon, iPhone icon and the generated social preview image
- Demo knowledge bases in `src/content/demo-data.ts`: "Brightside Dental Studio" and the "Northpeak Logistics" handbook, both clearly marked fictional

## 9. What still needs your input

**Before you send the link to anyone:**
1. **Approve or change the prices and terms** in `src/content/copy.ts`. The reasoning is in `docs/02-strategy.md`. The new **AI Software** and **Websites** packages show "Custom quote": add starting prices there when you've decided them (the `price` and `priceNote` fields). The terms are:
   - 50/50 payment
   - 30 days of fixes
   - you own the code
   - usage costs passed on at cost
   - "reply within 24 hours"
   - care plan from $150 a month

   To publish no prices at all, set `SHOW_PRICES = false`.
2. **Rotate the Groq API key.** It was pasted into chat. Create a new key in the Groq console, put it in Vercel, and delete the old one.
3. **Create a Resend account** with your Gmail, then add `RESEND_API_KEY` in Vercel.
4. **Choose and buy the domain**, then follow section 6.
5. **Check the About facts** in `src/content/copy.ts`:
   - BS AI at Bahria University Karachi
   - AI Engineer Intern at Genetech Solutions, building the QA-automation agent
   - Team Lead, Bahria University AI Club
   - working hours Mon–Sat, PKT (this one is set in `src/components/sections/WhyAbout.tsx`)

**Soon after launch (these raise the score; see `03-audit.md`):**

6. Switch to a domain email address.
7. **Keep the Streamlit demos awake.** Open them before sending outreach, or move them to a host that doesn't sleep. Otherwise visitors see a "gone to sleep" page.
8. Optionally, add a Cal.com or Calendly link, a face-to-camera intro video, (the headshot has been updated).
9. Add your **first genuine testimonial** after your first paid project, with the client's permission.
10. Optionally, accept the Orpheus terms in Groq and set `GROQ_TTS_ENABLED=true` for a better voice demo.

## 10. Final score and readiness

**Final conversion audit score: 87/100.** The first pass scored 80. The full breakdown is in `03-audit.md`.

**Is it ready for LinkedIn client outreach?**

**Yes, once items 1–4 above are done** (about an hour, plus waiting for DNS).

The site already does what outreach needs:
- it states the offer within seconds;
- it lets a founder try four working AI systems on the page;
- it shows measured evidence and public code;
- it makes contact effortless on mobile.

It's honest throughout, which protects your reputation when people check.

What it can't show yet is **client proof**. Expect it to convert best with small and mid-sized businesses and founders who want a well-scoped first project (the $450–$2,000 packages). It will convert less well with larger companies that require references. Your first two or three delivered projects, written up as case studies with testimonials, are the biggest lever left. The code makes them easy to add: add an entry to `src/content/projects.ts`.
