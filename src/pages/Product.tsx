import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Cpu, Gem, Minus, Plus, ShieldCheck, Truck, RotateCcw } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import AgeGate from "@/components/AgeGate";
import CartDrawer from "@/components/CartDrawer";
import { getProduct, products } from "@/data/products";
import { useCartStore } from "@/stores/cartStore";
import { toast } from "sonner";

const ProductPage = () => {
  const { id } = useParams();
  const product = id ? getProduct(id) : undefined;
  const addItem = useCartStore((s) => s.addItem);
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);

  if (!product) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <AgeGate />
        <Navigation />
        <CartDrawer />
        <main className="mx-auto max-w-7xl px-6 pt-40 pb-32 text-center">
          <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground mb-6">
            404 · Not Found
          </p>
          <h1 className="font-display text-5xl md:text-7xl font-light mb-8">
            Product not found.
          </h1>
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-foreground text-background px-6 py-3 text-xs uppercase tracking-widest"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back home
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const isTech = product.category === "tech";
  const gallery = product.gallery ?? [product.image];
  const related = products.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 3);

  const handleAdd = () => {
    addItem(
      { id: product.id, name: product.name, price: product.price, image: product.image },
      qty
    );
    toast.success(`${product.name} added to cart`, {
      description: `Qty ${qty} · $${(product.price * qty).toLocaleString()}`,
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <AgeGate />
      <Navigation />
      <CartDrawer />

      <main className="pt-28 md:pt-32 pb-32 md:pb-24">
        <div className="mx-auto max-w-7xl px-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-muted-foreground hover:text-foreground transition-colors mb-10"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back
          </Link>

          <div className="grid md:grid-cols-2 gap-10 lg:gap-16">
            {/* Gallery */}
            <div className="space-y-4">
              <div className="relative aspect-square overflow-hidden rounded-2xl glass">
                <img
                  src={gallery[activeImg]}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
                {product.badge && (
                  <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-ember px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-primary-foreground">
                    {product.badge}
                  </span>
                )}
              </div>
              {gallery.length > 1 && (
                <div className="flex gap-3">
                  {gallery.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImg(i)}
                      className={`h-20 w-20 overflow-hidden rounded-lg border-2 transition-all ${
                        activeImg === i ? "border-ember" : "border-border/50 opacity-60 hover:opacity-100"
                      }`}
                    >
                      <img src={img} alt="" className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Detail */}
            <div className="flex flex-col">
              <div className="flex items-center gap-2 mb-4">
                {isTech ? <Cpu className="h-3.5 w-3.5 text-primary" /> : <Gem className="h-3.5 w-3.5 text-primary" />}
                <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                  {isTech ? "Gadget Vault" : product.artist || "Glass Gallery"}
                </span>
              </div>

              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-light leading-[1.05] tracking-tight mb-4">
                {product.name}
              </h1>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-6">
                {product.tagline}
              </p>

              <div className="flex items-baseline gap-3 mb-8">
                <span className="font-display text-3xl md:text-4xl font-semibold tabular-nums">
                  ${product.price.toLocaleString()}
                </span>
                <span className="text-xs uppercase tracking-widest text-muted-foreground">
                  {product.inStock ? "In stock" : "Sold out"}
                </span>
              </div>

              {product.specs && (
                <div className="flex flex-wrap gap-2 mb-8">
                  {product.specs.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-border bg-background/40 px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-muted-foreground"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              )}

              {/* Qty + Add */}
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center rounded-full border border-border">
                  <button
                    onClick={() => setQty(Math.max(1, qty - 1))}
                    className="grid h-12 w-12 place-items-center text-muted-foreground hover:text-foreground"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-10 text-center font-display tabular-nums">{qty}</span>
                  <button
                    onClick={() => setQty(qty + 1)}
                    className="grid h-12 w-12 place-items-center text-muted-foreground hover:text-foreground"
                    aria-label="Increase quantity"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
                <button
                  onClick={handleAdd}
                  disabled={!product.inStock}
                  className="flex-1 rounded-full bg-ember px-6 py-4 text-sm font-medium text-primary-foreground transition-all hover:shadow-[var(--shadow-ember)] disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Add to Cart · ${(product.price * qty).toLocaleString()}
                </button>
              </div>

              {/* Trust strip */}
              <div className="grid grid-cols-3 gap-3 mb-10 pt-6 border-t border-border/60">
                {[
                  { icon: Truck, label: "Free shipping", sub: "Orders over $150" },
                  { icon: ShieldCheck, label: "Authentic", sub: "Lifetime guarantee" },
                  { icon: RotateCcw, label: "30-day returns", sub: "On unopened items" },
                ].map(({ icon: Icon, label, sub }) => (
                  <div key={label} className="flex flex-col items-start gap-1.5">
                    <Icon className="h-4 w-4 text-primary" />
                    <p className="text-xs font-medium">{label}</p>
                    <p className="text-[10px] uppercase tracking-wider text-muted-foreground">{sub}</p>
                  </div>
                ))}
              </div>

              {/* Description */}
              <div className="mb-8">
                <h2 className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">
                  About
                </h2>
                <p className="text-sm md:text-base leading-relaxed text-foreground/85">
                  {product.description}
                </p>
              </div>

              {/* Details */}
              <div>
                <h2 className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">
                  Technical Details
                </h2>
                <dl className="divide-y divide-border/50">
                  {product.details.map((d) => (
                    <div key={d.label} className="flex justify-between py-3 text-sm">
                      <dt className="text-muted-foreground">{d.label}</dt>
                      <dd className="font-medium tabular-nums">{d.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>

          {/* Related */}
          {related.length > 0 && (
            <div className="mt-32 md:mt-40">
              <div className="flex items-end justify-between mb-10">
                <h2 className="font-display text-3xl md:text-4xl font-light">
                  You may also <span className="italic font-extralight">like</span>.
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {related.map((p) => (
                  <Link
                    key={p.id}
                    to={`/product/${p.id}`}
                    className="group block overflow-hidden rounded-2xl glass"
                  >
                    <div className="aspect-square overflow-hidden bg-secondary">
                      <img
                        src={p.image}
                        alt={p.name}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-5 flex justify-between items-center">
                      <h3 className="font-display text-base">{p.name}</h3>
                      <span className="font-display font-semibold tabular-nums">${p.price.toLocaleString()}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ProductPage;
