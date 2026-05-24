import { FlaskConical, Sparkles, Wrench, Mail } from "lucide-react";
import AgeGate from "@/components/AgeGate";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import labBg from "@/assets/lab-bg.jpg";

const phases = [
  { n: "01", t: "Concept", d: "Sketch, simulate, debate. Every original begins as a question." },
  { n: "02", t: "Prototype", d: "CNC, 3D print, hand-blow. Tactile iteration over weeks, not minutes." },
  { n: "03", t: "Tune", d: "Heat curves, draw resistance, haptics. Tuned by humans, validated by data." },
  { n: "04", t: "Release", d: "Limited drops. Numbered. Signed. Yours." },
];

const Lab = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <AgeGate />
      <Navigation />
      <CartDrawer />


      <main>
        {/* Hero */}
        <section className="relative min-h-[80svh] overflow-hidden">
          <img src={labBg} alt="" loading="lazy" width={1600} height={900} className="absolute inset-0 h-full w-full object-cover opacity-70" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />
          <div className="pointer-events-none absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 rounded-full bg-primary/15 blur-[120px]" />

          <div className="relative mx-auto max-w-5xl px-6 pt-40 pb-20 text-center">
            <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 mb-8">
              <FlaskConical className="h-3.5 w-3.5 text-primary" />
              <span className="text-[10px] uppercase tracking-[0.3em]">The Lab — Coming Soon</span>
            </div>
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-light leading-[0.95] tracking-tight animate-fade-up">
              Smokeimtronics
              <span className="block text-ember font-semibold">Originals.</span>
            </h1>
            <p className="mx-auto mt-8 max-w-xl text-base md:text-lg text-muted-foreground leading-relaxed animate-fade-up [animation-delay:200ms]">
              Custom-engineered devices and one-of-one glass, built in-house. A workshop where firmware meets fire.
            </p>
          </div>
        </section>

        {/* Process */}
        <section className="relative py-24 md:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mb-16 max-w-2xl">
              <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground mb-3">The Process</p>
              <h2 className="font-display text-4xl md:text-5xl font-light leading-tight">
                Four phases. Zero shortcuts.
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {phases.map((p, i) => (
                <div
                  key={p.n}
                  className="group relative rounded-2xl glass p-7 transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-deep)]"
                  style={{ animationDelay: `${i * 80}ms` }}
                >
                  <div className="mb-6 flex items-center justify-between">
                    <span className="font-display text-xs text-muted-foreground tabular-nums">{p.n}</span>
                    <Sparkles className="h-3.5 w-3.5 text-primary opacity-60 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <h3 className="font-display text-2xl font-medium mb-3">{p.t}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{p.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Commission */}
        <section className="relative py-24 md:py-32">
          <div className="mx-auto max-w-4xl px-6">
            <div className="relative overflow-hidden rounded-3xl glass-strong p-10 md:p-16 text-center grain">
              <div className="pointer-events-none absolute -top-32 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-primary/25 blur-3xl" />
              <div className="relative">
                <div className="mx-auto mb-6 grid h-12 w-12 place-items-center rounded-full bg-ember">
                  <Wrench className="h-5 w-5 text-primary-foreground" />
                </div>
                <h2 className="font-display text-3xl md:text-5xl font-light leading-tight max-w-xl mx-auto">
                  Commission a one-of-one.
                </h2>
                <p className="mx-auto mt-5 max-w-md text-sm md:text-base text-muted-foreground leading-relaxed">
                  We accept a handful of private commissions each quarter. Tell us what you've been imagining.
                </p>
                <button className="group mt-8 inline-flex items-center gap-3 rounded-full bg-ember px-7 py-3.5 text-sm font-medium text-primary-foreground transition-all hover:scale-[1.03] hover:shadow-[var(--shadow-ember)]">
                  <Mail className="h-4 w-4" />
                  Request access
                </button>
                <p className="mt-6 text-[10px] uppercase tracking-[0.3em] text-muted-foreground/70">
                  Currently · 3 of 12 spots open · Q3 2026
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Lab;
