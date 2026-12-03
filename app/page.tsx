import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { VerticalsSection } from "@/components/VerticalsSection";
import { MetricsSection } from "@/components/MetricsSection";
import { ProcessSection } from "@/components/ProcessSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ManufacturingSection } from "@/components/ManufacturingSection";
import { CtaBanner } from "@/components/CtaBanner";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <VerticalsSection />
        <MetricsSection />
        <ProcessSection />
        <ProjectsSection />
        <ManufacturingSection />
        <CtaBanner />
      </main>
      <Footer />
    </div>
  );
}
