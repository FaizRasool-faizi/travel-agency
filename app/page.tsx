import Link from "next/link";
import Button from "@/ui/Button";
import ServicesSection from "@/components/home/ServicesSection";
import WhyChooseUsSection from "@/components/home/WhyChooseUsSection";
import CallToActionSection from "@/components/home/CallToActionSection";
import HeroSection from "@/components/home/HeroSection";

export default function Home() {
  return (
    <main>
      {/* ================= HERO SECTION ================= */}
      <HeroSection />

      {/* ================= SERVICES OVERVIEW ================= */}
      <ServicesSection />

      {/* ================= WHY CHOOSE US ================= */}
      <WhyChooseUsSection />

      {/* ================= CALL TO ACTION ================= */}
      <CallToActionSection />
    </main>
  );
}
