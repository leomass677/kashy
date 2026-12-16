import FaqSection from "./components/FaqSection";
import FeaturesSection from "./components/FeaturesSection";
import GetSection from "./components/GetSection";
import HeroSection from "./components/HeroSection";
import SecuritySection from "./components/SecuritySection";
import { SiteFooter, SiteHeader } from "./components/SiteChrome";
import SquadsSection from "./components/SquadsSection";

export default function Home() {
  return (
    <div id="top">
      <SiteHeader />
      <main>
        <HeroSection />
        <FeaturesSection />
        <SquadsSection />
        <SecuritySection />
        <FaqSection />
        <GetSection />
      </main>
      <SiteFooter />
    </div>
  );
}
