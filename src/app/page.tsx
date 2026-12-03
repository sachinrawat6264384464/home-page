import { HeroSection } from "@/components/HeroSection";
import { StatsSection } from "@/components/StatsSection";
import { PartnersSection } from "@/components/PartnersSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white overflow-x-clip">
      <HeroSection />
      <StatsSection />
      <PartnersSection />
    </main>
  );
}
