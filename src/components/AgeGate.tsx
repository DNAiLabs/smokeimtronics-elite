import { useEffect, useState } from "react";
import { ShieldCheck } from "lucide-react";

const STORAGE_KEY = "smk_age_verified";

const AgeGate = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const verified = typeof window !== "undefined" && localStorage.getItem(STORAGE_KEY);
    if (!verified) setOpen(true);
  }, []);

  const confirm = () => {
    localStorage.setItem(STORAGE_KEY, "1");
    setOpen(false);
  };

  const deny = () => {
    window.location.href = "https://www.google.com";
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background/95 backdrop-blur-2xl animate-fade-in">
      <div className="relative grain glass-strong w-[92%] max-w-md rounded-2xl p-8 md:p-10 text-center overflow-hidden">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 h-48 w-48 rounded-full bg-primary/20 blur-3xl pointer-events-none" />

        <div className="relative">
          <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full glass">
            <ShieldCheck className="h-6 w-6 text-primary" />
          </div>

          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-3">Restricted Access</p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold mb-3">
            Are you <span className="text-ember">21+</span>?
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed mb-8 max-w-sm mx-auto">
            Smokeimtronics products are intended for adults of legal smoking age. Please verify to enter the vault.
          </p>

          <div className="flex flex-col gap-3">
            <button
              onClick={confirm}
              className="w-full rounded-full bg-ember px-6 py-3.5 text-sm font-medium text-primary-foreground transition-all hover:scale-[1.02] hover:shadow-[var(--shadow-ember)]"
            >
              Yes — I'm 21 or older
            </button>
            <button
              onClick={deny}
              className="w-full rounded-full border border-border px-6 py-3.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground hover:border-foreground/30"
            >
              I'm under 21
            </button>
          </div>

          <p className="mt-6 text-[10px] uppercase tracking-widest text-muted-foreground/60">
            By entering you agree to our terms
          </p>
        </div>
      </div>
    </div>
  );
};

export default AgeGate;
