export type MenuCategory = "Coffee" | "Matcha" | "Others" | "Tea" | "Baked Goods";

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  price: string;
  detail?: string;
  note?: string;
}

export interface CategoryMeta {
  roman: string;
  category: MenuCategory;
  priceHeader?: string;
  addons?: ReadonlyArray<{ label: string; price: string }>;
}

export const CAFE_INFO = {
  brand: "st·ll",
  fullName: "Still Cafe",
  heroEyebrow: "Pause to Savour each sip",
  heroTitle: "Still Cafe",
  heroSubtitle: "Our small but curated menu of drinks and daily baked goods.",
  storyEyebrow: "DRINKS & BAKES",
  storyStatement:
    "Pause to savour each sip. From our small but curated menu of coffee, ceremonial matcha, and soothing teas to freshly toasted bagels and scones.",
  location: "#01-1159, 421 Ang Mo Kio Avenue 10, Singapore 560421",
  hours: [
    { days: "Mon – Wed & Fri", time: "10:30 – 17:00" },
    { days: "Sat", time: "09:30 – 16:30" },
    { days: "Sun", time: "12:30 – 17:00" },
    { days: "Thu", time: "Closed" },
  ],
  pickupNote: "Average prep time 8–12 mins. Self-pickup at the front counter.",
  // Replace with your live WhatsApp number (digits only, with country code, no '+')
  whatsappNumber: "6592727997",
  defaultOrderMessage: "Hi Still Cafe! I'd like to place a pickup order:",
} as const;

export function buildWhatsAppUrl(customMessage?: string): string {
  const text = customMessage ?? CAFE_INFO.defaultOrderMessage;
  return `https://wa.me/${CAFE_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export const HERO_MEDIA = {
  videoSrc: `${import.meta.env.BASE_URL}media/matcha-hero.mp4`,
  posterSrc: `${import.meta.env.BASE_URL}media/matcha-poster.jpg`,
  heroPaperSrc: `${import.meta.env.BASE_URL}media/hero-paper.jpg`,
  frameLeftSrc: `${import.meta.env.BASE_URL}media/hero-frame-left.png`,
  frameRightSrc: `${import.meta.env.BASE_URL}media/hero-frame-right.png`,
  menuPaperSrc: `${import.meta.env.BASE_URL}media/menu-paper.png`,
} as const;

export const STORY_HIGHLIGHTS = [
  { value: "Coffee & Matcha", label: "Curated Drinks" },
  { value: "Hot & Iced", label: "Crafted to Order" },
  { value: "Baked Goods", label: "Bagels, Scones & Cookies" },
] as const;

export const MENU_CATEGORIES: ReadonlyArray<"All" | MenuCategory> = [
  "All",
  "Coffee",
  "Matcha",
  "Others",
  "Tea",
  "Baked Goods",
];

export const CATEGORY_GROUPS: ReadonlyArray<CategoryMeta> = [
  {
    roman: "I.",
    category: "Coffee",
    priceHeader: "h / c",
    addons: [{ label: "Additional Espresso shot", price: "+1" }],
  },
  {
    roman: "II.",
    category: "Matcha",
    priceHeader: "h / c",
  },
  {
    roman: "III.",
    category: "Others",
    priceHeader: "h / c",
    addons: [{ label: "Oat milk", price: "+1" }],
  },
  {
    roman: "IV.",
    category: "Tea",
  },
  {
    roman: "V.",
    category: "Baked Goods",
    addons: [
      { label: "Butter", price: "+0.5" },
      { label: "Cream Cheese", price: "+1" },
    ],
  },
];

export const MENU_ITEMS: ReadonlyArray<MenuItem> = [
  // I. Coffee
  {
    id: "espresso-double",
    name: "Espresso (double)",
    category: "Coffee",
    price: "3.5",
  },
  {
    id: "black",
    name: "Black",
    category: "Coffee",
    detail: "brazil / ethiopia guji",
    price: "4.5 / 5.5",
  },
  {
    id: "piccolo",
    name: "Piccolo",
    category: "Coffee",
    price: "5",
  },
  {
    id: "white",
    name: "White",
    category: "Coffee",
    price: "5.5 / 6.5",
  },
  {
    id: "dirty",
    name: "Dirty",
    category: "Coffee",
    detail: "iced",
    price: "5.5",
  },
  {
    id: "mocha",
    name: "Mocha",
    category: "Coffee",
    price: "6 / 7",
  },

  // II. Matcha
  {
    id: "matcha-latte",
    name: "Matcha Latte",
    category: "Matcha",
    price: "6.5 / 7.5",
  },
  {
    id: "dirty-matcha",
    name: "Dirty Matcha",
    category: "Matcha",
    price: "7 / 8",
  },
  {
    id: "iced-earl-grey-matcha-latte",
    name: "Iced Earl Grey Matcha Latte",
    category: "Matcha",
    detail: "iced",
    price: "7.5",
  },
  {
    id: "iced-matcha-coconut-water",
    name: "Iced Matcha Coconut Water",
    category: "Matcha",
    detail: "iced",
    price: "7.5",
  },

  // III. Others
  {
    id: "chocolate",
    name: "Chocolate",
    category: "Others",
    price: "6.5 / 7.5",
  },
  {
    id: "babyccino",
    name: "Babyccino",
    category: "Others",
    price: "2.5",
  },

  // IV. Tea
  {
    id: "english-breakfast",
    name: "English Breakfast",
    category: "Tea",
    detail: "black tea",
    price: "4.5",
  },
  {
    id: "lychee-fiesta",
    name: "Lychee Fiesta",
    category: "Tea",
    detail: "green tea",
    price: "4.5",
  },
  {
    id: "anti-stress",
    name: "Anti-Stress",
    category: "Tea",
    detail: "caffeine-free",
    price: "4.5",
  },

  // V. Baked Goods
  {
    id: "sesame-bagel",
    name: "Sesame Bagel",
    category: "Baked Goods",
    price: "4.5",
  },
  {
    id: "cheddar-cheese-bagel",
    name: "Cheddar Cheese Bagel",
    category: "Baked Goods",
    price: "4.5",
  },
  {
    id: "cinnamon-cranberry-bagel",
    name: "Cinnamon Cranberry Bagel",
    category: "Baked Goods",
    price: "4.5",
  },
  {
    id: "mini-cranberry-scone",
    name: "Mini Cranberry Scone",
    category: "Baked Goods",
    price: "2.5",
  },
  {
    id: "mini-dark-chocolate-scone",
    name: "Mini Dark Chocolate Scone",
    category: "Baked Goods",
    price: "2.5",
  },
  {
    id: "orenji-dark-chocolate-cookie",
    name: "Orenji Dark Chocolate Cookie",
    category: "Baked Goods",
    price: "4",
  },
];
