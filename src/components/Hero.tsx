import { ArrowRight, Cpu, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import heroImg from "@/assets/hero-erig.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden bg-void grain">
      {/* Atmospheric glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[80vh] w-[80vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-[140px]" />
      <div className="pointer-events-none absolute -bottom-32 left-1/2 h-72 w-[120%] -translate-x-1/2 bg-cinematic" />

      {/* Product image */}
      <div className="absolute inset-0 flex items-center justify-center">
        <img
          src={heroImg}
          alt="Smokeimtronics Ember One flagship e-rig"
          className="h-full w-full object-cover object-center opacity-90 animate-fade-in"
          width={1920}
          height={1080}
        />
      </div>

      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,hsl(var(--background))_85%)]" />

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-between px-6 pb-32 pt-32 md:pb-24 md:pt-36">
        <div className="flex items-center gap-3 animate-fade-up">
          <span className="h-1.5 w-1.5 rounded-full bg-primary animate-ember-pulse" />
          <span className="text-[10px] md:text-xs uppercase tracking-[0.4em] text-muted-foreground">
            New / Flagship Release · Q2 2026
          </span>
        </div>

        <div className="max-w-3xl animate-fade-up [animation-delay:200ms]">
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-light leading-[0.95] tracking-tight">
            Ember
            <span className="block font-semibold text-ember">One.</span>
          </h1>
          <p className="mt-6 max-w-lg text-base md:text-lg text-muted-foreground leading-relaxed">
            A precision-engineered e-rig. Ceramic core. Adaptive heat profiling. Sculpted by hand, tuned by silicon.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <Link to="/product/ember-one" className="group inline-flex items-center gap-3 rounded-full bg-ember px-7 py-3.5 text-sm font-medium text-primary-foreground transition-all hover:scale-[1.03] hover:shadow-[var(--shadow-ember)]">
              Reserve · $429
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a href="#products" className="inline-flex items-center gap-2 rounded-full border border-border bg-background/40 px-7 py-3.5 text-sm font-medium text-foreground backdrop-blur transition-colors hover:border-primary/50">
              Shop the collection
            </a>
          </div>

          {/* Spec strip */}
          <div className="mt-14 flex flex-wrap gap-x-10 gap-y-4 animate-fade-up [animation-delay:500ms]">
            {[
              { icon: Zap, label: "0.6s heat", sub: "Instant ignition" },
              { icon: Cpu, label: "Smart core", sub: "BLE 5.3 / OTA" },
              { icon: Zap, label: "8 hr", sub: "All-day battery" },
            ].map(({ icon: Icon, label, sub }) => (
              <div key={label} className="flex items-center gap-3">
                <div className="grid h-9 w-9 place-items-center rounded-full glass">
                  <Icon className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="font-display text-sm font-medium">{label}</p>
                  <p className="text-[11px] uppercase tracking-wider text-muted-foreground">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
