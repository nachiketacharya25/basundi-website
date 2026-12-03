"use client";

import { useEffect, useState } from "react";
import { branches, fmtTime } from "@/content/site";
import { istMinutes, serviceAt } from "@/lib/today";

const hours = branches[0].hours; // both branches keep the same hours (content/site.ts)

/** What's happening right now in Vadodara, from the real opening hours. */
export default function ServiceNow({ className = "" }: { className?: string }) {
  const [now, setNow] = useState<ReturnType<typeof serviceAt> | null>(null);

  useEffect(() => {
    const tick = () => setNow(serviceAt(istMinutes(), hours));
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, []);

  // Server render shows the plain hours; the client swaps in the live line at the same height.
  return (
    <p className={`flex items-center gap-2.5 whitespace-nowrap ${className}`}>
      <span className={`h-2 w-2 shrink-0 rotate-45 ${now?.live ? "bg-lantern shadow-[0_2px_10px_2px_rgb(242_182_90/0.6)]" : "bg-brass"}`} aria-hidden />
      {now ? now.text : hours.map((h) => `${h.label} ${fmtTime(h.opens)}–${fmtTime(h.closes)}`).join(" · ")}
    </p>
  );
}
