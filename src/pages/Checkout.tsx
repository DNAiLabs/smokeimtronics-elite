import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Lock, CreditCard } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import AgeGate from "@/components/AgeGate";
import CartDrawer from "@/components/CartDrawer";
import { useCartStore } from "@/stores/cartStore";

const Field = ({
  label,
  ...rest
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) => (
  <label className="block">
    <span className="block text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-2">
      {label}
    </span>
    <input
      {...rest}
      className="w-full rounded-lg border border-border bg-background/40 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
    />
  </label>
);

const CheckoutPage = () => {
  const { items, subtotal, clearCart } = useCartStore();
  const navigate = useNavigate();
  const [processing, setProcessing] = useState(false);

  const sub = subtotal();
  const shipping = sub > 150 || sub === 0 ? 0 : 14;
  const tax = +(sub * 0.0875).toFixed(2);
  const total = sub + shipping + tax;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    setProcessing(true);
    setTimeout(() => {
      const orderId = "SMK-" + Math.random().toString(36).slice(2, 8).toUpperCase();
      clearCart();
      navigate(`/order/${orderId}`, { state: { total } });
    }, 1400);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <AgeGate />
      <Navigation />
      <CartDrawer />

      <main className="pt-28 md:pt-32 pb-32 md:pb-24">
        <div className="mx-auto max-w-6xl px-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-muted-foreground hover:text-foreground transition-colors mb-10"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Continue browsing
          </Link>

          <div className="mb-12">
            <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground mb-3">
              Secure Checkout
            </p>
            <h1 className="font-display text-4xl md:text-6xl font-light leading-tight">
              Final <span className="italic font-extralight">review</span>.
            </h1>
          </div>

          {items.length === 0 ? (
            <div className="glass rounded-2xl p-12 text-center">
              <p className="font-display text-2xl mb-3">Your cart is empty.</p>
              <p className="text-sm text-muted-foreground mb-8">
                Add something exceptional before checking out.
              </p>
              <Link
                to="/"
                className="inline-flex items-center gap-2 rounded-full bg-foreground text-background px-6 py-3 text-xs uppercase tracking-widest"
              >
                Browse products
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid lg:grid-cols-[1fr_420px] gap-10 lg:gap-16">
              {/* Forms */}
              <div className="space-y-10">
                <section>
                  <h2 className="font-display text-xl mb-5">Contact</h2>
                  <div className="grid grid-cols-1 gap-4">
                    <Field label="Email" type="email" required placeholder="you@domain.com" />
                    <Field label="Phone (optional)" type="tel" placeholder="(555) 555-5555" />
                  </div>
                </section>

                <section>
                  <h2 className="font-display text-xl mb-5">Shipping</h2>
                  <div className="grid grid-cols-2 gap-4">
                    <Field label="First name" required />
                    <Field label="Last name" required />
                    <div className="col-span-2"><Field label="Address" required /></div>
                    <div className="col-span-2"><Field label="Apt / Suite (optional)" /></div>
                    <Field label="City" required />
                    <Field label="State" required />
                    <Field label="ZIP code" required />
                    <Field label="Country" defaultValue="United States" required />
                  </div>
                </section>

                <section>
                  <h2 className="font-display text-xl mb-5 flex items-center gap-2">
                    Payment <Lock className="h-3.5 w-3.5 text-muted-foreground" />
                  </h2>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2"><Field label="Card number" placeholder="4242 4242 4242 4242" required /></div>
                    <Field label="Expiry" placeholder="MM / YY" required />
                    <Field label="CVC" placeholder="123" required />
                    <div className="col-span-2"><Field label="Name on card" required /></div>
                  </div>
                  <p className="mt-4 text-[11px] text-muted-foreground flex items-center gap-1.5">
                    <Lock className="h-3 w-3" /> Demo checkout — no real payment is processed.
                  </p>
                </section>

                <button
                  type="submit"
                  disabled={processing}
                  className="w-full rounded-full bg-ember px-6 py-4 text-sm font-medium text-primary-foreground transition-all hover:shadow-[var(--shadow-ember)] disabled:opacity-60 inline-flex items-center justify-center gap-2"
                >
                  <CreditCard className="h-4 w-4" />
                  {processing ? "Processing…" : `Pay $${total.toLocaleString(undefined, { minimumFractionDigits: 2 })}`}
                </button>
              </div>

              {/* Summary */}
              <aside className="lg:sticky lg:top-32 h-fit">
                <div className="glass rounded-2xl p-6 space-y-5">
                  <h2 className="font-display text-xl">Order summary</h2>
                  <ul className="divide-y divide-border/50">
                    {items.map((i) => (
                      <li key={i.id} className="flex gap-3 py-3">
                        <div className="relative h-16 w-16 overflow-hidden rounded-lg bg-secondary flex-shrink-0">
                          <img src={i.image} alt={i.name} className="h-full w-full object-cover" />
                          <span className="absolute -top-1 -right-1 h-5 w-5 grid place-items-center rounded-full bg-ember text-[10px] font-semibold text-primary-foreground">
                            {i.quantity}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium line-clamp-2">{i.name}</p>
                        </div>
                        <p className="text-sm font-display font-semibold tabular-nums">
                          ${(i.price * i.quantity).toLocaleString()}
                        </p>
                      </li>
                    ))}
                  </ul>

                  <div className="space-y-2 pt-3 border-t border-border/50 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span className="tabular-nums">${sub.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Shipping</span>
                      <span className="tabular-nums">{shipping === 0 ? "Free" : `$${shipping}`}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Tax</span>
                      <span className="tabular-nums">${tax.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-baseline pt-3 border-t border-border/50">
                      <span className="font-display text-base">Total</span>
                      <span className="font-display text-2xl font-semibold tabular-nums">
                        ${total.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                      </span>
                    </div>
                  </div>
                </div>
              </aside>
            </form>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default CheckoutPage;
