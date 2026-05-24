import { Plus, Cpu, Gem } from "lucide-react";
import { Link } from "react-router-dom";
import { Product } from "@/data/products";
import { useCartStore } from "@/stores/cartStore";
import { toast } from "sonner";

export type { Product };

const ProductCard = ({ product }: { product: Product }) => {
  const isTech = product.category === "tech";
  const addItem = useCartStore((s) => s.addItem);

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    });
    toast.success(`${product.name} added to cart`);
  };

  return (
    <Link
      to={`/product/${product.id}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl glass transition-all duration-500 hover:-translate-y-1 hover:shadow-[var(--shadow-deep)]"
    >
      <div className="relative aspect-square overflow-hidden bg-secondary">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          width={800}
          height={800}
          className="h-full w-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {product.badge && (
          <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-ember px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary-foreground">
            {product.badge}
          </span>
        )}

        <button
          onClick={handleAdd}
          aria-label={`Add ${product.name} to cart`}
          className="absolute bottom-3 right-3 grid h-10 w-10 place-items-center rounded-full glass-strong text-foreground translate-y-2 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 hover:bg-ember hover:text-primary-foreground"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-1.5 mb-2">
          {isTech ? (
            <Cpu className="h-3 w-3 text-primary" />
          ) : (
            <Gem className="h-3 w-3 text-primary" />
          )}
          <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            {isTech ? "Gadget Vault" : product.artist || "Glass Gallery"}
          </span>
        </div>

        <h3 className="font-display text-lg font-medium leading-snug mb-3">{product.name}</h3>

        {product.specs && product.specs.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {product.specs.map((s) => (
              <span
                key={s}
                className="rounded-full border border-border/80 bg-background/40 px-2 py-0.5 text-[10px] font-medium text-muted-foreground"
              >
                {s}
              </span>
            ))}
          </div>
        )}

        <div className="mt-auto flex items-end justify-between pt-2">
          <span className="font-display text-xl font-semibold tabular-nums">
            ${product.price.toLocaleString()}
          </span>
          <span className="text-[10px] uppercase tracking-widest text-muted-foreground">
            {isTech ? "In stock" : "1 of 1"}
          </span>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
