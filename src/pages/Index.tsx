import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { ProcurementSection } from "@/components/ProcurementSection";
import { InvestmentSection } from "@/components/InvestmentSection";
import { EngagementSection } from "@/components/EngagementSection";
import { WhyOreXSection } from "@/components/WhyOreXSection";
import { ListYourOfferingsSection } from "@/components/ListYourOfferingsSection";
import { EquipmentSection } from "@/components/EquipmentSection";
import { ServicesSection } from "@/components/ServicesSection";
import { OpportunitiesSection } from "@/components/OpportunitiesSection";
import { CTASection } from "@/components/CTASection";

export default function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroSection />
        <ProcurementSection />
        <InvestmentSection />
        <EngagementSection />
        <WhyOreXSection />
        <ListYourOfferingsSection />
        <EquipmentSection />
        <ServicesSection />
        <OpportunitiesSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}