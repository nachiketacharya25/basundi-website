"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Phone } from "lucide-react";
import { TLink } from "./PageTransition";
import { getLenis } from "@/components/motion/SmoothScroll";
import { branches, site } from "@/content/site";

const links = [
  { href: "/menu", label: "Menu" },
  { href: "/#story", label: "Our Story" },
  { href: "/#thali", label: "Thali" },
  { href: "/#locations", label: "Locations" },
  { href: "/#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [used, setUsed] = useState(false); // the sheet isn't laid out until first opened (keeps its fonts off first paint)
  const sheet = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  // Mobile sheet: lock scroll, trap focus, close on Escape
  useEffect(() => {
    const lenis = getLenis();
    if (!open) {
      lenis?.start();
      document.body.style.overflow = "";
      return;
    }
    lenis?.stop();
    document.body.style.overflow = "hidden";
    const el = sheet.current!;
    const focusables = () => Array.from(el.querySelectorAll<HTMLElement>("a,button"));
    focusables()[0]?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
      if (e.key !== "Tab") return;
      const f = [toggle.current!, ...focusables()];
      const i = f.indexOf(document.activeElement as HTMLElement);
      const next = e.shiftKey ? (i <= 0 ? f.length - 1 : i - 1) : i === f.length - 1 ? 0 : i + 1;
      e.preventDefault();
      f[next].focus();
    };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`wrap flex items-center justify-between transition-[background-color,padding,border-color] duration-500 ${
          open ? "py-3" : `wood border-b border-brass/40 ${scrolled ? "py-1.5" : "py-2.5"}`
        }`}
      >
        <TLink href="/" className="relative z-[60] flex items-center gap-3" onClick={() => setOpen(false)}>
          {/* Phones show only the logo, so the link's name comes from this; wider screens use the visible text */}
          <span className="sr-only sm:hidden">{site.name} home</span>
          <Image
            src="/images/logo-nav.avif"
            alt=""
            width={160}
            height={116}
            loading="eager"
            unoptimized
            className={`h-auto transition-[width] duration-500 ${scrolled ? "w-[52px]" : "w-[68px]"}`}
          />
          <span className="hidden font-serif text-xl leading-none font-medium text-lime sm:block">
            Basundi
            <span className="mt-1 block font-sans text-[0.68rem] font-semibold tracking-[0.14em] text-brass-hi uppercase">Gujarati Thali</span>
          </span>
        </TLink>

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <TLink key={l.href} href={l.href} className="text-sm font-medium text-lime/90 transition-colors hover:text-lantern">
              {l.label}
            </TLink>
          ))}
          <TLink
            href="/#contact"
            className="plate min-h-0 px-5 py-2 text-sm text-lime hover:text-lantern"
          >
            Visit · Order
          </TLink>
        </nav>

        <button
          ref={toggle}
          type="button"
          className={`relative z-[60] flex h-11 items-center gap-3 lg:hidden text-lime`}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => {
            setUsed(true);
            setOpen((o) => !o);
          }}
        >
          <span className="text-xs font-semibold tracking-[0.16em] uppercase">{open ? "Close" : "Menu"}</span>
          <span className="relative block h-3 w-7" aria-hidden>
            <span className={`absolute left-0 h-0.5 w-full bg-current transition-transform duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 h-0.5 w-full bg-current transition-transform duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
          </span>
        </button>
      </div>

      {/* Mobile sheet opens as a widening circle — the thali, from the corner */}
      <div
        id="mobile-menu"
        ref={sheet}
        className="fixed inset-0 z-[55] wood lantern-light flex flex-col px-[var(--gutter)] pt-28 pb-10 transition-[clip-path] duration-700 ease-[cubic-bezier(0.7,0,0.2,1)] lg:hidden"
        style={{
          clipPath: open ? "circle(150% at 92% 4%)" : "circle(0% at 92% 4%)",
          visibility: open ? "visible" : "hidden",
          contentVisibility: used ? "visible" : "hidden",
          // visible instantly on open (so focus can move in); hidden only after the circle closes
          transitionProperty: open ? "clip-path" : "clip-path, visibility",
        }}
        aria-hidden={!open}
      >
        <nav aria-label="Mobile" className="flex flex-col">
          {links.map((l) => (
            <TLink
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="display flex items-baseline gap-4 border-b border-brass/30 py-3 text-[2.4rem] leading-tight"
              tabIndex={open ? 0 : -1}
            >
              {l.label}
            </TLink>
          ))}
        </nav>
        <div className="mt-auto grid gap-4 pt-8 text-sm">
          {branches.map((b) => (
            <a key={b.id} href={`tel:${b.phone}`} className="plate justify-between text-lime" tabIndex={open ? 0 : -1}>
              <span>Call {b.name}</span>
              <span className="flex items-center gap-2 font-normal text-lime/85">
                <Phone size={14} aria-hidden /> {b.phoneDisplay}
              </span>
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
