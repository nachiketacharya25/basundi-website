// Photography inventory. Every image is Basundi's own (from basundigujaratithali.com).
// Shots marked `needed` don't exist yet — add `src` after a shoot and they appear in the Craft sequence.

export type Photo = { id: string; src?: string; alt: string; caption: string; w?: number; h?: number; needed?: boolean };

export const photos: Record<string, Photo> = {
  spread: {
    id: "spread",
    src: "/images/spread-overhead.jpg",
    w: 1600,
    h: 1201,
    alt: "Overhead view of a Basundi takeaway spread: bhindi, dal, kathod, potato sabji, farsan, rotli, puri, rice and buttermilk",
    caption: "A takeaway spread, from above.",
  },
  tray: {
    id: "tray",
    src: "/images/tray-overhead.jpg",
    w: 1600,
    h: 1280,
    alt: "Pack meal tray with rice, dal, two sabjis, farsan, chutney and rotli in foil, with papad and buttermilk beside it",
    caption: "The pack meal. ₹230.",
  },
  parcel: {
    id: "parcel",
    src: "/images/parcel-box.jpg",
    w: 1578,
    h: 1600,
    alt: "Basundi's branded takeaway box beside containers of sabji, dal, rice, sweets and a stack of rotli and puri",
    caption: "Parcels go out in our own containers. No tiffin needed.",
  },
  chaat: {
    id: "chaat",
    src: "/images/chaat-counter.jpg",
    w: 1024,
    h: 768,
    alt: "A painted wooden chaat cart counter inside the restaurant, with a wrought-iron mezzanine above",
    caption: "The live chaat counter.",
  },
  hall: {
    id: "hall",
    src: "/images/hall-blue.jpg",
    w: 1024,
    h: 768,
    alt: "Dining hall with blue chairs and steel thalis set on every table under woven lamps",
    caption: "Thalis are set before you sit.",
  },
  room: {
    id: "room",
    src: "/images/room-motifs.jpg",
    w: 1024,
    h: 768,
    alt: "A smaller dining room with folk-art panels on the walls and steel thalis laid out",
    caption: "A quieter room.",
  },
  tables: {
    id: "tables",
    src: "/images/tables-set.jpg",
    w: 1024,
    h: 768,
    alt: "Long wooden tables set with steel thalis, katoris and glasses",
    caption: "Long tables for families.",
  },
  exterior: {
    id: "exterior",
    src: "/images/exterior.jpg",
    w: 1024,
    h: 683,
    alt: "The Basundi Gujarati Thali & Banquet signboard on the front of the building",
    caption: "Basundi Gujarati Thali & Banquet.",
  },
  // Wanted from a future shoot:
  dineInThali: { id: "dineInThali", alt: "A full dine-in thali at the table", caption: "The full thali, as served.", needed: true },
  kitchen: { id: "kitchen", alt: "Rotli being made on the tawa", caption: "Rotli off the tawa.", needed: true },
  ingredients: { id: "ingredients", alt: "Fresh vegetables and spices", caption: "The morning's vegetables.", needed: true },
};
