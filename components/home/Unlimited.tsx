import { menu } from "@/content/menu";
import { branches, fmtTime } from "@/content/site";
import type { DishId } from "@/content/thali";
import { DishArt, foodStyle } from "./dish-art";

const included = menu[0].entries[0].contents ?? [];

// One table's refills, in the order they tend to arrive
const servings: [DishId, string][] = [
  ["rotli", "Rotli"],
  ["dal", "Dal"],
  ["rotli", "Another rotli"],
  ["green", "More sabji"],
  ["kadhi", "Kadhi"],
  ["rotli", "One more rotli"],
  ["rice", "Rice"],
  ["sweet", "And something sweet"],
];

/** Generosity, shown: servings land one after another, then stay. */
export default function Unlimited() {
  const [lunch, dinner] = branches[0].hours;

  return (
    <section className="wall relative overflow-hidden" aria-labelledby="unlimited-title">
      <div className="wrap py-[var(--room)]">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <h2 id="unlimited-title" className="display text-[clamp(2.6rem,6vw,5.6rem)] lg:col-span-7">
            Still hungry?
            <span className="block text-lantern">We&apos;ll bring more.</span>
          </h2>
          <p className="max-w-md text-lg text-lime/90 lg:col-span-5">
            The thali keeps coming. Finish a rotli and another lands on your plate. Same with the dal, the sabji, the farsan. One
            price, for as long as you&apos;re eating.
          </p>
        </div>

        {/* The table, refilled */}
        <ol data-reveal="serve" className="mt-16 grid grid-cols-4 gap-x-3 gap-y-8 border-y border-lime/20 py-10 sm:gap-x-6 lg:grid-cols-8" aria-label="Servings arriving at one table">
          {servings.map(([id, label], i) => (
            <li key={i} className="serving flex flex-col items-center gap-3 text-center" style={{ "--i": i } as React.CSSProperties}>
              <svg viewBox="-60 -60 120 120" className="served w-full max-w-[7rem] text-lime" fill="none" stroke="currentColor" style={foodStyle(id)} aria-hidden>
                <DishArt id={id} r={id === "rotli" || id === "rice" ? 50 : 54} />
              </svg>
              <span className="text-[0.8rem] leading-tight text-lime/90 sm:text-sm">{label}</span>
            </li>
          ))}
        </ol>

        <div className="mt-16 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
          <dl className="flex flex-wrap gap-4">
            {[
              ["₹370", "Adults"],
              ["₹230", "Kids, 4 to 10"],
            ].map(([price, who]) => (
              <div key={who} className="min-w-[11rem] flex-1 border border-brass px-6 py-5 outline outline-1 -outline-offset-[7px] outline-brass/50">
                <dt className="text-xs font-semibold tracking-[0.14em] uppercase">{who}</dt>
                <dd className="display mt-1 text-5xl text-lantern">{price}</dd>
              </div>
            ))}
          </dl>
            <p className="mt-4 text-sm text-lime/90">
              GST included · {lunch.label} {fmtTime(lunch.opens)}–{fmtTime(lunch.closes)} · {dinner.label} {fmtTime(dinner.opens)}–
              {fmtTime(dinner.closes)}
            </p>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <h3 className="font-serif text-2xl font-medium">In every thali</h3>
            <ul className="mt-4 columns-2 gap-8 text-[0.95rem] sm:columns-3">
              {included.map((item) => (
                <li key={item} className="flex break-inside-avoid items-baseline gap-2.5 py-1">
                  <span className="h-1 w-1 shrink-0 translate-y-[-0.2em] rotate-45 bg-brass-hi" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-lime/85">Items subject to availability.</p>
          </div>
        </div>
      </div>
      <div className="dado" aria-hidden />
    </section>
  );
}
