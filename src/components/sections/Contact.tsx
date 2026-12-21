import { Mail } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { LinkedinIcon, WhatsappIcon } from "@/components/ui/brand-icons";
import { contactCopy } from "@/content/copy";
import { site, whatsappLink } from "@/content/site";

const channels = [
  {
    icon: WhatsappIcon,
    label: "WhatsApp",
    value: site.contact.whatsappDisplay,
    href: whatsappLink("Hi Inaam, I saw your website and I'd like to discuss a project."),
    external: true,
    note: "Fastest reply",
  },
  { icon: Mail, label: "Email", value: site.contact.email, href: `mailto:${site.contact.email}`, external: false, note: "For detailed briefs" },
  { icon: LinkedinIcon, label: "LinkedIn", value: "in/inaamallah", href: site.contact.linkedin, external: true, note: "Message me directly" },
];

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="grain relative overflow-hidden border-t border-line bg-paper-2/60 py-20 md:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-48 -left-40 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgb(200_240_60/0.3),transparent_65%)] blur-2xl"
      />
      <div className="container-x relative grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="eyebrow mb-5 flex items-center gap-2 text-signal-deep">
            <span aria-hidden className="inline-block size-1.5 rounded-full bg-signal-deep" />
            {contactCopy.eyebrow}
          </p>
          <h2 id="contact-title" data-split className="display text-5xl md:text-6xl">
            {contactCopy.title}
          </h2>
          <p data-reveal className="mt-5 text-lg leading-relaxed text-ink-2">
            {contactCopy.sub}
          </p>

          <ul data-reveal className="mt-8 grid gap-3">
            {channels.map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-center gap-4 rounded-2xl border border-line bg-paper p-4 transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-ink/40"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-signal text-night">
                    <c.icon className="size-5" aria-hidden />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm text-ink-2">
                      {c.label} · {c.note}
                    </span>
                    <span className="block truncate font-medium">{c.value}</span>
                  </span>
                  {c.external && <span className="sr-only">(opens in a new tab)</span>}
                </a>
              </li>
            ))}
          </ul>
          <p data-reveal className="mt-6 font-mono text-xs text-ink-2">
            {site.location} · {site.timezone} · {site.replyPromise}
          </p>
        </div>

        <div data-reveal>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
