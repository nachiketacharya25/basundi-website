import Image from "next/image";
import { Door } from "@/components/motion/Reveal";
import { photos, type Photo } from "@/content/photos";

function Room({ p, sizes, frame, className = "" }: { p: Photo; sizes: string; frame: string; className?: string }) {
  if (!p.src) return null; // photo slots waiting for a shoot render nothing
  return (
    <figure className={className}>
      <Door className={`frame relative overflow-hidden ${frame}`}>
        <Image src={p.src} alt={p.alt} fill sizes={sizes} className="object-cover" />
      </Door>
      <figcaption className="mt-4 flex items-center gap-3 text-sm text-lime/85">
        <span className="h-1.5 w-1.5 rotate-45 bg-brass-hi" aria-hidden />
        {p.caption}
      </figcaption>
    </figure>
  );
}

/** Walking the rooms: each photograph is a doorway or a window into Basundi. */
export default function Craft() {
  return (
    <section className="wood lantern-light relative overflow-hidden" aria-labelledby="craft-title">
      <div className="wrap py-[var(--room)]">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 id="craft-title" className="display text-[clamp(2.4rem,5vw,4.6rem)] lg:col-span-6">
            Set, served, refilled.
          </h2>
          <p className="max-w-sm text-lime/85 lg:col-span-4 lg:col-start-9">
            Thalis are already laid when you sit down. Live chaat comes from the counter, and parcels leave in our own
            containers.
          </p>
        </div>

        <div className="mt-16 grid items-start gap-x-8 gap-y-16 md:grid-cols-12">
          <Room p={photos.chaat} sizes="(min-width: 768px) 54vw, 92vw" frame="aspect-[5/4]" className="md:col-span-7" />
          <Room p={photos.hall} sizes="(min-width: 768px) 38vw, 92vw" frame="aspect-[4/3]" className="md:col-span-5 md:mt-40" />
          <Room p={photos.parcel} sizes="(min-width: 768px) 30vw, 92vw" frame="aspect-[4/5]" className="md:col-span-4 md:col-start-2" />
          <Room p={photos.tables} sizes="(min-width: 768px) 50vw, 92vw" frame="aspect-[16/10]" className="md:col-span-6 md:col-start-7 md:mt-24" />
        </div>
      </div>
    </section>
  );
}
