import { Link } from "react-router-dom";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { useCartStore } from "@/stores/cartStore";
import { Minus, Plus, X, ShoppingBag, ArrowRight } from "lucide-react";

const CartDrawer = () => {
  const { items, isOpen, closeCart, updateQuantity, removeItem, subtotal } =
    useCartStore();

  return (
    <Sheet open={isOpen} onOpenChange={(o) => !o && closeCart()}>
      <SheetContent
        side="right"
        className="w-full sm:max-w-md flex flex-col bg-background border-border p-0"
      >
        <SheetHeader className="px-6 py-5 border-b border-border">
          <SheetTitle className="font-display text-2xl font-light tracking-tight">
            Your Cart
            <span className="ml-2 text-xs uppercase tracking-[0.3em] text-muted-foreground">
              {items.length} {items.length === 1 ? "item" : "items"}
            </span>
          </SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center px-6">
            <div className="grid h-16 w-16 place-items-center rounded-full bg-secondary mb-6">
              <ShoppingBag className="h-6 w-6 text-muted-foreground" />
            </div>
            <p className="font-display text-xl mb-2">Your cart is empty.</p>
            <p className="text-sm text-muted-foreground mb-8">
              Curated objects. None selected yet.
            </p>
            <button
              onClick={closeCart}
              className="rounded-full bg-foreground text-background px-6 py-3 text-xs uppercase tracking-widest"
            >
              Continue browsing
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-4">
              <ul className="divide-y divide-border/60">
                {items.map((item) => (
                  <li key={item.id} className="flex gap-4 py-5">
                    <Link
                      to={`/product/${item.id}`}
                      onClick={closeCart}
                      className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg bg-secondary"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />
                    </Link>
                    <div className="flex-1 min-w-0 flex flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          to={`/product/${item.id}`}
                          onClick={closeCart}
                          className="font-display text-sm leading-snug hover:text-ember transition-colors line-clamp-2"
                        >
                          {item.name}
                        </Link>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-muted-foreground hover:text-foreground p-1 -m-1"
                          aria-label="Remove item"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <div className="mt-auto flex items-center justify-between pt-2">
                        <div className="flex items-center gap-1 rounded-full border border-border">
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity - 1)
                            }
                            className="grid h-7 w-7 place-items-center text-muted-foreground hover:text-foreground"
                            aria-label="Decrease"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-6 text-center text-xs tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity + 1)
                            }
                            className="grid h-7 w-7 place-items-center text-muted-foreground hover:text-foreground"
                            aria-label="Increase"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <span className="font-display text-sm font-semibold tabular-nums">
                          ${(item.price * item.quantity).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-border px-6 py-5 space-y-4 bg-background/95 backdrop-blur">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-display text-lg font-semibold tabular-nums">
                  ${subtotal().toLocaleString()}
                </span>
              </div>
              <p className="text-[11px] text-muted-foreground uppercase tracking-wider">
                Shipping & taxes calculated at checkout
              </p>
              <Link
                to="/checkout"
                onClick={closeCart}
                className="group flex items-center justify-center gap-2 rounded-full bg-ember px-6 py-4 text-sm font-medium text-primary-foreground transition-all hover:shadow-[var(--shadow-ember)]"
              >
                Checkout
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
};

export default CartDrawer;
