/**
 * Copy for /solutions/ai-chatbot-for-clinics. Uses the chatbot packages from copy.ts and the existing
 * clinic demos (fictional Brightside Dental Studio). No compliance claims are made.
 */
import type { ServicePageConfig } from "./types";

export const clinicsPage: ServicePageConfig = {
  path: "/solutions/ai-chatbot-for-clinics",
  offer: "chatbots",
  breadcrumb: { parent: { name: "Solutions", href: "/#demos" }, name: "AI chatbot for clinics" },
  seo: {
    title: "AI Chatbot for Clinics and Dental Practices",
    description:
      "An AI chatbot for dental and medical clinics that answers hours, prices and insurance questions, takes booking requests and hands medical questions to staff.",
  },
  schema: { name: "AI chatbot for clinics", serviceType: "AI chatbot development", audience: "Dental and medical clinics" },
  hero: {
    eyebrow: "Solution · Clinics",
    title: "An AI assistant for your clinic's front desk",
    answer:
      "I build AI chatbots for dental and medical clinics that answer patients' routine questions about hours, prices, insurance and preparation from your own information, take booking requests, and pass anything medical to your staff. It works on your website and WhatsApp, with a voice option for phone calls. Builds start at $450.",
    facts: ["Answers day and night", "No medical advice, ever", "Website, WhatsApp or phone", "From $450, one-time"],
  },
  ogLabel: "AI chatbot for clinics",
  sections: [
    {
      type: "cards",
      id: "questions",
      eyebrow: "The problem",
      title: "The questions that tie up your front desk",
      sub: "Most calls and messages to a clinic are the same few questions. Each one takes a receptionist away from the patient in front of them.",
      cols: 3,
      items: [
        { name: "Hours and location", text: "When you're open, where to park and how to get there, answered instantly at any hour." },
        { name: "Prices and treatments", text: "What a check-up or a treatment costs and how long it takes, straight from your own price list." },
        { name: "Insurance", text: "Which insurers you accept and how claims work, so patients know before they book." },
        { name: "Booking requests", text: "Collects the patient's name, contact, reason for visit and preferred time, and sends it to your team." },
        { name: "Cancellations and changes", text: "Explains your notice period and fees, and passes the request to staff." },
        { name: "Urgent messages", text: "Recognises urgent messages and gives your emergency number and same-day rules immediately." },
      ],
    },
    {
      type: "steps",
      id: "safety",
      eyebrow: "Safety",
      title: "Built for a clinic, not a shop",
      sub: "A clinic chatbot needs stricter rules than most. These are part of every clinic build.",
      items: [
        { name: "No medical advice", text: "It never diagnoses or recommends treatment. Symptoms and clinical questions go straight to your staff." },
        { name: "Your information only", text: "It answers only from the information you give it and says so when it doesn't know." },
        { name: "Emergencies first", text: "Urgent words trigger your emergency instructions before anything else." },
        { name: "Handoff to staff", text: "Anything it can't handle goes to your team with the patient's details attached." },
        { name: "Minimal data", text: "It collects only what a booking request needs, not medical records." },
      ],
    },
    {
      type: "demo",
      id: "demo",
      demo: "support",
      eyebrow: "Live demo",
      title: "Try a clinic chatbot",
      sub: "A working chatbot for a fictional dental clinic. Ask about Saturday hours, whitening prices or insurance, try to book, or ask something it shouldn't answer.",
      label: "Honest label: this runs on sample data for a fictional clinic. If the free AI tier is busy, it switches to a scripted fallback and tells you.",
    },
    { type: "packages", eyebrow: "Packages", title: "Start simple, add more later", sub: "Most clinics start with a website chatbot, then add WhatsApp and live booking lookups.", canDoLabel: "Every chatbot can" },
    {
      type: "demo",
      id: "voice",
      demo: "voice",
      eyebrow: "Voice option",
      title: "Answer routine phone calls too",
      sub: "Speak a question and the same clinic assistant answers out loud. In production this runs on a real phone number through a telephony provider. Voice is scoped separately.",
      label: "Honest label: this uses your microphone in the browser and sample data for a fictional clinic.",
    },
    { type: "process" },
  ],
  faq: {
    eyebrow: "Questions",
    title: "Clinic chatbot questions, answered",
    items: [
      {
        q: "Will the chatbot give medical advice?",
        a: "No. It answers practical questions from your own information, like hours, prices, insurance and preparation leaflets, and sends anything about symptoms or treatment to your staff.",
      },
      {
        q: "Can it book appointments directly into our system?",
        a: "By default it collects booking requests and sends them to your team. Booking directly into your practice software is possible when that software has an API, which we check in the discovery call.",
      },
      {
        q: "Does it work on WhatsApp?",
        a: "Yes, through the official WhatsApp Business API, which is part of the Advanced Business Chatbot package.",
      },
      {
        q: "Can it answer phone calls?",
        a: "Yes, with a voice version that answers routine calls using the same information. Voice is scoped separately because it needs a phone number and a telephony provider.",
      },
      {
        q: "Is patient data safe?",
        a: "The chatbot is designed to collect only what a booking request needs, not medical records. Conversations stay in accounts you own. If you need to meet a specific regulation, we scope how data is stored and handled in the discovery call.",
      },
      {
        q: "What languages can it speak?",
        a: "Any language the AI model supports. I've tested it in English and Roman Urdu, so it can reply in the language your patients write in.",
      },
      {
        q: "How much does a clinic chatbot cost?",
        a: "A website chatbot starts at $450 as a one-time build, and running costs are usually under $30 a month, paid directly to the providers. WhatsApp and live booking lookups start at $2,500.",
      },
    ],
  },
  cta: {
    title: "Want your front desk to breathe again?",
    sub: "Tell me which questions your team answers most. You'll get an honest view of what a chatbot can take off their plate, and a fixed price.",
    button: "Get a fixed quote",
  },
};
