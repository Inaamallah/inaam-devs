import { PageReady } from "@/components/motion/PageReady";
import type { Metadata } from "next";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How InaamDevs handles contact-form enquiries and live demo conversations, which providers are involved, and what is not stored.",
  alternates: { canonical: "/privacy" },
  openGraph: { url: "/privacy", title: "Privacy notice | InaamDevs" },
};

export default function Privacy() {
  return (
    <article className="container-x max-w-3xl pt-32 pb-24 md:pt-40">
      <p className="eyebrow text-signal-deep">Privacy</p>
      <h1 className="display mt-4 text-5xl md:text-6xl">Plain-language privacy notice</h1>
      <div className="mt-10 space-y-8 text-lg leading-relaxed text-ink-2 [&_h2]:mb-2 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-ink">
        <section>
          <h2>Who runs this site</h2>
          <p>
            {site.fullName}, an independent developer based in {site.location}. Contact: <a className="underline" href={`mailto:${site.contact.email}`}>{site.contact.email}</a>.
          </p>
        </section>
        <section>
          <h2>Contact form</h2>
          <p>
            When you send an enquiry, your name, email, company and message are emailed to me through Resend, an email delivery service. I use them only to reply to you and
            discuss your project. I don&apos;t sell or share them, or add you to a mailing list. Ask me at any time and I&apos;ll delete them.
          </p>
        </section>
        <section>
          <h2>Live demos</h2>
          <p>
            What you type or say in the demos is sent to Groq, an AI provider, to generate a reply, and isn&apos;t stored by this site. Voice recordings are transcribed and then
            discarded. Please don&apos;t enter personal or confidential information in the demos. The businesses in the demos are fictional.
          </p>
        </section>
        <section>
          <h2>Cookies and tracking</h2>
          <p>
            This site uses Google Tag Manager to measure visits (pages viewed and where visitors come from). Google may set cookies or collect anonymous usage data for this. I
            don&apos;t use it for advertising. Standard server logs (such as IP address and page requested) are also kept by the hosting provider for security.
          </p>
        </section>
      </div>
      <PageReady />
    </article>
  );
}
