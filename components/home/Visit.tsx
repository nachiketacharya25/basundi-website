import { Navigation, Phone, ScrollText } from "lucide-react";
import Magnetic from "@/components/motion/MagneticButton";
import { TLink } from "@/components/site/PageTransition";
import Image from "next/image";
import { Door } from "@/components/motion/Reveal";
import { photos } from "@/content/photos";
import { branches, site } from "@/content/site";

/** Branch chooser using the native popover API — no JS state, keyboard and Esc handled by the browser. */
function Chooser({ id, title, kind }: { id: string; title: string; kind: "call" | "maps" }) {
  return (
    <div id={id} popover="auto" className="w-[min(92vw,26rem)]" aria-label={title}>
      <div className="frame bg-[#f8eedb] p-6 text-ink">
        <p className="font-serif text-2xl font-medium text-geru-deep">{title}</p>
        <ul className="mt-4 divide-y divide-brass/50 border-y border-brass/50">
          {branches.map((b) => (
            <li key={b.id}>
              <a
                href={kind === "call" ? `tel:${b.phone}` : b.maps}
                {...(kind === "maps" ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="flex items-center justify-between gap-4 py-4 hover:text-geru"
              >
                <span>
                  <span className="block font-semibold">{b.name}</span>
                  <span className="block text-sm text-muted">{kind === "call" ? b.phoneDisplay : b.address[0]}</span>
                </span>
                {kind === "call" ? <Phone size={18} aria-hidden /> : <Navigation size={18} aria-hidden />}
              </a>
            </li>
          ))}
        </ul>
        <button type="button" popoverTarget={id} popoverTargetAction="hide" className="mt-4 min-h-11 text-sm font-semibold text-geru-deep underline underline-offset-4">
          Close
        </button>
      </div>
    </div>
  );
}

/** The way out, and the reason to come back. */
export default function Visit() {
  const act = "plate min-w-[11rem] bg-geru text-lime hover:bg-geru-deep";
  return (
    <section id="contact" className="ochre relative overflow-hidden" aria-labelledby="visit-title">
      <div className="wrap grid items-center gap-16 py-[var(--room)] lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 id="visit-title" className="display text-[clamp(3rem,7.4vw,6rem)] text-wood">
            Vadodara,
            <span className="block">come hungry.</span>
          </h2>

          <div className="mt-12 flex flex-wrap gap-3">
            <Magnetic>
              <button type="button" popoverTarget="choose-maps" className={act}>
                <Navigation size={17} aria-hidden /> Get directions
              </button>
            </Magnetic>
            <Magnetic>
              <button type="button" popoverTarget="choose-call" className={act}>
                <Phone size={17} aria-hidden /> Call Basundi
              </button>
            </Magnetic>
            <Magnetic>
              <TLink href="/#today" className={act}>
                <ScrollText size={17} aria-hidden /> Today&apos;s menu
              </TLink>
            </Magnetic>
          </div>

          <p className="mt-10 max-w-md text-ink">
            No advance bookings or reservations on weekends or festive days. For anything else, write to{" "}
            <a className="link font-semibold text-wood" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            .
          </p>
        </div>

        {/* One of the rooms, framed like a window onto the evening */}
        <figure className="mx-auto w-[min(88vw,460px)] lg:col-span-5 lg:w-full">
          <Door className="frame relative aspect-[4/5] overflow-hidden">
            <Image src={photos.room.src!} alt={photos.room.alt} fill sizes="(min-width: 1024px) 34vw, 88vw" className="object-cover" />
          </Door>
          <figcaption className="mt-4 flex items-center gap-3 text-sm text-ink">
            <span className="h-1.5 w-1.5 rotate-45 bg-geru-deep" aria-hidden />
            {photos.room.caption}
          </figcaption>
        </figure>
      </div>

      <Chooser id="choose-maps" title="Directions to which branch?" kind="maps" />
      <Chooser id="choose-call" title="Call which branch?" kind="call" />
    </section>
  );
}
