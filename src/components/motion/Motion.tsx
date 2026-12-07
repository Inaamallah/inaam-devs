"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { gsap, MOTION_OK, REDUCED, ScrollTrigger, SplitText } from "@/lib/gsap";
import { PAGE_READY } from "./PageReady";

/**
 * One place for the page-wide motion language:
 *  - [data-split]   headings revealed line by line (masked), hero immediately, others on scroll
 *  - [data-reveal]  groups that fade up as they enter the viewport, batched for a natural stagger
 *
 * Starts only after the page has hydrated (see PageReady), so GSAP never edits DOM React is still
 * hydrating. CSS hides elements only until html.motion-ready; from then on GSAP owns their state,
 * so if React ever re-renders an element it stays visible.
 */
export function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    let mm: gsap.MatchMedia | null = null;

    const start = () => {
      if (mm) return;
      mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        const splits: SplitText[] = [];
        let cancelled = false;

        const run = () => {
          if (cancelled) return;
          // Elements the visitor has already scrolled past are shown as-is; only what's ahead animates.
          const all = gsap.utils.toArray<HTMLElement>("[data-reveal]");
          const ahead = all.filter((el) => el.getBoundingClientRect().bottom > 0);
          gsap.set(all.filter((el) => !ahead.includes(el)), { opacity: 1, y: 0 });
          gsap.set(ahead, { opacity: 0, y: 24 });

          document.querySelectorAll<HTMLElement>("[data-split]").forEach((el) => {
            const isHero = el.dataset.split === "hero";
            splits.push(
              SplitText.create(el, {
                type: "lines",
                mask: "lines",
                linesClass: "split-line",
                autoSplit: true,
                onSplit(self) {
                  gsap.set(el, { visibility: "visible" });
                  return gsap.from(self.lines, {
                    yPercent: 105,
                    duration: isHero ? 1.1 : 0.9,
                    stagger: 0.09,
                    ease: "expo.out",
                    delay: isHero ? 0.1 : 0,
                    scrollTrigger: isHero ? undefined : { trigger: el, start: "top 88%", once: true },
                  });
                },
              }),
            );
          });

          // Off-screen elements (skipped by a fast scroll) appear instantly; on-screen ones fade up
          // with a stagger capped so a big batch never takes longer than ~0.4s to start.
          const show = (batch: Element[]) => {
            const onScreen = batch.filter((el) => {
              const r = el.getBoundingClientRect();
              return r.bottom > 0 && r.top < window.innerHeight;
            });
            gsap.set(batch.filter((el) => !onScreen.includes(el)), { opacity: 1, y: 0, overwrite: true });
            if (onScreen.length)
              gsap.to(onScreen, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out", stagger: Math.min(0.08, 0.4 / onScreen.length), overwrite: true });
          };
          // onLeave covers very fast scrolls that skip past an element between frames.
          ScrollTrigger.batch(ahead, { start: "top 92%", once: true, onEnter: show, onLeave: show });
          // Anything still hidden at the very end of the page (short last sections) is shown.
          ScrollTrigger.create({
            trigger: document.body,
            start: "bottom bottom+=2",
            once: true,
            onEnter: () => show(ahead.filter((el) => Number(gsap.getProperty(el, "opacity")) < 1)),
          });

          root.classList.add("motion-ready");
          ScrollTrigger.refresh();
        };

        if (document.fonts?.status === "loaded") run();
        else document.fonts.ready.then(run);

        return () => {
          cancelled = true;
          splits.forEach((s) => s.revert());
        };
      });

      mm.add(REDUCED, () => {
        root.classList.add("motion-ready");
      });
    };

    const onReady = () => window.__pageReady === window.location.pathname && start();
    if (window.__pageReady === window.location.pathname) start();
    window.addEventListener(PAGE_READY, onReady);

    return () => {
      window.removeEventListener(PAGE_READY, onReady);
      mm?.revert();
    };
  }, [pathname]);

  return null;
}
