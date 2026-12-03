"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Subtle pull toward the cursor (a CSS transition does the easing). Fine pointers only; inert under reduced motion. */
export default function Magnetic({ children, strength = 0.28 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const el = ref.current!;
    let rect: DOMRect | null = null; // measured on enter, so the pull doesn't feed back into itself
    const enter = () => (rect = el.getBoundingClientRect());
    const move = (e: PointerEvent) => {
      rect ??= el.getBoundingClientRect();
      const x = (e.clientX - (rect.left + rect.width / 2)) * strength;
      const y = (e.clientY - (rect.top + rect.height / 2)) * strength;
      el.style.translate = `${x}px ${y}px`;
    };
    const leave = () => {
      rect = null;
      el.style.translate = "";
    };
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [strength]);
  return (
    <span ref={ref} className="inline-block transition-[translate] duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)]">
      {children}
    </span>
  );
}
