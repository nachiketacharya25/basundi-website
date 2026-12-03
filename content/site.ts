// Single source of truth for brand, contact and branch facts.
// Everything here is verified from basundigujaratithali.com, Basundi's printed menu cards,
// or Basundi's own Zomato listings. Edit here — no component hardcodes these values.

export const site = {
  name: "Basundi",
  fullName: "Basundi — The Authentic Gujarati Thali",
  nameGu: "બાસુંદી",
  url: "https://basundigujaratithali.com",
  email: "trimurtifoods2022@gmail.com",
  taglineGu: "ગુજરાતી થાળી નો આનંદ માણો અમારા આંગણે",
  social: {
    instagram: "https://www.instagram.com/basundi_gujarati_thali/",
    facebook: "https://www.facebook.com/BasundiGujaratiThali/",
  },
};

export type Hours = { label: string; opens: string; closes: string };

export type Branch = {
  id: "vasna" | "karelibaug";
  name: string;
  nameGu: string;
  area: string;
  address: string[];
  locality: string;
  postalCode?: string;
  phone: string; // E.164, used for tel: links
  phoneDisplay: string;
  maps: string;
  zomato: string;
  // Source: Swiggy Dineout listing (Oct 2026). Confirm with the restaurant and edit if needed.
  hours: Hours[];
  photo?: string;
};

const hours: Hours[] = [
  { label: "Lunch", opens: "11:00", closes: "15:00" },
  { label: "Dinner", opens: "19:00", closes: "22:00" },
];

export const branches: Branch[] = [
  {
    id: "vasna",
    name: "Vasna-Bhayli",
    nameGu: "વાસણા-ભાયલી",
    area: "Vasna-Bhayli",
    address: ["Artham Aris, opp. HP petrol pump", "Near Nilamber Circle, Vasna-Bhayli", "Vadodara, Gujarat"],
    locality: "Vasna-Bhayli",
    phone: "+919898827559",
    phoneDisplay: "+91 98988 27559",
    maps: "https://maps.app.goo.gl/nE3UR5c9xfou4QvC7",
    zomato: "https://www.zomato.com/vadodara/basundi-the-authentic-gujarati-thali-bhayli/order",
    hours,
    photo: "/images/exterior.jpg",
  },
  {
    id: "karelibaug",
    name: "Karelibaug",
    nameGu: "કારેલીબાગ",
    area: "Karelibaug",
    address: ["Narayan Elegance, Airport Road", "Near Sangam Char Rasta, Karelibaug", "Vadodara, Gujarat 390022"],
    locality: "Karelibaug",
    postalCode: "390022",
    phone: "+917559755972",
    phoneDisplay: "+91 75597 55972",
    maps: "https://maps.app.goo.gl/b1WE9efBb2WR6nvj7",
    zomato: "https://www.zomato.com/vadodara/basundi-the-authentic-gujarati-thali-1-karelibaug/order",
    hours,
  },
];

export const branchById = (id: string | null | undefined) =>
  branches.find((b) => b.id === id) ?? branches[0];

export const fmtTime = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  const hh = h % 12 || 12;
  return `${hh}${m ? `:${String(m).padStart(2, "0")}` : ""}${h < 12 ? "am" : "pm"}`;
};

// Gujarati numerals for section indexes: ૧ ૨ ૩ …
export const guNum = (n: number) => String(n).replace(/\d/g, (d) => "૦૧૨૩૪૫૬૭૮૯"[Number(d)]);
