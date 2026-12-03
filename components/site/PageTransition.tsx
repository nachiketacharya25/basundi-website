"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, type ComponentProps } from "react";
import { getLenis, scrollToId } from "@/components/motion/SmoothScroll";
import { site } from "@/content/site";

let overlay: HTMLDivElement | null = null;
let pending = false;

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const EASE = "cubic-bezier(0.65, 0, 0.35, 1)";

/** Native Web Animations — the panel wipes up, the route changes behind it. */
function cover(go: () => void) {
  if (!overlay || reduced()) return go();
  pending = true;
  overlay.style.contentVisibility = "visible"; // the wordmark renders only once a transition actually runs
  overlay.getAnimations().forEach((a) => a.cancel());
  overlay
    .animate([{ clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)" }], { duration: 500, easing: EASE, fill: "forwards" })
    .finished.then(go, go);
}

/** Dark wood falls like a door closing, then opens on the next page. Lives once in the root layout. */
export default function PageTransition() {
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const first = useRef(true);
  useEffect(() => {
    overlay = ref.current;
    return () => {
      overlay = null;
    };
  }, []);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const hash = window.location.hash;
    if (!hash) getLenis()?.scrollTo(0, { immediate: true, force: true });
    // jump behind the panel once the new page has laid out
    if (hash) requestAnimationFrame(() => requestAnimationFrame(() => scrollToId(hash, true)));
    if (!pending || !overlay) return;
    pending = false;
    overlay.getAnimations().forEach((a) => a.cancel());
    overlay.animate([{ clipPath: "inset(0% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 100% 0%)" }], {
      duration: 600,
      delay: 100,
      easing: EASE,
      fill: "both", // hold the covered state through the delay — no flash
    });
  }, [pathname]);
  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[90] grid place-items-center wood text-brass-hi"
      style={{ clipPath: "inset(100% 0% 0% 0%)", contentVisibility: "hidden" }}
    >
      <span className="gu text-6xl sm:text-8xl" lang="gu">{site.nameGu}</span>
    </div>
  );
}

/** Next <Link> that plays the page transition, and smooth-scrolls same-page anchors. */
export function TLink({ href, onClick, ...rest }: ComponentProps<typeof Link> & { href: string }) {
  const router = useRouter();
  const pathname = usePathname();
  return (
    <Link
      href={href}
      {...rest}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        const url = new URL(href, window.location.href);
        if (url.origin !== window.location.origin) return;
        if (url.pathname === pathname) {
          if (url.hash && scrollToId(url.hash)) {
            e.preventDefault();
            history.replaceState(null, "", url.pathname + url.search + url.hash);
          }
          return;
        }
        e.preventDefault();
        cover(() => router.push(href, { scroll: !url.hash }));
      }}
    />
  );
}
