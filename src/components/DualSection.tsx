import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import erig from "@/assets/product-erig-1.jpg";
import glass from "@/assets/product-glass-1.jpg";

const Panel = ({
  id,
  eyebrow,
  title,
  description,
  image,
  align = "left",
  href,
}: {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  align?: "left" | "right";
  href: string;
}) => (
  <Link
    to={href}
    id={id}
    className="group relative flex min-h-[70vh] md:min-h-[85vh] flex-col justify-end overflow-hidden p-8 md:p-12 transition-all"
  >
    <img
      src={image}
      alt={title}
      loading="lazy"
      width={1024}
      height={1024}
      className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
    <div className={`absolute inset-0 ${align === "left" ? "bg-gradient-to-r" : "bg-gradient-to-l"} from-background/70 to-transparent`} />

    <div className={`relative max-w-md ${align === "right" ? "ml-auto text-right" : ""}`}>
      <p className="text-[10px] uppercase tracking-[0.4em] text-primary mb-4">{eyebrow}</p>
      <h3 className="font-display text-4xl md:text-6xl font-light leading-[0.95] mb-5">{title}</h3>
      <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-6">{description}</p>
      <span className={`inline-flex items-center gap-2 text-sm font-medium text-foreground ${align === "right" ? "flex-row-reverse" : ""}`}>
        Explore
        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
      </span>
    </div>
  </Link>
);

const DualSection = () => {
  return (
    <section className="relative">
      <div className="mx-auto max-w-7xl px-6 pt-24 md:pt-32 pb-12 text-center">
        <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground mb-4">Two disciplines · One craft</p>
        <h2 className="font-display text-4xl md:text-6xl font-light max-w-2xl mx-auto leading-tight">
          Where <span className="text-ember">tech</span> meets <span className="italic font-extralight">art</span>.
        </h2>
      </div>

      <div className="grid md:grid-cols-2 gap-px bg-border">
        <Panel
          id="vault"
          eyebrow="01 — Gadget Vault"
          title="Engineered ignition."
          description="Precision-machined e-rigs and electronic devices for the modern connoisseur. Smart, fast, intentional."
          image={erig}
          align="left"
          href="/#products"
        />
        <Panel
          id="gallery"
          eyebrow="02 — Glass Gallery"
          title="Sculpted in fire."
          description="One-of-one heady glass from the world's finest blowers. Functional sculpture, signed by the artist."
          image={glass}
          align="right"
          href="/#products"
        />
      </div>
    </section>
  );
};

export default DualSection;
