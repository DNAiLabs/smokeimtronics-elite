import { Link, useLocation, useParams } from "react-router-dom";
import { CheckCircle2, ArrowRight, Mail } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import AgeGate from "@/components/AgeGate";
import CartDrawer from "@/components/CartDrawer";

const OrderConfirmation = () => {
  const { orderId } = useParams();
  const { state } = useLocation() as { state?: { total?: number } };
  const total = state?.total;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <AgeGate />
      <Navigation />
      <CartDrawer />

      <main className="pt-32 md:pt-40 pb-32">
        <div className="mx-auto max-w-2xl px-6 text-center">
          <div className="mx-auto mb-8 grid h-16 w-16 place-items-center rounded-full bg-ember/20 border border-ember/40">
            <CheckCircle2 className="h-7 w-7 text-ember" />
          </div>

          <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground mb-4">
            Order confirmed
          </p>
          <h1 className="font-display text-4xl md:text-6xl font-light leading-tight mb-6">
            Thank you.
          </h1>
          <p className="text-base md:text-lg text-muted-foreground max-w-md mx-auto mb-10">
            Your order has been received. A confirmation has been queued to your inbox.
          </p>

          <div className="glass rounded-2xl p-6 md:p-8 text-left space-y-4 mb-10">
            <div className="flex justify-between items-baseline">
              <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                Order number
              </span>
              <span className="font-display text-lg font-semibold tabular-nums">
                #{orderId}
              </span>
            </div>
            {total !== undefined && (
              <div className="flex justify-between items-baseline pt-4 border-t border-border/50">
                <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                  Total charged
                </span>
                <span className="font-display text-2xl font-semibold tabular-nums">
                  ${total.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </span>
              </div>
            )}
            <div className="flex items-center gap-2 text-xs text-muted-foreground pt-2">
              <Mail className="h-3.5 w-3.5" />
              You'll receive a tracking number once your order ships.
            </div>
          </div>

          <Link
            to="/"
            className="group inline-flex items-center gap-2 rounded-full bg-foreground text-background px-7 py-3.5 text-sm font-medium transition-all hover:scale-[1.03]"
          >
            Continue browsing
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default OrderConfirmation;
