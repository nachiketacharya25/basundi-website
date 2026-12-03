import { Rise } from "@/components/motion/Reveal";

/** Jain + Swaminarayan: said plainly, in Gujarati first, at full width — not a footnote. */
export default function Dietary() {
  return (
    <section className="leaf relative overflow-hidden" aria-labelledby="dietary-title">
      <div className="frieze text-lime/35" aria-hidden />
      <Rise className="wrap grid gap-8 py-[calc(var(--room)*0.7)] md:grid-cols-12 md:items-end">
        <p className="gu text-[clamp(2rem,4.6vw,3.9rem)] leading-[1.3] md:col-span-7" lang="gu">
          જૈન અને સ્વામિનારાયણ ભોજન ઉપલબ્ધ છે
        </p>
        <div className="md:col-span-4 md:col-start-9">
          <h2 id="dietary-title" className="font-serif text-[1.75rem] leading-tight font-medium text-brass-hi">
            Jain and Swaminarayan food, at both branches.
          </h2>
          <p className="mt-3 text-lime/90">Mention it when you sit down or when you order a parcel. Everything at Basundi is pure vegetarian.</p>
        </div>
      </Rise>
      <div className="frieze text-lime/35" aria-hidden />
    </section>
  );
}
