import AgeGate from "@/components/AgeGate";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import DualSection from "@/components/DualSection";
import ProductGrid from "@/components/ProductGrid";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <AgeGate />
      <Navigation />
      <main>
        <Hero />
        <DualSection />
        <ProductGrid />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
