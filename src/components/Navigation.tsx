import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, Cpu, Gem, FlaskConical, ShoppingBag, Menu, X, Search, User } from "lucide-react";
import { useCartStore } from "@/stores/cartStore";

type NavItem = { to?: string; label: string; icon: typeof Home; action?: "cart" };

const navItems: NavItem[] = [
  { to: "/", label: "Home", icon: Home },
  { to: "/#vault", label: "Vault", icon: Cpu },
  { to: "/#gallery", label: "Gallery", icon: Gem },
  { to: "/lab", label: "The Lab", icon: FlaskConical },
  { action: "cart", label: "Cart", icon: ShoppingBag },
];

const Navigation = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname, hash } = useLocation();
  const openCart = useCartStore((s) => s.openCart);
  const cartCount = useCartStore((s) => s.items.reduce((n, i) => n + i.quantity, 0));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [pathname, hash]);

  return (
    <>
      {/* Desktop top bar */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 hidden md:block transition-all duration-500 ${
          scrolled ? "py-3" : "py-5"
        }`}
      >
        <div className={`mx-auto max-w-7xl px-6 transition-all`}>
          <div
            className={`flex items-center justify-between rounded-full px-6 py-3 transition-all ${
              scrolled ? "glass-strong" : ""
            }`}
          >
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="relative h-7 w-7">
                <div className="absolute inset-0 rounded-full bg-ember opacity-90 group-hover:animate-ember-pulse" />
                <div className="absolute inset-[3px] rounded-full bg-background" />
                <div className="absolute inset-[7px] rounded-full bg-ember" />
              </div>
              <span className="font-display text-lg font-semibold tracking-tight">
                smokeim<span className="text-ember">tronics</span>
              </span>
            </Link>

            <div className="flex items-center gap-2">
              <button className="grid h-10 w-10 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground">
                <Search className="h-4 w-4" />
              </button>
              <button className="grid h-10 w-10 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground">
                <User className="h-4 w-4" />
              </button>
              <button onClick={openCart} aria-label="Open cart" className="grid h-10 w-10 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground relative">
                <ShoppingBag className="h-4 w-4" />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 grid place-items-center rounded-full bg-ember text-[10px] font-semibold text-primary-foreground tabular-nums">
                    {cartCount}
                  </span>
                )}
              </button>
              <button
                onClick={() => setMenuOpen(true)}
                aria-label="Open menu"
                className="ml-1 grid h-10 w-10 place-items-center rounded-full bg-secondary text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                <Menu className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile top bar */}
      <header className="fixed top-0 left-0 right-0 z-50 md:hidden glass-strong">
        <div className="flex items-center justify-between px-5 py-3.5">
          <Link to="/" className="flex items-center gap-2">
            <div className="relative h-6 w-6">
              <div className="absolute inset-0 rounded-full bg-ember" />
              <div className="absolute inset-[2px] rounded-full bg-background" />
              <div className="absolute inset-[5px] rounded-full bg-ember" />
            </div>
            <span className="font-display text-base font-semibold">
              smokeim<span className="text-ember">tronics</span>
            </span>
          </Link>
          <button
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            className="grid h-9 w-9 place-items-center rounded-full bg-secondary"
          >
            <Menu className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* Mobile bottom nav */}
      <nav className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 md:hidden w-[92%] max-w-md">
        <div className="glass-strong rounded-full px-2 py-2 flex items-center justify-around">
          {navItems.map((item) => {
            const { label, icon: Icon, to, action } = item;
            if (action === "cart") {
              return (
                <button
                  key="cart"
                  onClick={openCart}
                  aria-label={label}
                  className="relative grid place-items-center h-11 w-11 rounded-full text-muted-foreground transition-all"
                >
                  <Icon className="h-[18px] w-[18px]" />
                  {cartCount > 0 && (
                    <span className="absolute top-0 right-0 min-w-[16px] h-[16px] px-1 grid place-items-center rounded-full bg-ember text-[9px] font-semibold text-primary-foreground tabular-nums">
                      {cartCount}
                    </span>
                  )}
                </button>
              );
            }
            const path = to!;
            const active = pathname === path.split("#")[0] && (!path.includes("#") || hash === "#" + path.split("#")[1]);
            return (
              <Link
                key={path}
                to={path}
                aria-label={label}
                className={`relative grid place-items-center h-11 w-11 rounded-full transition-all ${
                  active ? "bg-ember text-primary-foreground" : "text-muted-foreground"
                }`}
              >
                <Icon className="h-[18px] w-[18px]" />
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Slide-over menu */}
      <div
        className={`fixed inset-0 z-[60] transition-opacity duration-500 ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className="absolute inset-0 bg-background/80 backdrop-blur-xl"
          onClick={() => setMenuOpen(false)}
        />
        <div
          className={`absolute right-0 top-0 h-full w-full md:w-[420px] glass-strong p-8 md:p-10 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between mb-12">
            <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Menu</span>
            <button
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              className="grid h-10 w-10 place-items-center rounded-full bg-secondary"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <ul className="space-y-1">
            {[
              { to: "/", label: "Home" },
              { to: "/#vault", label: "Gadget Vault" },
              { to: "/#gallery", label: "Glass Gallery" },
              { to: "/#products", label: "Shop All" },
              { to: "/lab", label: "The Lab" },
              { to: "/#journal", label: "Journal" },
              { to: "/#contact", label: "Contact" },
            ].map((item, i) => (
              <li key={item.to + i}>
                <Link
                  to={item.to}
                  className="group flex items-baseline justify-between py-4 border-b border-border/50 transition-colors hover:border-primary/40"
                >
                  <span className="font-display text-3xl md:text-4xl font-light group-hover:text-ember transition-colors">
                    {item.label}
                  </span>
                  <span className="text-xs text-muted-foreground tabular-nums">
                    0{i + 1}
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-12 text-xs text-muted-foreground space-y-1">
            <p>support@smokeimtronics.com</p>
            <p>© 2026 Smokeimtronics — All rights reserved</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navigation;
