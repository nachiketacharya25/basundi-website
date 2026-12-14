# Basundi — The Authentic Gujarati Thali

The website for Basundi, a Gujarati thali restaurant with two branches in Vadodara. It shows the day's thali for each branch, the full menu and prices, the branches' locations, hours and ordering links. If the restaurant hasn't updated a branch's menu today, the site says so instead of showing an old one as current.

It's built with Next.js 16 and Tailwind CSS 4, and designed around a Gujarati pol house: hand-drawn folk art and a typeface that sets Gujarati and English together. It scores 100 on desktop Lighthouse in every category.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm test           # today's-menu date logic
```

## Updating today's menu (daily)

Each branch has its own file:

- `content/today/vasna.json`
- `content/today/karelibaug.json`

Change `date` to today (`YYYY-MM-DD`) and change the `dish` values. Then redeploy.
If the date in a file isn't today in IST, the site shows "Last updated … call to confirm" automatically. It never presents an old menu as today's.

## Other content

| What | File |
|---|---|
| Addresses, phones, hours, Zomato, Maps, socials | `content/site.ts` |
| Full menu and prices, takeaway rules | `content/menu.ts` |
| Dishes on the illustrated thali | `content/thali.ts` |
| Photos and captions | `content/photos.ts` |

**Hours** come from the Swiggy Dineout listing. Confirm them with the restaurant.

**New photos:** put the file in `public/images/`, then give its entry in `content/photos.ts` a `src`, `w` and `h`. Three shots are wanted from a future shoot: the full dine-in thali, the kitchen, and the ingredients. Their entries are marked `needed: true`.

## Notes

- The design is an evening walk through a Gujarati pol house: geru limewash walls with painted friezes, dark wood and jali, brass, an ochre floor and lantern light. Tokens live once in `app/globals.css`; the folk-art pieces (frieze, ring medallion, lantern, carved doorway) in `components/site/Folk.tsx`; the line-drawn dishes in `components/home/dish-art.tsx`.
- Type: Rasa, one serif drawn for Gujarati and Latin together, plus Inter for UI.
- `reference.png` is a mood reference only (not Basundi's room) and is not used on the site.
- Everything respects `prefers-reduced-motion`.
- Canonical URL for SEO, sitemap and schema: `site.url` in `content/site.ts`.

## Performance

Lighthouse on a production build: desktop scores 100 in every category; mobile scores 100 for accessibility, best practices and SEO and 96–97 for performance. The setup that keeps it there:

- **No animation library.** Reveals (photos open like doors, servings land one by one) and page transitions use CSS, IntersectionObserver and the Web Animations API. Smooth wheel scrolling (Lenis) loads on the first mouse-wheel event, so touch devices never download it.
- **Fonts are self-hosted subsets**, one small file per face. They include ₹, which Google's standard subsets don't. The Latin faces (about 44KB) are preloaded; the Gujarati face loads when Gujarati text is laid out.
- **Rasa's Gujarati half holds only the Gujarati characters the site uses** (one weight, ~38KB), so re-run `scripts/subset-fonts.py` after adding new Gujarati copy.
- **Wall textures are pre-rendered** (`public/textures/`, ~12KB). Live SVG noise filters cost ~400ms of first paint.
- **CSS stays an external file.** Inlining it was tried and scored lower, because Next.js repeats inlined CSS three times in the HTML.

### Regenerating assets

**When copy needs a character the fonts don't have** (accented letters, for example), add it to the `LATIN` range in `scripts/subset-fonts.py`, then:

```bash
python3 -m pip install fonttools brotli
python3 scripts/subset-fonts.py <folder with the source fonts listed in the script>
```

### Measuring

Measure with Lighthouse against the deployed site or a production build, never against `npm run dev`.

On a plain `localhost` server, Lighthouse's simulated throttling under-reports mobile scores. With almost no network latency, every script finishes before the first paint, so the model counts all of them toward LCP. A real network gives the HTML a head start, so check the deployed site with PageSpeed Insights.
