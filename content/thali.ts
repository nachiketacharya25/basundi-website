// What sits on the Basundi thali. Drives the dish cards and the ticker on the home page.

export type DishId =
  | "dal"
  | "kadhi"
  | "sweet"
  | "green"
  | "kathod"
  | "potato"
  | "punjabi"
  | "rotli"
  | "rice"
  | "farsan"
  | "papad"
  | "salad"
  | "pickle"
  | "chaas";

export type Dish = {
  id: DishId;
  name: string;
  nameGu: string;
  category: string;
  description: string;
};

export const dishes: Dish[] = [
  {
    id: "dal",
    name: "Gujarati dal",
    nameGu: "ગુજરાતી દાળ",
    category: "Dal",
    description: "Thin toor dal, sweet, sour and gently spiced. Tikhi dal, the hotter one, comes alongside.",
  },
  {
    id: "kadhi",
    name: "Kadhi",
    nameGu: "કઢી",
    category: "Dal",
    description: "Yogurt and besan simmered thin. Pour it over khichdi.",
  },
  {
    id: "sweet",
    name: "Liquid sweet",
    nameGu: "મીઠાઈ",
    category: "Sweet",
    description: "Changes every day: shrikhand, dudhpak and others. Two dry sweets are also served.",
  },
  {
    id: "green",
    name: "Green sabji",
    nameGu: "લીલું શાક",
    category: "Sabji",
    description: "A green vegetable of the day, such as cabbage-vatana or guvar.",
  },
  {
    id: "kathod",
    name: "Kathod",
    nameGu: "કઠોળ",
    category: "Sabji",
    description: "Pulses cooked with masala, such as tuver or safed choli, depending on the day.",
  },
  {
    id: "potato",
    name: "Potato sabji",
    nameGu: "બટાકાનું શાક",
    category: "Sabji",
    description: "Bateka, made a different way each day. Rasawala one day, sukhi bhaji the next.",
  },
  {
    id: "punjabi",
    name: "Punjabi sabji",
    nameGu: "પંજાબી શાક",
    category: "Sabji",
    description: "A richer gravy to go with the Gujarati dishes, like paneer kadhai or paneer tikka masala.",
  },
  {
    id: "rotli",
    name: "Fulka roti & puri",
    nameGu: "રોટલી અને પૂરી",
    category: "Breads",
    description: "Fulka roti and puri at every meal. Methi thepla at lunch, biscuit bhakhri at dinner.",
  },
  {
    id: "rice",
    name: "Rice & khichdi",
    nameGu: "ભાત અને ખીચડી",
    category: "Rice",
    description: "Steamed rice for the dal, khichdi for the kadhi.",
  },
  {
    id: "farsan",
    name: "Farsan",
    nameGu: "ફરસાણ",
    category: "Farsan",
    description: "Two farsans a day: one fried, one steamed. Samosa with khaman, for example.",
  },
  {
    id: "papad",
    name: "Papad",
    nameGu: "પાપડ",
    category: "On the side",
    description: "Thin and crisp.",
  },
  {
    id: "salad",
    name: "Salad",
    nameGu: "સલાડ",
    category: "On the side",
    description: "Fresh-cut salad at the edge of the plate.",
  },
  {
    id: "pickle",
    name: "Pickle & chatni",
    nameGu: "અથાણું અને ચટણી",
    category: "On the side",
    description: "Something sharp and something green to cut through it all.",
  },
  {
    id: "chaas",
    name: "Buttermilk",
    nameGu: "છાશ",
    category: "Drink",
    description: "Chaas, served with the meal. Special pan mukhvas comes at the end.",
  },
];
