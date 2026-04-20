const Footer = () => {
  return (
    <footer className="relative border-t border-border/60 pb-28 md:pb-12 pt-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-12">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground mb-3">Subscribe</p>
            <h3 className="font-display text-3xl md:text-5xl font-light max-w-md leading-tight">
              Drops, <span className="text-ember">not</span> spam.
            </h3>
            <form className="mt-6 flex w-full max-w-md items-center gap-2 rounded-full glass p-1.5 pl-5">
              <input
                type="email"
                placeholder="you@domain.com"
                className="flex-1 bg-transparent text-sm placeholder:text-muted-foreground/60 focus:outline-none"
              />
              <button className="rounded-full bg-ember px-5 py-2.5 text-xs font-medium text-primary-foreground hover:scale-[1.02] transition">
                Join
              </button>
            </form>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-10 text-sm">
            {[
              { h: "Shop", l: ["E-Rigs", "Glass", "Accessories"] },
              { h: "Studio", l: ["The Lab", "Originals", "Collabs"] },
              { h: "Support", l: ["Care", "Warranty", "Contact"] },
            ].map((c) => (
              <div key={c.h}>
                <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-3">{c.h}</p>
                <ul className="space-y-2">
                  {c.l.map((i) => (
                    <li key={i}>
                      <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                        {i}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-[11px] text-muted-foreground">
          <p>© 2026 Smokeimtronics — Engineered in stealth.</p>
          <p className="uppercase tracking-[0.3em]">21+ only · Use responsibly</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
