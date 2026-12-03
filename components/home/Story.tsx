import Image from "next/image";
import { Door, Rise } from "@/components/motion/Reveal";

/** The chowk: a limewashed room, the story told in a few lines, the food framed in a window. */
export default function Story() {
  return (
    <section id="story" className="lime relative overflow-hidden" aria-labelledby="story-title">
      <div className="wrap grid gap-16 py-[var(--room)] lg:grid-cols-12 lg:gap-10">
        <div className="lg:order-2 lg:col-span-6 lg:col-start-7">
          <h2 id="story-title" className="display max-w-[15ch] text-[clamp(2.4rem,5vw,4.6rem)] text-geru-deep">
            A thali is more than a meal. It is an expression of Gujarat.
          </h2>
          <Rise className="mt-10 max-w-xl space-y-5 text-[1.075rem] text-ink/90">
            <p>
              Dal and kadhi. Rotli straight off the tawa. Two farsans, four sabjis, something sweet, something sharp. All of it on
              one plate, and refilled until you say stop.
            </p>
            <p>
              We&apos;re named after <span className="font-serif text-xl text-geru-deep">basundi</span>, milk simmered slowly until it
              turns thick and sweet. It&apos;s one of Gujarat&apos;s best-loved desserts.
            </p>
          </Rise>
          <p className="mt-10 flex items-center gap-4 border-t border-geru/25 pt-5 text-sm font-medium text-geru-deep">
            <span className="h-1.5 w-1.5 rotate-45 bg-geru" aria-hidden />
            Pure vegetarian. Jain and Swaminarayan food available at both branches.
          </p>
        </div>

        <div className="relative mx-auto w-[min(88vw,520px)] lg:order-1 lg:col-span-5 lg:w-full">
          <div className="relative">
            <Door className="frame relative aspect-square overflow-hidden">
              <Image
                src="/images/tray-overhead.jpg"
                alt="Pack meal tray with rice, dal, two sabjis, farsan, chutney and rotli, with papad and buttermilk beside it"
                fill
                sizes="(min-width: 1024px) 36vw, 84vw"
                className="object-cover"
              />
            </Door>
          </div>
          <p className="mt-4 text-sm text-muted">The pack meal, ₹230 — the same food, packed to take home.</p>
        </div>
      </div>
    </section>
  );
}
