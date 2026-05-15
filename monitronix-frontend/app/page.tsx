import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import HeroSection from "@/components/marketing/HeroSection";
import PillarsSection from "@/components/marketing/PillarsSection";
import ServicesSection from "@/components/marketing/ServicesSection";
import { MarqueeStrip, AISection } from "@/components/marketing/AISection";
import { MetricsSection, StackSection } from "@/components/marketing/MetricsAndStack";
import { ODCSection, CTASection } from "@/components/marketing/ODCAndCTA";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <MarqueeStrip />
        <PillarsSection />
        <ServicesSection />
        <AISection />
        <MetricsSection />
        <StackSection />
        <ODCSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
