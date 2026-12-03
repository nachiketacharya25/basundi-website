"use client";

import { useEffect } from "react";
import type Lenis from "lenis";

let lenis: Lenis | null = null;
export const getLenis = () => lenis;

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Scroll to an element id (with or without #), respecting the fixed nav. */
export function scrollToId(id: string, immediate = false) {
  const el = document.getElementById(id.replace(/^#/, ""));
  if (!el) return false;
  if (lenis) {
    lenis.resize(); // page height may have just changed (route change)
    lenis.scrollTo(el, { offset: -64, duration: 1.1, immediate, force: true });
  } else {
    const top = el.getBoundingClientRect().top + window.scrollY - 64;
    window.scrollTo({ top, behavior: immediate || reduced() ? "auto" : "smooth" });
  }
  return true;
}

/**
 * Smooth wheel scrolling. Lenis only matters for mouse wheels, so it loads on the first wheel event —
 * touch devices never download it, and it stays out of first paint everywhere.
 */
export default function SmoothScroll() {
  useEffect(() => {
    if (reduced()) return;
    let cancelled = false;
    const start = async () => {
      const { default: Lenis } = await import("lenis");
      if (!cancelled) lenis = new Lenis({ duration: 1.05, autoRaf: true });
    };
    window.addEventListener("wheel", start, { once: true, passive: true });
    return () => {
      cancelled = true;
      window.removeEventListener("wheel", start);
      lenis?.destroy();
      lenis = null;
    };
  }, []);
  return null;
}
