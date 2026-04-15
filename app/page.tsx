import HeroSection from "@/components/features/home/Hero";
import FeaturesGrid from "@/components/features/home/FeaturesGrid";
import CtaSection from "@/components/features/home/CtaSection";

export default function Home() {
  return (
    <div className="flex flex-col w-full overflow-hidden">
      <HeroSection />
      <FeaturesGrid />
      <CtaSection />
    </div>
  );
}
