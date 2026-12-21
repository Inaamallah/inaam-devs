"use client";

import Link from "next/link";
import { LogoMark, Wordmark } from "@/components/brand/Logo";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { buttonClass } from "@/components/ui/primitives";
import { nav, primaryCta, site } from "@/content/site";
import { gsap, MOTION_OK } from "@/lib/gsap";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setHidden(y > 480 && y > last + 4);
      if (y < last - 4) setHidden(false);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mobile menu: lock scroll, trap focus, close on Escape, animate items in.
  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    if (!panel) return;
    document.body.style.overflow = "hidden";
    const focusables = () => Array.from(panel.querySelectorAll<HTMLElement>("a,button"));
    focusables()[0]?.focus();

    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.fromTo(panel, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 0.55, ease: "expo.out" });
      gsap.from(panel.querySelectorAll("[data-menu-item]"), { y: 28, opacity: 0, duration: 0.6, stagger: 0.05, ease: "expo.out", delay: 0.1 });
    });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
      if (e.key === "Tab") {
        const f = focusables();
        const first = f[0];
        const lastEl = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          lastEl.focus();
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      mm.revert();
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
        hidden && !open ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div
        className={`container-x flex items-center justify-between gap-4 transition-[padding] duration-300 ${scrolled ? "py-2.5" : "py-4 md:py-5"}`}
      >
        <div
          className={`flex w-full items-center justify-between gap-4 rounded-full pr-1.5 pl-4 transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
            scrolled || open ? "bg-paper/85 shadow-[0_1px_0_rgb(18_18_20/0.08),0_8px_30px_-12px_rgb(18_18_20/0.18)] backdrop-blur-md" : "bg-transparent"
          }`}
        >
          <Link href="/" className="flex items-center gap-2.5 py-2" aria-label={`${site.brand}, home`}>
            <LogoMark variant="signal" className="size-8 shrink-0" />
            <span className="leading-tight">
              <Wordmark className="block text-[0.95rem] font-semibold" />
              <span className="hidden font-mono text-[0.65rem] tracking-wide text-ink-2 uppercase sm:block">AI · Software · Websites</span>
            </span>
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="relative rounded-full px-3.5 py-2 text-[0.92rem] text-ink-2 transition-colors hover:text-ink after:absolute after:inset-x-3.5 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-ink after:transition-transform after:duration-300 hover:after:scale-x-100"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2 py-1.5">
            <Link href={primaryCta.href} className={buttonClass("primary", "min-h-10 py-2 text-sm whitespace-nowrap max-sm:px-4")}>
              <span className="sm:hidden">Let&apos;s talk</span>
              <span className="max-sm:hidden">{primaryCta.label}</span>
            </Link>
            <button
              ref={toggleRef}
              type="button"
              className="grid size-11 place-items-center rounded-full border border-ink/15 lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div
          ref={panelRef}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-x-0 top-0 -z-10 flex h-dvh flex-col bg-paper px-5 pt-24 pb-8 lg:hidden"
        >
          <nav aria-label="Mobile">
            <ul className="divide-y divide-line border-y border-line">
              {nav.map((item, i) => (
                <li key={item.href} data-menu-item>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline justify-between py-4 text-3xl display"
                  >
                    {item.label}
                    <span className="font-mono text-xs text-ink-2">0{i + 1}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div data-menu-item className="mt-auto grid gap-3">
            <Link href={primaryCta.href} onClick={() => setOpen(false)} className={buttonClass("primary", "w-full py-3.5")}>
              {primaryCta.label}
            </Link>
            <p className="text-center text-sm text-ink-2">{site.replyPromise}</p>
          </div>
        </div>
      )}
    </header>
  );
}
