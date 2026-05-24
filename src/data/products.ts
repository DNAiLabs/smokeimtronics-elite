import erig1 from "@/assets/product-erig-1.jpg";
import erig2 from "@/assets/product-erig-2.jpg";
import glass1 from "@/assets/product-glass-1.jpg";
import glass2 from "@/assets/product-glass-2.jpg";

export type Product = {
  id: string;
  name: string;
  category: "tech" | "art";
  price: number;
  image: string;
  gallery?: string[];
  specs?: string[];
  artist?: string;
  badge?: string;
  tagline: string;
  description: string;
  details: { label: string; value: string }[];
  inStock: boolean;
};

export const products: Product[] = [
  {
    id: "ember-one",
    name: "Ember One Flagship E-Rig",
    category: "tech",
    price: 429,
    image: erig1,
    gallery: [erig1, erig2],
    specs: ["Ceramic Core", "BLE 5.3", "OTA Updates", "8h Battery"],
    badge: "New",
    tagline: "Precision-engineered. Hand-tuned. Studio-grade.",
    description:
      "The Ember One is our flagship electronic rig — a ceramic-core combustion chamber paired with adaptive heat profiling and a sculpted aluminum chassis. Built for the modern connoisseur who refuses to compromise between performance and form.",
    details: [
      { label: "Heat-up", value: "0.6 seconds" },
      { label: "Battery", value: "8 hours / USB-C PD" },
      { label: "Connectivity", value: "Bluetooth 5.3, OTA" },
      { label: "Material", value: "Anodized aluminum, ceramic" },
      { label: "Warranty", value: "2 years" },
    ],
    inStock: true,
  },
  {
    id: "iridis",
    name: "Iridis Heady Beaker",
    category: "art",
    price: 1280,
    image: glass1,
    gallery: [glass1, glass2],
    artist: "by N. Halcyon",
    tagline: "One-of-one. Signed. Sculpted in fire.",
    description:
      "A signed, one-of-one heady beaker from glass artist N. Halcyon. Iridescent fume work with a sculpted perc and matching slide. Each piece ships with a certificate of authenticity.",
    details: [
      { label: "Height", value: '13"' },
      { label: "Joint", value: "14mm female" },
      { label: "Artist", value: "N. Halcyon" },
      { label: "Edition", value: "1 of 1" },
    ],
    inStock: true,
  },
  {
    id: "node-mini",
    name: "Node Mini Portable",
    category: "tech",
    price: 219,
    image: erig2,
    gallery: [erig2, erig1],
    specs: ["Pocket-Size", "USB-C", "3 Heat Profiles"],
    tagline: "Pocketable power. No compromise.",
    description:
      "Node Mini brings the Ember Core down to pocket scale. Three configurable heat profiles, magnetic-mount chamber, and a battery that lasts the weekend.",
    details: [
      { label: "Battery", value: "3.5 hours" },
      { label: "Charging", value: "USB-C, 30 min full" },
      { label: "Profiles", value: "3 customizable" },
      { label: "Weight", value: "180g" },
    ],
    inStock: true,
  },
  {
    id: "verdant",
    name: "Verdant Bubbler",
    category: "art",
    price: 540,
    image: glass2,
    gallery: [glass2, glass1],
    artist: "by K. Mori",
    badge: "Limited",
    tagline: "Hand-blown. Numbered. Limited run.",
    description:
      "A limited-run hand-bubbler from K. Mori. Translucent green sculpting with brass-finish accents. Numbered edition of 24.",
    details: [
      { label: "Height", value: '6.5"' },
      { label: "Joint", value: "10mm" },
      { label: "Artist", value: "K. Mori" },
      { label: "Edition", value: "24 pieces worldwide" },
    ],
    inStock: true,
  },
  {
    id: "ember-one-noir",
    name: "Ember One — Noir Edition",
    category: "tech",
    price: 489,
    image: erig1,
    gallery: [erig1, erig2],
    specs: ["Ceramic", "Haptics", "Onyx Finish"],
    badge: "Limited",
    tagline: "All-black everything.",
    description:
      "The Ember One in a stealth onyx finish, with redesigned haptic feedback and a matte-black ceramic chamber. Limited to 500 numbered units.",
    details: [
      { label: "Finish", value: "Matte onyx PVD" },
      { label: "Edition", value: "500 numbered" },
      { label: "Battery", value: "8 hours" },
      { label: "Connectivity", value: "Bluetooth 5.3, OTA" },
    ],
    inStock: true,
  },
  {
    id: "iridis-mini",
    name: "Iridis Studio Mini",
    category: "art",
    price: 760,
    image: glass1,
    gallery: [glass1, glass2],
    artist: "by N. Halcyon",
    tagline: "Studio piece. Travel scale.",
    description:
      "A traveler-scale companion to the Iridis flagship. Same hand-pulled fume work, sized for the road.",
    details: [
      { label: "Height", value: '7"' },
      { label: "Joint", value: "10mm" },
      { label: "Artist", value: "N. Halcyon" },
      { label: "Edition", value: "1 of 1" },
    ],
    inStock: true,
  },
];

export const getProduct = (id: string) => products.find((p) => p.id === id);
