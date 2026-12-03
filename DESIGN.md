---
name: Basundi
description: The Pol House at Dusk. A Gujarati house walked room by room, with the thali waiting at its centre.
colors:
  geru: "#8a3320"
  geru-deep: "#6b2617"
  lime: "#f3e6cf"
  lime-2: "#e9d8b8"
  lime-paper: "#f8eedb"
  ochre: "#b9832f"
  wood: "#2a1a11"
  wood-2: "#3b2518"
  brass: "#b8914f"
  brass-hi: "#d9b778"
  lantern: "#f2b65a"
  leaf: "#3d5636"
  ink: "#25170f"
  muted: "#6a5040"
typography:
  display:
    fontFamily: "Rasa, Rasa Gujarati, Georgia, serif"
    fontSize: "clamp(2.9rem, 6.6vw, 6rem)"
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: "-0.018em"
  headline:
    fontFamily: "Rasa, Rasa Gujarati, Georgia, serif"
    fontSize: "clamp(2.4rem, 5vw, 4.6rem)"
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: "-0.018em"
  title:
    fontFamily: "Rasa, Rasa Gujarati, Georgia, serif"
    fontSize: "1.5rem"
    fontWeight: 500
    lineHeight: 1.33
  gujarati:
    fontFamily: "Rasa Gujarati, Rasa, serif"
    fontSize: "1.35rem"
    fontWeight: 400
    lineHeight: 1.3
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
    fontFeature: "lnum"
  action:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 600
    letterSpacing: "0.01em"
  label:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    letterSpacing: "0.14em"
rounded:
  none: "0px"
spacing:
  gutter: "clamp(1.1rem, 4vw, 3.5rem)"
  room: "clamp(5rem, 11vw, 10rem)"
components:
  plate:
    backgroundColor: "transparent"
    textColor: "{colors.lime}"
    typography: "{typography.action}"
    rounded: "{rounded.none}"
    padding: "0.75rem 1.4rem"
    height: "3rem"
  plate-hover:
    backgroundColor: "{colors.geru-deep}"
  plate-lit:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.geru-deep}"
    typography: "{typography.action}"
    rounded: "{rounded.none}"
    padding: "0.75rem 1.4rem"
    height: "3rem"
  plate-geru:
    backgroundColor: "{colors.geru}"
    textColor: "{colors.lime}"
    typography: "{typography.action}"
    rounded: "{rounded.none}"
    padding: "0.75rem 1.4rem"
    height: "3rem"
  plate-geru-hover:
    backgroundColor: "{colors.geru-deep}"
  lit-tab:
    textColor: "{colors.geru-deep}"
    typography: "{typography.action}"
    rounded: "{rounded.none}"
    padding: "0 1.25rem"
    height: "2.75rem"
  tab-idle:
    textColor: "{colors.muted}"
    rounded: "{rounded.none}"
    padding: "0 1.25rem"
    height: "2.75rem"
  frame-panel:
    backgroundColor: "{colors.lime-paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "2.5rem"
---

# Design System: Basundi

## Overview

**Creative North Star: "The Pol House at Dusk"**

The site is a walk through a Gujarati pol house as the evening comes in: the otlo and its carved doorway, the limewashed chowk, the wood-dark room where the thali sits under a lantern, the green of the courtyard, the ochre mud floor at the way out. Every section is a room with a real wall material. Pages are built by moving between rooms, not by stacking cards on a neutral page.

The material set is small and physical: geru limewash walls with a faint grain and slow clouds, white line-painted friezes and concentric ring medallions, dark wood frames with brass double-line inlay, a woven cane dado closing each wall, and amber lantern light as the only glow. The type is a single serif (Rasa) drawn for Gujarati and Latin together, so the two scripts share one voice, with Inter for reading and actions.

Density is generous and quiet. One idea per room, large serif headings with a lantern-coloured second line, and real photographs carried in carved doorways or square wood frames. There is no 3D and no imported motion library; motion is native CSS and IntersectionObserver.

**Key Characteristics:**
- Rooms, not cards: each section takes a full wall material (geru, limewash, wood, leaf, ochre).
- Square corners everywhere; circles belong to the thali, its katoris and the painted ring medallion.
- Lantern light is the only glow and the only active-state language.
- Actions are brass nameplates.
- Rasa carries English and Gujarati at the same weight; Gujarati is real Unicode, never decoration.
- Motion is native and happens once: words rise, doors open, servings land.

## Colors

An evening palette of earth pigments and metal: red-earth walls, cream limewash, dark wood, aged brass, and one warm light.

### Primary
- **Geru Limewash** (geru): the outer walls. Full-bleed surface for the hero, the servings room and the branches; also the solid fill of the strongest action on light grounds, prices in the menu, focus outline on light rooms, and text selection.
- **Deep Geru** (geru-deep): headings and dish names on limewash and paper, the lit tab's text, and the hover state of every geru action.

### Secondary
- **Aged Brass** (brass): hairlines, rules, plate borders, frame inlay, diamond markers. Decorative on limewash, never text there.
- **Polished Brass** (brass-hi): the wordmark on wood, Gujarati sub-headings, small markers, the thali rim. On geru and leaf it is for large text only.

### Tertiary
- **Lantern Amber** (lantern): the light. Second lines of display headings on dark walls, the `lit` state, the pool under the selected dish, the plate hover glow, focus outline on dark rooms.
- **Courtyard Leaf** (leaf): one room per page, the dietary statement (Jain and Swaminarayan).
- **Mud Floor Ochre** (ochre): the closing room, the way out (visit, call, directions).

### Neutral
- **Limewash** (lime): reading rooms and the text colour on every dark wall; also the lit nameplate.
- **Limewash Shade** (lime-2): hover fill of plates on paper panels.
- **Paper** (lime-paper): the inside of framed panels (today's menu board, branch cards, the branch chooser), one step lighter than the wall it hangs on.
- **Dark Wood** (wood): frames, the threshold, the navbar, the thali room, the gallery and the footer; also the page canvas behind everything.
- **Wood Grain** (wood-2): the frame border colour.
- **Lamp-black Ink** (ink): body text on limewash, paper and ochre.
- **Smoke** (muted): secondary text, dates, Gujarati glosses and idle tabs on light grounds.

### Named Rules
**The One Glow Rule.** Lantern amber is the only light source. Nothing else glows, gradients toward any other hue do not exist, and amber never becomes a flat decorative fill.

**The Brass Is Metal Rule.** Brass on limewash (2.4:1) is decorative only: lines, borders, markers. Brass-hi on geru (4.3:1) and on leaf (4.3:1) is large text only, 24px and up.

**The Room Material Rule.** A section takes exactly one wall material (geru, limewash, wood, leaf or ochre) across its full width. Dark walls take limewash text; light walls take ink and deep geru.

## Typography

**Display Font:** Rasa (with Rasa Gujarati, Georgia, serif)
**Body Font:** Inter (with system-ui, sans-serif)
**Gujarati:** Rasa Gujarati (Rasa's own Gujarati half, self-hosted subset)

**Character:** One serif drawn for both scripts, set at medium weight with tight leading, so English and Gujarati read as the same hand painting the same wall. Inter stays plain and does the working text.

### Hierarchy
- **Display** (500, clamp(2.9rem, 6.6vw, 6rem), 1.02, -0.018em, balanced): the hero headline and the closing room's headline only. The second line is set in lantern on dark walls.
- **Headline** (500, clamp(2.4rem, 5vw, 4.6rem), 1.02): every room's heading, same face and tracking as display. Menu category headings step down to clamp(2.2rem, 4vw, 3.6rem).
- **Title** (500, 1.5rem): dish names, menu entries, group titles of the day's board, branch names in the footer. Menu prices use the display face at 1.875rem in geru.
- **Gujarati** (400, 1.35rem to clamp(2rem, 4.6vw, 3.9rem), 1.25 to 1.35): taglines, dish names on the thali, the dietary statement, the footer wordmark. Gujarati always gets at least 1.25 line-height for its matras.
- **Body** (400, 1rem, 1.65, lining numerals): reading text, kept to about 28rem (max-w-md) beside headings and 36rem in story copy.
- **Action** (600, 0.95rem, 0.01em): nameplate text.
- **Label** (600, 0.75rem, 0.14em, uppercase): the label on a value or a tag after a name (a price card's "Adults", a dish category beside the dish name, the nav lockup's "Gujarati Thali"). It sits beside or under what it labels, never above a heading.

### Named Rules
**The Two Scripts, One Hand Rule.** Gujarati is set in Rasa Gujarati at the same weight as the English it sits with, as real Unicode with `lang="gu"`. It is never an image, never italic, never a texture.

**The No Kicker Rule.** No eyebrow or kicker text above headings. A heading starts the room; a Gujarati line may follow it.

## Layout

A 12-column grid inside a fluid gutter (clamp(1.1rem, 4vw, 3.5rem)) on every wall, with room-height vertical padding (clamp(5rem, 11vw, 10rem)); lighter rooms use 0.6 to 0.7 of it. Compositions are asymmetric: a 7/5 split for the hero and closing room, headings left with a short paragraph pushed right on lg, gallery frames offset vertically against each other rather than aligned in a grid. Below lg everything stacks to one column; lists of dishes and filters become horizontal scrollers with hidden scrollbars on phones. Walls end in a frieze band at the top and the cane dado at the bottom where the room has a floor line. The navbar is fixed; the menu's filter bar sticks below it at 64px.

## Elevation & Depth

Depth comes from material and light, not shadows on cards. Surfaces are flat walls; things that are physically in front of the wall (the carved doorway, the threshold, the lantern) cast one soft warm-dark shadow, and the lantern throws a radial pool of amber from above. The frame's brass inlay is drawn with inset rings, which is ornament, not elevation.

### Shadow Vocabulary
- **Door cast** (`drop-shadow(0 22px 24px rgb(20 10 4 / 0.55))`): the carved doorway against the wall.
- **Threshold** (`box-shadow: 0 10px 18px -8px rgb(20 10 4 / 0.7)`): the wood sill under the hero door.
- **Dado recess** (`box-shadow: inset 0 6px 8px -4px rgb(0 0 0 / 0.45)`): the cane band meeting the wall.
- **Lantern glow** (`box-shadow: 0 10px 26px -10px rgb(242 182 90 / 0.55)`): a nameplate under the hand.
- **Lit text** (`text-shadow: 0 0 18px rgb(242 182 90 / 0.45)`): the lit item.

### Named Rules
**The Light From Above Rule.** Lantern light falls from the top of a room (radial, centred at 50% 0%). Dark rooms may carry it; light rooms do not need it.

## Shapes

Corners are square (0px) on every surface, frame, plate, panel, tab and image. Circles are reserved for the thali, its katoris and the painted ring medallion. Markers are small squares turned 45 degrees (6px diamonds), in brass on dark walls and geru on light. Photographs sit either in the carved cusped doorway (a nine-lobed arch in a jali-pierced wood frame with brass edges, 4:5) or in square wood frames (0.7rem dark wood border with a brass double line inside). The doorway appears only in the hero and on the two branch doors; every other photograph uses the square frame. The frieze band (stepped diamonds, a chevron run and dots, 30px high) is drawn in currentColor at 35 to 70% opacity.

### Named Rules
**The Reserved Circle Rule.** If it is round, it is the thali, a katori, or the painted ring medallion. Everything else is square.

**The Two Doors Rule.** The cusped doorway is the hero's door and the branches' doors. Other photographs hang in square frames.

## Components

### Buttons (Brass Nameplates)
Actions are small brass nameplates screwed to the wall.
- **Shape:** square (0px), 3rem minimum height, 0.75rem 1.4rem padding, a 1px brass border with a second brass line inset 5px.
- **On a dark wall:** transparent with limewash text; hover fills deep geru.
- **Lit plate:** limewash with deep geru text, for the one primary action of a room; hover lightens to #fff3dd.
- **Geru plate:** geru with limewash text on light or ochre grounds; hover deep geru.
- **On paper panels:** deep geru text, hover limewash shade.
- **Hover / Focus:** every plate rises 2px and takes the lantern glow (0.4s, ease-out-quart). Focus is a 2px outline offset 3px, geru on light rooms and lantern on dark ones. In the closing room the plates also lean toward a fine pointer (magnetic, 600ms ease-out-expo, off under reduced motion).
- **Inline icons:** stroked line icons at 14 to 18px beside the label.

### Tabs and Filters
- **Idle:** smoke text on limewash, no fill; hover deep geru.
- **Lit:** the lantern brought to it: deep geru text, an amber radial pool rising from the bottom edge, and a 2px lantern underline. Never a filled pill.
- Height 2.75rem, Inter 600 at 0.875rem, a brass or geru diamond marker leading the branch tabs.

### Cards / Containers (Framed Panels)
- **Corner Style:** square.
- **Background:** paper, one step lighter than limewash.
- **Border:** the wood frame with brass double inlay.
- **Internal Padding:** 1.5rem on phones, 2.5rem from sm, 3.5rem on the day's board at lg.
- Used for the day's menu board, the branch cards (below their doors) and the branch chooser popover. Inside, groups divide on brass hairlines and dish lines run to their names on dotted leaders.

### Navigation
- Fixed dark-wood bar with a brass hairline below; tightens from 10px to 6px vertical padding and shrinks the logo from 68px to 52px after 40px of scroll.
- Links in Inter 500 0.875rem at 90% limewash, hover lantern; a compact plate ("Visit · Order") ends the row.
- Below lg: a "Menu" text toggle with two bars that cross; the sheet is a dark-wood room with lantern light, opening as a widening circle from the toggle's corner (700ms, cubic-bezier(0.7, 0, 0.2, 1)), links set in the display face at 2.4rem on brass hairlines, branch call plates at the foot.

### The Thali (Signature Component)
A top-down plate in dark wood with polished brass rims, fourteen dishes as line drawings in their real positions. The selected dish is lit: full opacity, its food colour filled in, a lantern pool beneath; every other dish dims to 32% with no food colour. The Gujarati name appears above in lantern at display size. A list of dish buttons below is the accessible control for the same choice.

### The Day's Board
The framed paper panel holding today's dishes per branch: deep geru heading, a two-line date and freshness row that never changes height, branch tabs in lit-tab style, groups in three columns with serif dish names on dotted leaders.

### Motion
- **Word rise:** on load, heading words rise from below their line (0.9s, ease-out-expo, 40ms stagger), pure CSS.
- **Door opening:** framed photographs open from the centre outward like two door leaves (clip-path, 1.3s, ease-out-expo) when they enter view.
- **Servings land:** on the servings room, each dish drops in with one small press (0.55s, 420ms apart) and then stays still.
- **Fade rise:** supporting copy fades up 12 to 20px (0.9s).
- Nothing hides before the observer arms the page, and everything resolves instantly under reduced motion.

## Do's and Don'ts

### Do:
- **Do** give each section one full-width wall material and close dark walls with the frieze and the cane dado where the room has a floor.
- **Do** use the lit state (lantern text with glow, the lantern-pool tab, the pool under a dish) as the only way to show what is chosen.
- **Do** make every action a brass nameplate, with at most one lit plate per room.
- **Do** carry the hero and branch photographs in the cusped doorway and every other photograph in a square wood frame with brass inlay.
- **Do** set Gujarati in Rasa Gujarati as real text with `lang="gu"`, at the weight of the English beside it, with line-height of at least 1.25.
- **Do** keep motion native and single-shot: words rise on load, doors open on photos, servings land once.
- **Do** use brass on limewash only for lines and markers, and brass-hi on geru or leaf only at 24px and above.

### Don't:
- **Don't** round corners. Circles belong only to the thali, its katoris and the painted ring medallion.
- **Don't** add kickers or eyebrows above headings.
- **Don't** use 3D, WebGL, GSAP or Motion.
- **Don't** use any glow, gradient or highlight colour other than lantern amber.
- **Don't** show selection with filled pills, checkmarks or accent-colour fills; bring the lantern to it instead.
- **Don't** use the cusped doorway outside the hero and the branch doors.
- **Don't** use generically Indian ornament: mandalas, paisley, peacocks, elephants, lotus, rangoli or Bollywood decoration.
- **Don't** put drop shadows on panels or cards; only objects standing in front of the wall cast a shadow.
