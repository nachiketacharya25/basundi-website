"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { menu, type MenuCategoryId } from "@/content/menu";

type Filter = "all" | MenuCategoryId;
const filters: { id: Filter; label: string }[] = [{ id: "all", label: "All" }, ...menu.map((c) => ({ id: c.id, label: c.label }))];
const valid = (v: string | null): v is Filter => filters.some((f) => f.id === v);

/** Full menu with category filters. Filter state is mirrored to ?filter= so it can be linked and survives reloads. */
export default function MenuExplorer() {
  const [filter, setFilter] = useState<Filter>("all");

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("filter");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- browser-only state (URL/localStorage) must be read after hydration
    if (valid(q)) setFilter(q);
  }, []);

  const choose = (f: Filter) => {
    setFilter(f);
    const url = new URL(window.location.href);
    if (f === "all") url.searchParams.delete("filter");
    else url.searchParams.set("filter", f);
    history.replaceState(history.state, "", url);
  };

  const shown = filter === "all" ? menu : menu.filter((c) => c.id === filter);

  return (
    <div>
      <div className="lime sticky top-[64px] z-30 -mx-[var(--gutter)] border-y border-brass/50 px-[var(--gutter)]">
        <div role="group" aria-label="Filter menu" className="flex gap-1 overflow-x-auto py-3 [scrollbar-width:none]">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={filter === f.id}
              onClick={() => choose(f.id)}
              className={`flex min-h-11 shrink-0 items-center gap-2 px-4 text-sm font-semibold whitespace-nowrap transition-colors ${
                filter === f.id ? "lit-tab" : "text-muted hover:text-geru-deep"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div key={filter} className="motion-safe:animate-[fade_.2s_ease-out]">
        {shown.map((cat) => (
          <section key={cat.id} id={cat.id} className="grid gap-10 border-b border-brass/50 py-16 md:grid-cols-12 md:gap-6" aria-labelledby={`cat-${cat.id}`}>
            <header className="md:col-span-4">
              <h2 id={`cat-${cat.id}`} className="display text-[clamp(2.2rem,4vw,3.6rem)] text-geru-deep">
                {cat.label}
              </h2>
              <p className="gu mt-2 text-lg text-muted" lang="gu">{cat.labelGu}</p>
              <p className="mt-4 max-w-xs text-ink/80">{cat.intro}</p>
              {cat.image ? (
                <div className="frame relative mt-8 hidden aspect-[4/5] max-w-[300px] overflow-hidden md:block">
                  <Image src={cat.image.src} alt={cat.image.alt} fill sizes="300px" className="object-cover" />
                </div>
              ) : null}
            </header>

            <div className="md:col-span-7 md:col-start-6">
              {cat.id === "extras" ? (
                <ul className="divide-y divide-brass/40 border-y border-brass/40">
                  {cat.entries.map((e) => (
                    <li key={e.name} className="flex items-baseline gap-3 py-4">
                      <span>
                        {e.name}
                        {e.nameGu ? <span className="gu ml-2 text-sm text-muted">{e.nameGu}</span> : null}
                      </span>
                      <span className="leader" aria-hidden />
                      <span className="font-serif text-xl font-medium whitespace-nowrap text-geru">
                        {e.price}
                        {e.priceNote ? <span className="ml-1 font-sans text-xs text-muted">{e.priceNote}</span> : null}
                      </span>
                    </li>
                  ))}
                  <li className="py-4 text-sm text-muted">Approximate pieces and weights. GST included.</li>
                </ul>
              ) : (
                <div className="space-y-14">
                  {cat.entries.map((e) => (
                    <article key={e.name}>
                      <div className="flex items-baseline gap-3 border-b border-brass/60 pb-3">
                        <h3 className="font-serif text-2xl font-medium text-geru-deep">
                          {e.name}
                          {e.nameGu ? <span className="gu ml-3 text-base text-muted">{e.nameGu}</span> : null}
                        </h3>
                        <span className="leader" aria-hidden />
                        <p className="text-right whitespace-nowrap">
                          <span className="display text-3xl text-geru">{e.price}</span>
                          {e.priceNote ? <span className="block text-xs text-muted">{e.priceNote}</span> : null}
                        </p>
                      </div>
                      {e.contents ? (
                        <ul className="mt-5 columns-1 gap-8 text-[0.95rem] text-ink/85 sm:columns-2">
                          {e.contents.map((c) => (
                            <li key={c} className="break-inside-avoid py-1 pl-4 [text-indent:-1rem] before:mr-2 before:text-brass before:content-['·']">
                              {c}
                            </li>
                          ))}
                        </ul>
                      ) : null}
                      {e.note ? <p className="mt-4 text-sm text-muted">{e.note}</p> : null}
                    </article>
                  ))}
                </div>
              )}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
