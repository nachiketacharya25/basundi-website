"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Arms the scroll reveals on each page: anything already on screen stays visible,
 * everything below is hidden and revealed once as it scrolls in (CSS does the motion).
 */
export default function RevealObserver() {
  const pathname = usePathname();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    // A closed door has no visible box to observe (clip-path counts), so doors are watched through their parent.
    const watched = new Map<Element, Element[]>();
    for (const el of document.querySelectorAll('[data-reveal]:not([data-reveal="load"]):not(.in)')) {
      const target = el.matches('[data-reveal="door"]') ? el.parentElement! : el;
      watched.set(target, [...(watched.get(target) ?? []), el]);
    }
    let first = true;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          // first report: anything even partly on screen stays as it is; afterwards reveal at 12% in view
          if (first ? !e.isIntersecting : e.intersectionRatio < 0.12) continue;
          watched.get(e.target)?.forEach((el) => el.classList.add("in"));
          io.unobserve(e.target);
        }
        if (first) root.classList.add("reveal-armed");
        first = false;
      },
      { threshold: [0, 0.12] },
    );
    watched.forEach((_, target) => io.observe(target));
    return () => io.disconnect();
  }, [pathname]);
  return null;
}
