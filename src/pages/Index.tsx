import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import InteractiveTools from "@/components/InteractiveTools";
import TechSolutions from "@/components/TechSolutions";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <Features />
      <InteractiveTools />
      <TechSolutions />
      <Footer />
    </div>
  );
};

export default Index;
