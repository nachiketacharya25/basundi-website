import { branches, site } from "@/content/site";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

/** schema.org Restaurant per branch, for local search. */
export function restaurantSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": branches.map((b) => ({
      "@type": "Restaurant",
      "@id": `${site.url}/#${b.id}`,
      name: `${site.fullName} — ${b.name}`,
      url: site.url,
      image: `${site.url}/images/spread-overhead.jpg`,
      logo: `${site.url}/images/logo.png`,
      telephone: b.phone,
      email: site.email,
      servesCuisine: ["Gujarati", "Indian", "Vegetarian"],
      priceRange: "₹₹",
      menu: `${site.url}/menu?branch=${b.id}`,
      hasMap: b.maps,
      address: {
        "@type": "PostalAddress",
        streetAddress: b.address.slice(0, 2).join(", "),
        addressLocality: "Vadodara",
        addressRegion: "Gujarat",
        ...(b.postalCode ? { postalCode: b.postalCode } : {}),
        addressCountry: "IN",
      },
      openingHoursSpecification: b.hours.map((h) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: DAYS,
        opens: h.opens,
        closes: h.closes,
      })),
      sameAs: [site.social.instagram, site.social.facebook],
    })),
  };
}
