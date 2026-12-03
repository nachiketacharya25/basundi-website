"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Phone } from "lucide-react";
import { TLink } from "@/components/site/PageTransition";
import { branchById, branches, type Branch } from "@/content/site";
import vasna from "@/content/today/vasna.json";
import karelibaug from "@/content/today/karelibaug.json";
import { formatMenuDate, menuStatus, type MenuStatus, type TodayMenu as Menu } from "@/lib/today";

const menus: Record<Branch["id"], Menu> = { vasna, karelibaug };
const KEY = "basundi:branch";

/** Today's thali, per branch. Content lives in content/today/*.json — no component changes needed to update it. */
export default function TodayMenu({ headingLevel = 2, showFullMenuLink = true }: { headingLevel?: 2 | 3; showFullMenuLink?: boolean }) {
  const [branchId, setBranchId] = useState<Branch["id"]>("vasna");
  const [status, setStatus] = useState<MenuStatus | null>(null);
  const branch = branchById(branchId);
  const menu = menus[branch.id];
  const H = headingLevel === 2 ? "h2" : "h3";

  // Branch from ?branch=, else last choice
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("branch");
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(KEY);
    } catch {}
    const id = [q, saved].find((v) => branches.some((b) => b.id === v));
    // eslint-disable-next-line react-hooks/set-state-in-effect -- browser-only state (URL/localStorage) must be read after hydration
    if (id) setBranchId(id as Branch["id"]);
  }, []);

  // Freshness is evaluated on the client, in IST, so a cached page never claims a stale menu is today's.
  // eslint-disable-next-line react-hooks/set-state-in-effect -- "today" depends on the viewer's clock, not the build's
  useEffect(() => setStatus(menuStatus(menu.date)), [menu.date]);

  const choose = (id: Branch["id"]) => {
    setBranchId(id);
    try {
      localStorage.setItem(KEY, id);
    } catch {}
  };

  const dateLabel = formatMenuDate(menu.date);

  return (
    <div className="frame bg-[#f8eedb] p-6 pt-8 sm:p-10 lg:p-14">
      <div className="flex flex-col gap-8 border-b border-brass/60 pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <H id="today-title" className="display text-[clamp(2.4rem,5vw,4.6rem)] text-geru-deep">
            Today&apos;s menu
          </H>
          {/* Two fixed single-line rows: the freshness check (client-side, IST) changes the words, never the height */}
          <p className="mt-3 text-sm whitespace-nowrap text-muted">
            {dateLabel ? `Menu for ${dateLabel}` : "Today’s dishes"} · {branch.name}
          </p>
          <p className="text-sm whitespace-nowrap text-muted">
            {status && status.kind !== "today" ? (
              <>
                {status.kind === "stale" ? "Not updated today — " : ""}
                <a className="link font-semibold text-geru" href={`tel:${branch.phone}`}>
                  call to confirm
                </a>
              </>
            ) : (
              "Items subject to availability."
            )}
          </p>
        </div>
        <div role="group" aria-label="Choose branch" className="inline-flex self-start border-b border-brass/60 md:self-auto">
          {branches.map((b) => (
            <button
              key={b.id}
              type="button"
              aria-pressed={b.id === branch.id}
              onClick={() => choose(b.id)}
              className={`flex min-h-11 items-center gap-2 px-5 text-sm font-semibold transition-colors ${b.id === branch.id ? "lit-tab" : "text-muted hover:text-geru-deep"}`}
            >
              <span className={`h-1.5 w-1.5 rotate-45 ${b.id === branch.id ? "bg-geru" : "bg-brass/60"}`} aria-hidden />
              {b.name}
            </button>
          ))}
        </div>
      </div>

      <div key={branch.id} className="grid gap-x-14 gap-y-12 pt-10 sm:grid-cols-2 lg:grid-cols-3 motion-safe:animate-[fade_.35s_ease-out]">
        {menu.groups.map((g) => (
          <section key={g.title} aria-label={g.title}>
            <p className="flex items-baseline justify-between border-b border-brass/60 pb-1.5">
              <span className="font-serif text-2xl font-medium text-geru-deep">{g.title}</span>
              <span className="gu text-base text-muted" lang="gu">{g.titleGu}</span>
            </p>
            <ul className="mt-3 space-y-1.5">
              {g.items.map((it) => (
                <li key={it.label} className="flex flex-wrap items-baseline gap-x-2 text-[0.95rem]">
                  <span className={`whitespace-nowrap ${it.dish ? "text-muted" : "text-ink"}`}>
                    {it.label}
                    {it.note ? <span className="text-muted"> ({it.note})</span> : null}
                  </span>
                  {it.dish ? (
                    <>
                      <span className="leader hidden sm:block" aria-hidden />
                      <span className="w-full font-serif text-[1.15rem] leading-snug font-medium text-geru-deep sm:w-auto sm:text-right">{it.dish}</span>
                    </>
                  ) : null}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div className="mt-12 flex flex-col gap-4 text-sm sm:flex-row sm:items-center sm:gap-10">
        {showFullMenuLink ? (
          <TLink href={`/menu?branch=${branch.id}`} className="plate bg-geru text-lime hover:bg-geru-deep">
            Full menu &amp; prices <ArrowRight size={16} aria-hidden />
          </TLink>
        ) : null}
        <a href={`tel:${branch.phone}`} className="inline-flex items-center gap-2 font-semibold text-geru-deep hover:text-geru">
          <Phone size={15} aria-hidden /> {branch.phoneDisplay}
        </a>
      </div>
    </div>
  );
}
