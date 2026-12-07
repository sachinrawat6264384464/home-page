import { HeroSection } from "@/components/HeroSection";
import { SpacesSection } from "@/components/SpacesSection";
import { StatsSection } from "@/components/StatsSection";
import { PartnersSection } from "@/components/PartnersSection";
import { EssenceFeaturesSection } from "@/components/EssenceFeaturesSection";
import { VideoShowcaseSection } from "@/components/VideoShowcaseSection";
import { LogoMarqueeSection } from "@/components/LogoMarqueeSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white overflow-x-clip">
      <HeroSection />
      <SpacesSection />
      <StatsSection />
      <PartnersSection />
      <EssenceFeaturesSection />
      <VideoShowcaseSection />
      <LogoMarqueeSection />
      <Footer />
    </main>
  );
}
