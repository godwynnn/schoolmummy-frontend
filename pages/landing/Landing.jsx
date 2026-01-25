import FeaturesSection from "./components/FeaturesSection";
import HeroSection from "./components/HeroSection";
import Navbar from "./components/Navbar";
import PricingSection from "./components/PricingSection";
import WhoUsesSection from "./components/WhoUsesSection";

export default function Landing() {
  document.title = "Welcome - SchoolMummy";

  return (
    <div className="flex flex-col min-h-screen w-full overflow-x-hidden">
      <>
        <div>
          <Navbar />
          <main className="flex-grow">
            <HeroSection />
            <FeaturesSection />
            <WhoUsesSection />
            <PricingSection />
            {/* You can add Footer or any other section below */}
          </main>
        </div>
      </>
    </div>
  );
}
