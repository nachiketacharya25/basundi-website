import type { Metadata } from "next";
import { Download, ShoppingBag } from "lucide-react";
import MenuExplorer from "@/components/menu/MenuExplorer";
import TodayMenu from "@/components/home/TodayMenu";
import { Rings } from "@/components/site/Folk";
import { policies } from "@/content/menu";
import { branches } from "@/content/site";

export const metadata: Metadata = {
  title: "Menu & prices",
  description:
    "Basundi's menu: unlimited Gujarati thali at ₹370, takeaway family meals, party parcels for 15 or 25, and extras. Today's dishes for Vasna-Bhayli and Karelibaug.",
  alternates: { canonical: "/menu" },
};

export default function MenuPage() {
  return (
    <>
      <header className="wall relative overflow-hidden">
        <div className="frieze mt-[4.25rem] text-lime/70" aria-hidden />
        <Rings className="pointer-events-none absolute top-6 -right-40 w-[38rem] max-w-none text-lime/[0.14] md:-right-24" />
        <div className="wrap relative pt-16 pb-20 md:pt-24">
        <h1 className="display max-w-[14ch] text-[clamp(3rem,7.4vw,6rem)]">
          One thali. <span className="text-lantern">Many ways home.</span>
        </h1>
        <p className="mt-8 max-w-lg text-lg text-lime/90">
          Sit down for the unlimited thali, or take it with you: a pack meal, a family meal, or a parcel for the whole gathering. All prices
          include GST.
        </p>
        </div>
        <div className="dado" aria-hidden />
      </header>

      <section className="lime wrap py-[calc(var(--room)*0.6)]" aria-labelledby="today-title">
        <TodayMenu headingLevel={2} showFullMenuLink={false} />
      </section>

      <section className="lime wrap" aria-label="Full menu">
        <MenuExplorer />
      </section>

      <section className="leaf py-16" aria-labelledby="jain-title">
        <div className="wrap grid gap-6 md:grid-cols-12">
          <h2 id="jain-title" className="display text-3xl text-brass-hi md:col-span-5">
            Jain and Swaminarayan
          </h2>
          <div className="md:col-span-6 md:col-start-7">
            <p className="gu text-3xl leading-[1.35]" lang="gu">
              જૈન અને સ્વામિનારાયણ ભોજન ઉપલબ્ધ છે
            </p>
            <p className="mt-3 text-lime/90">
              Both are available, for dine-in and for parcels. Mention it when you sit down or when you order.
            </p>
          </div>
        </div>
      </section>

      <section className="lime wrap grid gap-12 py-[var(--room)] md:grid-cols-12" aria-labelledby="policy-title">
        <div className="md:col-span-4">
          <h2 id="policy-title" className="display text-[clamp(2rem,3.6vw,3.2rem)] text-geru-deep">
            Good to know
          </h2>
          <div className="mt-8 flex flex-col items-start gap-4 text-sm">
            <a href="/basundi-takeaway-menu.pdf" className="inline-flex min-h-8 items-center gap-2 font-semibold text-geru-deep" download>
              <Download size={16} aria-hidden /> <span className="link">Takeaway menu (PDF)</span>
            </a>
            {branches.map((b) => (
              <a key={b.id} href={b.zomato} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-8 items-center gap-2 font-semibold text-geru-deep">
                <ShoppingBag size={16} aria-hidden /> <span className="link">Order from {b.name} on Zomato</span>
              </a>
            ))}
          </div>
        </div>
        <ol className="space-y-6 md:col-span-7 md:col-start-6">
          {policies.map((p, i) => (
            <li key={i} className="grid grid-cols-[1.5rem_1fr] gap-x-3 border-b border-brass/50 pb-6">
              <span className="mt-2.5 h-1.5 w-1.5 rotate-45 bg-geru" aria-hidden />
              <div>
                <p className="text-ink">{p.en}</p>
                <p className="gu mt-1 text-sm text-muted" lang="gu">
                  {p.gu}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
