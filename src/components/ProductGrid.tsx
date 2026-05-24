import { useState } from "react";
import ProductCard from "./ProductCard";
import { products } from "@/data/products";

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
