import { Footer } from "@/components/Footer";
import { HappyHourBar, PreviewBanner } from "@/components/HappyHourBar";
import { HappyHoursAndReviews } from "@/components/HappyHoursAndReviews";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { HumidorVault } from "@/components/HumidorVault";
import { MenuTabs } from "@/components/MenuTabs";
import { PillarBento } from "@/components/PillarBento";
import { SignaturesCarousel } from "@/components/SignaturesCarousel";
import { StorySection } from "@/components/StorySection";
import { VisitSection } from "@/components/VisitSection";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <PreviewBanner />
      <HappyHourBar />
      <Header />
      <main id="main-content" className="flex-1">
        <Hero />
        <StorySection />
        <SignaturesCarousel />
        <HumidorVault />
        <PillarBento />
        <MenuTabs />
        <HappyHoursAndReviews />
        <VisitSection />
      </main>
      <Footer />
    </div>
  );
}
