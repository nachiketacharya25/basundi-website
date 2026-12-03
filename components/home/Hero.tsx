import Image from "next/image";
import { Navigation, Phone } from "lucide-react";
import { RevealText } from "@/components/motion/Reveal";
import { TLink } from "@/components/site/PageTransition";
import { Doorway, Lantern, Rings } from "@/components/site/Folk";
import ServiceNow from "./ServiceNow";
import { site } from "@/content/site";

/** The otlo: you arrive at a geru wall, and through a carved doorway the thali is waiting. */
export default function Hero() {
  return (
    <section className="wall relative isolate overflow-hidden" aria-labelledby="hero-title">
      <div className="frieze mt-[4.25rem] text-lime/70" aria-hidden />

      <div className="wrap grid items-center gap-y-14 pt-10 pb-16 lg:min-h-[calc(100svh-8rem)] lg:grid-cols-12 lg:gap-x-10 lg:pt-6 lg:pb-20">
        <div className="relative z-10 lg:col-span-7">
          <h1 id="hero-title" className="display text-[clamp(2.9rem,6.6vw,6rem)]">
            <RevealText as="span" className="block" text="A Gujarati thali." onLoad delay={0.05} />
            <RevealText as="span" className="block text-lantern" text={"Served the way\nit should be."} onLoad delay={0.2} />
          </h1>

          <div data-fade style={{ "--fd": "0.6s" } as React.CSSProperties}>
            <p className="gu mt-8 text-[1.35rem] leading-snug" lang="gu">
              {site.taglineGu}
            </p>
            <p className="mt-3 max-w-md text-lime/90">
              Unlimited, lunch and dinner, ₹370. Two branches in Vadodara: Vasna-Bhayli and Karelibaug.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <TLink href="/#today" className="plate plate-lit">
                Today&apos;s menu
              </TLink>
              <button type="button" popoverTarget="choose-call" className="plate text-lime hover:bg-geru-deep">
                <Phone size={17} aria-hidden /> Call
              </button>
              <button type="button" popoverTarget="choose-maps" className="plate text-lime hover:bg-geru-deep">
                <Navigation size={17} aria-hidden /> Directions
              </button>
            </div>
            <ServiceNow className="mt-6 text-sm text-lime/90" />
          </div>
        </div>

        {/* The doorway */}
        <div className="relative mx-auto w-[min(80vw,480px)] lg:col-span-5 lg:w-full lg:max-w-[500px]">
          <Rings className="pointer-events-none absolute top-1/2 left-1/2 -z-10 w-[165%] max-w-none -translate-x-1/2 -translate-y-[46%] text-lime/[0.16]" />
          <Lantern className="absolute -top-[4rem] left-1/2 z-10 w-11 -translate-x-1/2 drop-shadow-[0_6px_18px_rgb(255_190_100/0.9)] lg:-top-[5.25rem] lg:w-14" />
          {/* the lantern lights the wall around the door */}
          <div className="pointer-events-none absolute -top-[7rem] left-1/2 -z-[5] h-[120%] w-[240%] -translate-x-1/2 bg-[radial-gradient(ellipse_closest-side_at_50%_30%,rgb(255_190_100/0.6),rgb(242_182_90/0.22)_45%,transparent)]" aria-hidden />
          <Doorway id="hero" lit>
            <Image
              src="/images/spread-overhead.jpg"
              alt="Overhead view of a Basundi spread: dal, sabjis, kathod, farsan, rotli, puri, rice and buttermilk"
              fill
              preload
              fetchPriority="high"
              sizes="(min-width: 1024px) 500px, 80vw"
              className="object-cover"
            />
          </Doorway>
          {/* the threshold */}
          <div className="-mx-4 h-3.5 bg-wood shadow-[0_10px_18px_-8px_rgb(20_10_4/0.7)]" aria-hidden />
        </div>
      </div>

      <div className="dado" aria-hidden />
    </section>
  );
}
