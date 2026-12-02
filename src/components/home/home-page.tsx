import { ExploraSection } from "@/components/home/explora-section";
import { HeroSection } from "@/components/home/hero-section";
import { NewsSection } from "@/components/home/news-section";
import { VidaUniversitariaSection } from "@/components/home/vida-universitaria-section";
import { SiteLayout } from "@/components/layout/site-layout";

export function HomePage() {
  return (
    <SiteLayout>
      <HeroSection />
      <ExploraSection />
      <NewsSection />
      <VidaUniversitariaSection />
    </SiteLayout>
  );
}