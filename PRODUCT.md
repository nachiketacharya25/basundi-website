# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Primary: people in Vadodara (often families) deciding where to eat lunch or dinner today. They want to know what's on today's thali, what it costs, which branch is near, and how to call or get there, usually on a phone.
Secondary: takeaway customers ordering pack meals, family meals or party parcels (15 or 25 people). Banquet bookings are out of scope until the restaurant supplies details.

## Product Purpose
Website for Basundi — The Authentic Gujarati Thali, a pure-vegetarian unlimited Gujarati thali restaurant with two Vadodara branches (Vasna-Bhayli, Karelibaug). Success: a visitor understands what Basundi is, sees today's menu, and calls, gets directions, or orders within seconds.

## Positioning
An unlimited Gujarati thali (₹370 adults, ₹230 kids 4–10, GST included) whose menu changes every day and differs per branch, with Jain and Swaminarayan food available. Named after basundi, the Gujarati milk dessert.

## Operating Context
- Today's menu is updated daily per branch in `content/today/*.json`; the site flags stale dates (IST) and asks visitors to call.
- Dine-in: unlimited lunch and dinner. Hours from Swiggy Dineout (11am–3pm, 7pm–10pm), editable, to be confirmed with the restaurant.
- No advance bookings or reservations on weekends or festive days.
- Orders: Zomato links per branch (verified); Swiggy exists but has no verified URL.

## Capabilities and Constraints
- Next.js 16 App Router, TypeScript, Tailwind v4, Lenis; no 3D (removed at the user's request).
- Motion: native CSS / Web Animations / IntersectionObserver. GSAP and Motion deliberately not used, to keep Lighthouse scores high (user decision, 2 Oct 2026).
- Full-menu filters stay the real categories (Dine-in Thali / Takeaway Meals / Party Parcels / Extras). Jain and Swaminarayan get a prominent statement, not invented dish lists or combos (user decision).
- Content is data-driven from `content/` (site, menu, thali dishes, photos, today JSON).

## Brand Commitments
- Name: Basundi — The Authentic Gujarati Thali; Gujarati wordmark બાસુંદી (logo at `public/images/logo.png`).
- Gujarati tagline: ગુજરાતી થાળી નો આનંદ માણો અમારા આંગણે.
- Gujarati, not generically Indian: no mandalas, paisley, peacocks, elephants, lotus, rangoli or Bollywood decoration.
- Copy is short and specific; prices and real dish names do the selling. No marketing filler.
- Visual brief (binding, from `Basundi_Gujarati_Thali_Gujarati_Dining_Experience_Master_Prompt.md` and `reference.png`): geru/terracotta, ochre, brass, dark wood, lantern light, Gujarati folk-art geometry, editorial serif display + Inter + Gujarati Unicode face. `reference.png` is a mood reference, not Basundi's own interior, and must never be shown as Basundi.

## Evidence on Hand
- Real photos in `public/images/`: overhead takeaway spread, pack-meal tray, parcel box, chaat counter, two dining rooms, long tables, building exterior, dining menu card. Inventory in `content/photos.ts`.
- Menu and prices transcribed from the printed dining and takeaway cards (`content/menu.ts`, `public/basundi-takeaway-menu.pdf`).
- Verified addresses, phones, map links, Zomato links, email and socials in `content/site.ts`.
- Absent and never to be fabricated: awards, years in business, chef names, testimonials, ratings, statistics, Jain/Swaminarayan dish lists, combos, banquet details, a Karelibaug photo, kitchen/ingredient/dine-in-thali photos.

## Product Principles
1. Today's menu, price, call and directions are never more than a tap away.
2. Only verified facts; missing material becomes a marked slot, never a guess.
3. The food and the Gujarati setting carry the identity; effects serve them or go.
4. Fast on a mid-range phone on mobile data.

## Accessibility & Inclusion
WCAG AA contrast, keyboard access, visible focus, reduced-motion support. Gujarati text is real Unicode with `lang="gu"`.
