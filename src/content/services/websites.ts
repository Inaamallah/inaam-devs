/** Copy for /services/websites. Packages and timelines come from copy.ts. */
import type { ServicePageConfig } from "./types";

export const websitesPage: ServicePageConfig = {
  path: "/services/websites",
  offer: "websites",
  breadcrumb: { parent: { name: "Services", href: "/#services" }, name: "Websites" },
  seo: {
    title: "Website Design for Small Businesses, AI-Ready",
    description:
      "Fast, mobile-first business websites, custom-designed and built in Next.js, with SEO basics, WhatsApp and contact forms, and an optional AI chatbot.",
  },
  schema: { name: "Website design and development", serviceType: "Website design", audience: "Small businesses and professionals" },
  hero: {
    eyebrow: "Service · Websites",
    title: "Websites that turn visitors into enquiries",
    answer:
      "I design and build fast, mobile-first websites for small businesses and professionals: a clear message, one obvious next step, and enquiries sent straight to your inbox or WhatsApp. Each site is custom-designed and built in Next.js, like this one, with SEO basics included and an AI chatbot as an option. Quoted at a fixed price after a free call.",
    facts: ["Usually 2–3 weeks", "Custom design, no template", "SEO basics included", "AI chatbot optional"],
  },
  ogLabel: "Website design and development",
  sections: [
    {
      type: "cards",
      id: "included",
      eyebrow: "What's included",
      title: "Everything a small-business site needs",
      sub: "A website's job is simple: explain what you do in seconds and make contacting you effortless.",
      cols: 3,
      items: [
        { name: "Custom design", text: "Up to 5 pages designed for your business, not a template, with one clear message and one obvious next step." },
        { name: "Fast on phones", text: "Mobile-first, quick to load and accessible, because most visitors arrive on a phone." },
        { name: "Enquiries that reach you", text: "A contact form plus WhatsApp and email links, with enquiries sent straight to your inbox." },
        { name: "SEO basics", text: "Page titles, descriptions, a sitemap and social previews, so Google and link shares show your site properly." },
        { name: "Easy to update", text: "A guide to editing your own content, so small changes don't need a developer." },
        { name: "Ready for AI", text: "Add a chatbot trained on your content now or later, without rebuilding the site.", link: { label: "About AI chatbots", href: "/services/ai-chatbots" } },
      ],
    },
    { type: "packages", eyebrow: "Packages", title: "Two ways to start", sub: "Each website is quoted at a fixed price after a free call, in a written proposal before any work begins.", canDoLabel: "Every site gets" },
    {
      type: "cards",
      id: "proof",
      eyebrow: "Proof",
      title: "You're looking at one",
      cols: 2,
      items: [
        { name: "This website", text: "Designed and built by me in Next.js: server-rendered pages, structured data for search engines, a sitemap, share images for every page and live AI demos built in." },
        { name: "Built to be found", text: "Every page has its own title, description and canonical address, and plain-English answers near the top that search engines and AI assistants can quote.", link: { label: "Read the guides", href: "/guides" } },
      ],
    },
    { type: "process" },
  ],
  faq: {
    eyebrow: "Questions",
    title: "Website questions, answered",
    items: [
      {
        q: "How much does a business website cost?",
        a: "Each website gets a fixed price after a free call, because the number of pages, content and features vary. You'll get a written proposal with the price and timeline within 48 hours of the call.",
      },
      {
        q: "How long does it take to build a website?",
        a: "A business website usually takes 2–3 weeks. A website with an AI assistant usually takes 3–4 weeks.",
      },
      {
        q: "Do you use templates or WordPress?",
        a: "No. Each site is custom-designed and built in Next.js, which keeps it fast and lets me add AI features cleanly.",
      },
      {
        q: "Can I edit the website myself?",
        a: "Yes. You get a guide to editing your content, so you can update text and details without a developer.",
      },
      {
        q: "Is SEO included?",
        a: "The basics are: page titles, descriptions, a sitemap and social previews, on a fast, mobile-first site. Ongoing SEO work like writing articles is separate.",
      },
      {
        q: "Can I add an AI chatbot later?",
        a: "Yes. Every site is built ready for a chatbot, so it can be added later without rebuilding. Or choose the Website + AI Assistant package and launch with both.",
      },
    ],
  },
  cta: {
    title: "Need a website that brings in enquiries?",
    sub: "Tell me about your business and who you want to reach. You'll get a plan and a fixed price.",
    button: "Plan my website",
  },
};
