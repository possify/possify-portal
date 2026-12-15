import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { FeaturesSection } from "@/components/FeaturesSection";
import { InteractivePortalTabs } from "@/components/InteractivePortalTabs";
import { HostingSection } from "@/components/HostingSection";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <FeaturesSection />
        <InteractivePortalTabs />
        <HostingSection />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}
