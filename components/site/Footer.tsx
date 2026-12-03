import { ArrowUpRight } from "lucide-react";
import { TLink } from "./PageTransition";
import { branches, fmtTime, site } from "@/content/site";

export default function Footer() {
  return (
    <footer className="wood relative overflow-hidden pb-8">
      <div className="frieze text-brass/70" aria-hidden />
      <div className="pt-20">
      <div className="wrap grid gap-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="gu text-[clamp(4.5rem,12vw,8.5rem)] leading-[1.2] text-brass-hi" lang="gu">
            {site.nameGu}
          </p>
          <p className="mt-6 max-w-xs text-lime/85">The authentic Gujarati thali. Unlimited lunch and dinner in Vadodara.</p>
        </div>

        {branches.map((b) => (
          <address key={b.id} className="not-italic md:col-span-3">
            <h2 className="font-serif text-2xl font-medium text-brass-hi">{b.name}</h2>
            <p className="mt-4 text-sm leading-relaxed text-lime/85">
              {b.address.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </p>
            <p className="mt-3 text-sm text-lime/85">
              {b.hours.map((h) => `${h.label} ${fmtTime(h.opens)}–${fmtTime(h.closes)}`).join(" · ")}
            </p>
            <ul className="mt-5 space-y-2 text-sm">
              <li>
                <a className="link" href={`tel:${b.phone}`}>
                  {b.phoneDisplay}
                </a>
              </li>
              <li>
                <a className="link" href={b.maps} target="_blank" rel="noopener noreferrer">
                  Directions
                </a>
              </li>
              <li>
                <TLink className="link" href={`/menu?branch=${b.id}`}>
                  {b.name} menu
                </TLink>
              </li>
            </ul>
          </address>
        ))}

        <div className="md:col-span-1 md:text-right">
          <ul className="space-y-2 text-sm">
            <li>
              <a className="inline-flex min-h-8 items-center gap-1 hover:text-lantern" href={site.social.instagram} target="_blank" rel="noopener noreferrer">
                Instagram <ArrowUpRight size={14} aria-hidden />
              </a>
            </li>
            <li>
              <a className="inline-flex min-h-8 items-center gap-1 hover:text-lantern" href={site.social.facebook} target="_blank" rel="noopener noreferrer">
                Facebook <ArrowUpRight size={14} aria-hidden />
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="wrap mt-20 flex flex-col gap-3 border-t border-brass/30 pt-6 text-xs text-lime/80 sm:flex-row sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.fullName}
        </p>
        <a className="hover:text-lantern" href={`mailto:${site.email}`}>
          {site.email}
        </a>
      </div>
      </div>
    </footer>
  );
}
