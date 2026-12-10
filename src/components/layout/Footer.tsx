import Link from "next/link";
import { LogoMark, Wordmark } from "@/components/brand/Logo";
import { nav, site, whatsappLink } from "@/content/site";

export function Footer() {
  return (
    <footer className="on-night bg-night text-fog">
      <div className="container-x grid gap-10 border-t border-night-line py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="flex items-center gap-2.5">
            <LogoMark variant="signal" className="size-8 shrink-0" />
            <Wordmark className="font-semibold" />
            <span className="text-fog-2">· AI &amp; web development</span>
          </p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-fog-2">
            {site.brand} is the AI and web development practice of {site.fullName}. Custom AI agents, chatbots, AI software and websites for small businesses and startups. Based in {site.location}, working with clients worldwide.
          </p>
        </div>
        <nav aria-label="Footer">
          <p className="eyebrow mb-3 text-fog-2">Site</p>
          <ul className="grid gap-2 text-sm">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-signal">
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/services/ai-chatbots" className="hover:text-signal">
                AI chatbots
              </Link>
            </li>
            <li>
              <Link href="/services/ai-agents" className="hover:text-signal">
                AI agents
              </Link>
            </li>
            <li>
              <Link href="/services/ai-software" className="hover:text-signal">
                AI software
              </Link>
            </li>
            <li>
              <Link href="/services/websites" className="hover:text-signal">
                Websites
              </Link>
            </li>
            <li>
              <Link href="/solutions/ai-chatbot-for-clinics" className="hover:text-signal">
                Clinic chatbots
              </Link>
            </li>
            <li>
              <Link href="/guides" className="hover:text-signal">
                Guides
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="hover:text-signal">
                Privacy
              </Link>
            </li>
          </ul>
        </nav>
        <div>
          <p className="eyebrow mb-3 text-fog-2">Contact</p>
          <ul className="grid gap-2 text-sm">
            <li>
              <a href={`mailto:${site.contact.email}`} className="hover:text-signal">
                {site.contact.email}
              </a>
            </li>
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="hover:text-signal">
                WhatsApp {site.contact.whatsappDisplay}
              </a>
            </li>
            <li>
              <a href={site.contact.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-signal">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={site.contact.github} target="_blank" rel="noopener noreferrer" className="hover:text-signal">
                GitHub
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="container-x flex flex-col gap-2 border-t border-night-line py-6 text-xs text-fog-2 sm:flex-row sm:justify-between">
        <p>© {site.brand} · {site.fullName}. All rights reserved.</p>
        <p>Demo businesses on this site are fictional samples.</p>
      </div>
    </footer>
  );
}
