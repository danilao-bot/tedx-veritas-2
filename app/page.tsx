import { NavigationBar } from "@/components/navigation-bar";
import { TunnelHero } from "@/components/tunnel-hero";
import { CreationOfAdam } from "@/components/creation-of-adam";
import { ThemeSection } from "@/components/theme-section";
import { SpeakersCarousel } from "@/components/speakers-carousel";
import { WaveFooter } from "@/components/wave-footer";

export default function Home() {
  return (
    <div className="relative w-full bg-black min-h-screen">
      {/* Top Navigation Bar with Slanted Register Button & Nav Links */}
      <NavigationBar />

      {/* Section 1: Off-white Tunnel Hero -> Black Rift */}
      <TunnelHero />

      {/* Section 2: Black Creation of Adam in ASCII */}
      <CreationOfAdam />

      {/* Section 3: The Theme — Hidden Gaps (Option B: Split Horizon & Dossier Deck) */}
      <ThemeSection />

      {/* Section 4: Black Speakers Hanging Polaroid Carousel */}
      <SpeakersCarousel />

      {/* Section 5: Black Animated Wave Footer */}
      <WaveFooter />
    </div>
  );
}
