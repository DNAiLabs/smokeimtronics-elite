import { useState } from "react";
import ProductCard, { Product } from "./ProductCard";
import erig1 from "@/assets/product-erig-1.jpg";
import erig2 from "@/assets/product-erig-2.jpg";
import glass1 from "@/assets/product-glass-1.jpg";
import glass2 from "@/assets/product-glass-2.jpg";

const products: Product[] = [
  {
    id: "ember-one",
    name: "Ember One Flagship E-Rig",
    category: "tech",
    price: 429,
    image: erig1,
    specs: ["Ceramic Core", "BLE 5.3", "OTA Updates", "8h Battery"],
    badge: "New",
  },
  {
    id: "iridis",
    name: "Iridis Heady Beaker",
    category: "art",
    price: 1280,
    image: glass1,
    artist: "by N. Halcyon",
  },
  {
    id: "node-mini",
    name: "Node Mini Portable",
    category: "tech",
    price: 219,
    image: erig2,
    specs: ["Pocket-Size", "USB-C", "3 Heat Profiles"],
  },
  {
    id: "verdant",
    name: "Verdant Bubbler",
    category: "art",
    price: 540,
    image: glass2,
    artist: "by K. Mori",
    badge: "Limited",
  },
  {
    id: "ember-one-noir",
    name: "Ember One — Noir Edition",
    category: "tech",
    price: 489,
    image: erig1,
    specs: ["Ceramic", "Haptics", "Onyx Finish"],
    badge: "Limited",
  },
  {
    id: "iridis-mini",
    name: "Iridis Studio Mini",
    category: "art",
    price: 760,
    image: glass1,
    artist: "by N. Halcyon",
  },
];

const filters = [
  { id: "all", label: "All" },
  { id: "tech", label: "Gadget Vault" },
  { id: "art", label: "Glass Gallery" },
] as const;

const ProductGrid = () => {
  const [active, setActive] = useState<typeof filters[number]["id"]>("all");
  const visible = active === "all" ? products : products.filter((p) => p.category === active);

  return (
    <section id="products" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-12">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground mb-3">The Collection</p>
            <h2 className="font-display text-4xl md:text-6xl font-light leading-tight max-w-xl">
              Curated, never <span className="italic font-extralight">cluttered</span>.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f.id}
                onClick={() => setActive(f.id)}
                className={`rounded-full px-5 py-2.5 text-xs font-medium uppercase tracking-wider transition-all ${
                  active === f.id
                    ? "bg-foreground text-background"
                    : "border border-border text-muted-foreground hover:text-foreground hover:border-foreground/30"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {visible.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;
