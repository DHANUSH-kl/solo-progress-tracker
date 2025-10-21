import Hero from "@/components/Hero";
import Story from "@/components/Story";
import Features from "@/components/Features";
import Preview from "@/components/Preview";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <Story />
      <Features />
      {/* <Preview /> */}
      <FinalCTA />
      <Footer />
    </div>
  );
};

export default Index;
