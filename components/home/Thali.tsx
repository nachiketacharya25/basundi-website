"use client";

import { useState } from "react";
import { dishes, type DishId } from "@/content/thali";
import { DishArt, foodStyle } from "./dish-art";

// Where each dish sits on the plate (viewBox 1000×1000, centre 500,500): seven katoris and the glass
// on the outer ring, the rest in the middle — the way a Gujarati thali is laid.
const ring = (i: number) => {
  const a = ((-90 + i * 45) * Math.PI) / 180;
  return [Math.round(500 + Math.cos(a) * 322), Math.round(500 + Math.sin(a) * 322)] as const;
};
const place: Record<DishId, { x: number; y: number; r: number }> = {
  sweet: { ...xy(ring(0)), r: 82 },
  dal: { ...xy(ring(1)), r: 82 },
  kadhi: { ...xy(ring(2)), r: 82 },
  green: { ...xy(ring(3)), r: 82 },
  kathod: { ...xy(ring(4)), r: 82 },
  potato: { ...xy(ring(5)), r: 82 },
  punjabi: { ...xy(ring(6)), r: 82 },
  chaas: { ...xy(ring(7)), r: 82 },
  papad: { x: 500, y: 335, r: 70 },
  rotli: { x: 372, y: 478, r: 88 },
  rice: { x: 628, y: 478, r: 84 },
  farsan: { x: 500, y: 628, r: 70 },
  salad: { x: 388, y: 640, r: 44 },
  pickle: { x: 614, y: 642, r: 34 },
};
function xy([x, y]: readonly [number, number]) {
  return { x, y };
}

export default function Thali() {
  const [selected, setSelected] = useState<DishId>("dal");
  const dish = dishes.find((d) => d.id === selected)!;

  return (
    <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
      {/* The plate: pointer exploration. The dish list below is the accessible control for the same choice. */}
      <div className="relative -mx-[var(--gutter)] sm:mx-0 lg:col-span-7">
        <svg viewBox="0 0 1000 1000" className="w-full text-lime" aria-hidden>
          <defs>
            <radialGradient id="pool">
              <stop offset="0" stopColor="#f2b65a" stopOpacity="0.5" />
              <stop offset="1" stopColor="#f2b65a" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="plate" cx="45%" cy="38%" r="70%">
              <stop offset="0" stopColor="#4a3524" />
              <stop offset="0.75" stopColor="#2f1f14" />
              <stop offset="1" stopColor="#24170f" />
            </radialGradient>
          </defs>
          <circle cx="500" cy="500" r="488" fill="url(#plate)" />
          <g fill="none" stroke="currentColor" className="text-brass-hi">
            <circle cx="500" cy="500" r="486" strokeWidth="3" />
            <circle cx="500" cy="500" r="472" strokeWidth="1" />
            <circle cx="500" cy="500" r="462" strokeWidth="2.4" strokeDasharray="0 9" strokeLinecap="round" />
            <circle cx="500" cy="500" r="226" strokeWidth="1" strokeDasharray="2 7" opacity="0.6" />
          </g>
          {dishes.map((d) => {
            const p = place[d.id];
            const lit = d.id === selected;
            return (
              <g
                key={d.id}
                className="dish cursor-pointer transition-[opacity,filter] duration-500"
                data-lit={lit ? "" : undefined}
                style={{
                  ...foodStyle(d.id),
                  opacity: lit ? 1 : 0.32,
                }}
                transform={`translate(${p.x} ${p.y})`}
                fill="none"
                stroke="currentColor"
                onPointerEnter={(e) => e.pointerType === "mouse" && setSelected(d.id)}
                onClick={() => setSelected(d.id)}
              >
                <circle r={p.r * 1.9} fill={lit ? "url(#pool)" : "transparent"} stroke="none" />
                <DishArt id={d.id} r={p.r} k={1.7} />
              </g>
            );
          })}
        </svg>
      </div>

      <div className="lg:col-span-5">
        <div aria-live="polite" className="min-h-[13.5rem] sm:min-h-[12rem]">
          <p className="gu lit text-[clamp(2.6rem,5vw,3.6rem)] leading-[1.25]" lang="gu">
            {dish.nameGu}
          </p>
          <h3 className="mt-1 font-serif text-2xl font-medium">
            {dish.name}
            <span className="ml-3 align-middle text-xs font-sans font-semibold tracking-[0.14em] text-brass-hi uppercase">{dish.category}</span>
          </h3>
          <p className="mt-3 max-w-md text-lime/90">{dish.description}</p>
        </div>

        <ul
          className="-mx-[var(--gutter)] mt-8 flex gap-x-6 overflow-x-auto border-y border-brass/40 px-[var(--gutter)] py-3 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-y-1 sm:overflow-visible sm:px-0"
          aria-label="Dishes on the thali"
        >
          {dishes.map((d) => {
            const on = d.id === selected;
            return (
              <li key={d.id} className="shrink-0">
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => setSelected(d.id)}
                  className={`flex min-h-11 items-center gap-2.5 py-1 text-left text-[0.95rem] whitespace-nowrap transition-colors ${on ? "lit" : "text-lime/80 hover:text-lime"}`}
                >
                  <span className={`h-1.5 w-1.5 rotate-45 ${on ? "bg-lantern" : "bg-brass/70"}`} aria-hidden />
                  {d.name}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
