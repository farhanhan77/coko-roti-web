import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { CategoryBento } from "@/components/sections/CategoryBento";
import { AboutSection } from "@/components/sections/AboutSection";
import { PartnershipSection } from "@/components/sections/PartnershipSection";
import { Footer } from "@/components/layout/Footer";

const MARQUEE_TOP_ITEMS = [
  "DIPANGGANG SEGAR SETIAP PAGI",
  "TANPA BAHAN PENGAWET",
  "COKELAT PILIHAN",
  "100% HALAL & HIGIENIS",
  "GANDUM BERKUALITAS",
];

export default function HomePage() {
  return (
    <main className="min-h-screen w-full bg-cream text-charcoal">
      <Navbar />
      <Hero />
      <Marquee items={MARQUEE_TOP_ITEMS} variant="dark" />
      <CategoryBento />
      <AboutSection />
      <PartnershipSection />
      <Footer />
    </main>
  );
}