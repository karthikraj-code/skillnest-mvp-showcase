import Navbar from "@/components/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import ProblemSection from "@/components/landing/ProblemSection";
import HowItWorks from "@/components/landing/HowItWorks";
import FeaturesSection from "@/components/landing/FeaturesSection";
import MatchingEngine from "@/components/landing/MatchingEngine";
import DarkShowcase from "@/components/landing/DarkShowcase";
import RevenueSection from "@/components/landing/RevenueSection";
import Footer from "@/components/landing/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background overflow-hidden">
      <Navbar />
      <HeroSection />
      <ProblemSection />
      <HowItWorks />
      <FeaturesSection />
      <MatchingEngine />
      <DarkShowcase />
      <RevenueSection />
      <Footer />
    </div>
  );
};

export default Index;
