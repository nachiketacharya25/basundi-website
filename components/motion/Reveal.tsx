// Reveal primitives. Server-rendered markup; the motion is CSS (app/globals.css), armed by <RevealObserver/>.
// No animation library ships to the browser for any of this.
import type { CSSProperties, ReactNode } from "react";

type Tag = "p" | "h1" | "h2" | "h3" | "span" | "div" | "section";

const vars = (v: Record<string, string | number>) => v as CSSProperties;

/**
 * Word-by-word masked reveal. Lines are split on "\n" in `text`.
 * `onLoad` plays immediately in pure CSS (above the fold); otherwise it plays once on scroll.
 */
export function RevealText({
  text,
  id,
  as = "p",
  className,
  onLoad = false,
  delay = 0,
}: {
  text: string;
  id?: string;
  as?: Tag;
  className?: string;
  onLoad?: boolean;
  delay?: number;
}) {
  const El = as as "div";
  const lines = text.split("\n").map((l) => l.split(" "));
  const starts = lines.map((_, i) => lines.slice(0, i).reduce((n, l) => n + l.length, 0));
  return (
    <El id={id} className={className} data-reveal={onLoad ? "load" : "words"} style={vars({ "--d": `${delay}s` })}>
      <span className="sr-only">{text.replace(/\n/g, " ")}</span>
      {lines.map((words, i) => (
        <span key={i} className="block" aria-hidden>
          {words.map((word, j) => (
            <span key={j} className="inline-block overflow-hidden pb-[0.08em] -mb-[0.08em] align-bottom">
              <span className="w inline-block" style={vars({ "--i": starts[i] + j })}>
                {word}
              </span>
              {j < words.length - 1 ? " " : null}
            </span>
          ))}
        </span>
      ))}
    </El>
  );
}

/** A photograph that opens like a door, from the centre outwards, once it scrolls in. */
export function Door({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={className} data-reveal="door">
      {children}
    </div>
  );
}

/** Fades & lifts a block once when it scrolls in. Use sparingly. */
export function Rise({ children, className, as = "div" }: { children: ReactNode; className?: string; as?: Tag }) {
  const El = as as "div";
  return (
    <El className={className} data-reveal="fade">
      {children}
    </El>
  );
}
