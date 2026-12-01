import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { ClientsMarqueeSection } from "@/components/sections/ClientsMarqueeSection";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { SoftwareShowcaseSection } from "@/components/sections/SoftwareShowcaseSection";
import { WorkflowSection } from "@/components/sections/WorkflowSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { CtaBannerSection } from "@/components/sections/CtaBannerSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactCtaSection } from "@/components/sections/ContactCtaSection";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1 overflow-x-clip">
        <HeroSection />
        <ClientsMarqueeSection />
        <FeaturesSection />
        <SoftwareShowcaseSection />
        <WorkflowSection />
        <StatsSection />
        <TestimonialsSection />
        <CtaBannerSection />
        <FaqSection />
        <ContactCtaSection />
      </main>
      <Footer />
    </>
  );
}
