// Full menu, transcribed from Basundi's printed Dining and Takeaway menu cards.
// Prices include GST. Keep wording and quantities identical to the cards when editing.

export type MenuCategoryId = "thali" | "meals" | "parcels" | "extras";

export type MenuEntry = {
  name: string;
  nameGu?: string;
  price: string; // display string, e.g. "₹370"
  priceNote?: string;
  contents?: string[];
  note?: string;
};

export type MenuCategory = {
  id: MenuCategoryId;
  label: string;
  labelGu: string;
  intro: string;
  image?: { src: string; alt: string };
  entries: MenuEntry[];
};

export const menu: MenuCategory[] = [
  {
    id: "thali",
    label: "Dine-in Thali",
    labelGu: "અનલિમિટેડ થાળી",
    intro: "Unlimited lunch and unlimited dinner. One price, refills until you stop.",
    entries: [
      {
        name: "Unlimited Gujarati Thali",
        nameGu: "અનલિમિટેડ ગુજરાતી થાળી",
        price: "₹370",
        priceNote: "adults · GST included",
        contents: [
          "Liquid sweet (1)",
          "Dry sweet (2)",
          "Fry farsan",
          "Boil farsan",
          "Live chaat",
          "Green veg sabji",
          "Kathod sabji",
          "Potato sabji",
          "Punjabi sabji",
          "Fulka roti",
          "Puri",
          "Methi thepla (lunch)",
          "Biscuit bhakhri (dinner)",
          "Gujarati dal",
          "Tikhi dal",
          "Kadhi",
          "Rice",
          "Khichdi",
          "Buttermilk",
          "Chatni",
          "Papad",
          "Salad",
          "Pickle",
          "Special pan mukhvas",
          "Mineral water",
        ],
        note: "Items subject to availability.",
      },
      {
        name: "Kids' Thali",
        nameGu: "બાળકો માટે",
        price: "₹230",
        priceNote: "age 4 to 10 · GST included",
      },
    ],
  },
  {
    id: "meals",
    label: "Takeaway Meals",
    labelGu: "ટેકઅવે મીલ",
    intro: "Packed fresh for home. Delivery through Zomato and Swiggy.",
    image: { src: "/images/tray-overhead.jpg", alt: "Basundi pack meal tray with rice, dal, sabjis, farsan and papad" },
    entries: [
      {
        name: "Family Meal",
        nameGu: "ફેમીલી મિલ",
        price: "₹1040",
        priceNote: "GST included",
        contents: [
          "Dry sweet (6 nos / 400gm)",
          "Fry farsan (6 nos)",
          "4 sabji — green veg, kathod, potato, Punjabi — 300gm each",
          "Fulka roti (25 nos) or puri (30 nos)",
          "Dal rice or kadhi khichdi (900gm)",
          "Butter milk",
          "Chatni",
          "Papad",
          "Salad",
        ],
      },
      {
        name: "Mini Family Meal",
        nameGu: "મીની ફેમીલી મિલ",
        price: "₹730",
        priceNote: "GST included",
        contents: [
          "Dry sweet (4 nos / 300gm)",
          "Fry farsan (4 nos)",
          "3 sabji — green veg, kathod, potato — 300gm each",
          "Fulka roti (15 nos) or puri (20 nos)",
          "Dal rice or kadhi khichdi (400gm)",
          "Butter milk",
          "Chatni",
          "Papad",
          "Salad",
        ],
      },
      {
        name: "Pack Meal",
        nameGu: "પેક મિલ",
        price: "₹230",
        priceNote: "GST included",
        contents: [
          "Dry sweet (1 nos)",
          "Fry farsan (1 nos)",
          "2 sabji — green veg, kathod",
          "Fulka roti (5 nos)",
          "Dal rice or kadhi khichdi",
          "Butter milk",
          "Chatni",
          "Papad",
          "Salad",
        ],
      },
    ],
  },
  {
    id: "parcels",
    label: "Party Parcels",
    labelGu: "પાર્ટી પાર્સલ",
    intro: "A full Gujarati meal for a gathering, in Basundi's own containers.",
    image: { src: "/images/parcel-box.jpg", alt: "Basundi branded parcel box with rotli, puri, farsan, sabjis and buttermilk bottles" },
    entries: [
      {
        name: "25 pax parcel",
        price: "₹5750",
        priceNote: "GST included",
        contents: [
          "Green vegetable (1.5kg)",
          "Kathod (1.5kg)",
          "Potato (1.5kg)",
          "Paneer (1.5kg)",
          "Fry farsan (60 no.)",
          "Dry sweet (50 no.)",
          "Roti (125 no.)",
          "Dal (5 ltr)",
          "Rice (5 kg)",
          "Papad (25 no.)",
          "Butter milk (5 ltr)",
          "Salad",
          "Chutney",
        ],
        note: "Disposable items (25 no.) ₹300 — plate, spoon, bowl, toothpick, mukhwas.",
      },
      {
        name: "15 pax parcel",
        price: "₹3450",
        priceNote: "GST included",
        contents: [
          "Green vegetable (1kg)",
          "Kathod (1kg)",
          "Potato (1kg)",
          "Paneer (1kg)",
          "Fry farsan (30 no.)",
          "Dry sweet (30 no.)",
          "Roti (75 no.)",
          "Dal (3 ltr)",
          "Rice (3 kg)",
          "Papad (15 no.)",
          "Butter milk (3 ltr)",
          "Salad",
          "Chutney",
        ],
        note: "Disposable items (15 no.) ₹250 — plate, spoon, bowl, toothpick, mukhwas.",
      },
    ],
  },
  {
    id: "extras",
    label: "Extras",
    labelGu: "એક્સ્ટ્રા",
    intro: "Add to any takeaway. Approximate pieces and weights.",
    entries: [
      { name: "Basundi (900ml)", nameGu: "બાસુંદી", price: "₹450" },
      { name: "Dry sweet (6 pcs / 300ml)", price: "₹90 / ₹120" },
      { name: "Farsan (6 pcs)", price: "₹90" },
      { name: "Dal & rice | Khichdi & kadhi (300ml)", price: "₹150" },
      { name: "Roti / Puri / Biscuit bhakhri", price: "₹10", priceNote: "per piece" },
      { name: "Any subji (300ml)", price: "₹180" },
    ],
  },
];

export const policies = [
  {
    en: "No advance bookings or reservations of any kind on Saturdays, Sundays or festive days.",
    gu: "શનિવાર અને રવિવાર અથવા તહેવારના દિવસે એડવાન્સ બુકિંગ અથવા કોઈપણ જાતનું રિઝર્વેશન થઈ શકશે નહીં.",
  },
  {
    en: "Sweet and farsan in each parcel are limited — only dry sweet and fry farsan are included.",
    gu: "દરેક પાર્સલમાં સ્વીટ ફરસાણ લિમિટેડ રહેશે અને આ ઉપરાંત તેમાં ફક્ત ડ્રાય સ્વીટ અને ફ્રાય ફરસાણ રહેશે.",
  },
  {
    en: "Liquid sweet is extra, as is every additional item in a parcel.",
    gu: "લિક્વિડ સ્વીટ એક્સ્ટ્રા મળશે, આ ઉપરાંત પાર્સલની દરેક વસ્તુઓ એક્સ્ટ્રા મળશે.",
  },
  {
    en: "Every parcel goes out in our own hygienic containers — no need to bring a tiffin.",
    gu: "દરેક પાર્સલ અમારા હાઇજેનિક કન્ટેનરમાં આપીશું, ઘરેથી ટિફિન લાવવાની જરૂર નથી.",
  },
  {
    en: "Eat soon after you pick up your parcel.",
    gu: "પાર્સલ લીધા પછી તરત જમી લેવું.",
  },
];
