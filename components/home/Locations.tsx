import Image from "next/image";
import { Navigation, Phone, ScrollText, ShoppingBag } from "lucide-react";
import { Door } from "@/components/motion/Reveal";
import { TLink } from "@/components/site/PageTransition";
import { Doorway, Rings } from "@/components/site/Folk";
import { branches, fmtTime, type Branch } from "@/content/site";
import { photos } from "@/content/photos";

function Branch({ b }: { b: Branch }) {
  const act = "plate justify-between text-geru-deep hover:bg-lime-2";
  return (
    <article className="flex flex-col" aria-labelledby={`loc-${b.id}`}>
      <Door className="mx-auto w-[min(100%,24rem)]">
        <Doorway id={b.id}>
          <div className="absolute inset-0 bg-geru-deep" />
        {b.photo ? (
          <Image src={b.photo} alt={photos.exterior.alt} fill sizes="(min-width: 768px) 384px, 92vw" className="object-cover" />
        ) : (
          // No verified photograph of this branch yet: its name, painted on the wall
          <div className="absolute inset-0 grid place-items-center">
            <Rings className="absolute w-[85%] text-lime/20" />
            <p className="gu relative text-[clamp(2.4rem,6vw,4rem)] text-lime" lang="gu" aria-hidden>
              {b.nameGu}
            </p>
          </div>
        )}
        </Doorway>
      </Door>
      <div className="frame -mt-px flex flex-1 flex-col bg-[#f8eedb] p-6 text-ink sm:p-8">
        <h3 id={`loc-${b.id}`} className="display text-[clamp(2rem,3.6vw,3rem)] text-geru-deep">
          {b.name}
        </h3>
        <address className="mt-4 not-italic">
          {b.address.map((l) => (
            <span key={l} className="block">
              {l}
            </span>
          ))}
        </address>
        <dl className="mt-5 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 text-sm">
          {b.hours.map((h) => (
            <div key={h.label} className="contents">
              <dt className="text-muted">{h.label}</dt>
              <dd>
                {fmtTime(h.opens)} – {fmtTime(h.closes)}
              </dd>
            </div>
          ))}
          <dt className="text-muted">Phone</dt>
          <dd>
            <a href={`tel:${b.phone}`} className="link">
              {b.phoneDisplay}
            </a>
          </dd>
        </dl>
        <div className="mt-auto grid grid-cols-2 gap-2 pt-8">
          <a href={`tel:${b.phone}`} className={act}>
            Call <Phone size={16} aria-hidden />
          </a>
          <a href={b.maps} target="_blank" rel="noopener noreferrer" className={act}>
            Directions <Navigation size={16} aria-hidden />
          </a>
          <a href={b.zomato} target="_blank" rel="noopener noreferrer" className={act}>
            Zomato <ShoppingBag size={16} aria-hidden />
          </a>
          <TLink href={`/menu?branch=${b.id}`} className={act}>
            Menu <ScrollText size={16} aria-hidden />
          </TLink>
        </div>
      </div>
    </article>
  );
}

/** Two doors on the geru wall, one per branch. */
export default function Locations() {
  return (
    <section id="locations" className="wall relative overflow-hidden" aria-labelledby="locations-title">
      <div className="frieze text-lime/60" aria-hidden />
      <div className="wrap py-[var(--room)]">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <h2 id="locations-title" className="display text-[clamp(2.4rem,5vw,4.6rem)]">
            Two branches.
            <span className="block text-lantern">Two menus every day.</span>
          </h2>
          <p className="max-w-sm text-lime/90">Each kitchen cooks its own menu. Check today&apos;s dishes for your branch before you come.</p>
        </div>
        <div className="mt-14 grid gap-10 md:grid-cols-2 md:gap-8">
          {branches.map((b) => (
            <Branch key={b.id} b={b} />
          ))}
        </div>
      </div>
      <div className="dado" aria-hidden />
    </section>
  );
}
