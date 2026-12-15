import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { CatalogMarquee } from "@/components/sections/CatalogMarquee";
import { CategoryBento } from "@/components/sections/CategoryBento";
import { AboutSection } from "@/components/sections/AboutSection";
import { PartnershipSection } from "@/components/sections/PartnershipSection";
import { Footer } from "@/components/layout/Footer";
import { Reveal } from "@/components/ui/Reveal";

const MARQUEE_TOP_ITEMS = [
  "PANGGANG SEGAR SETIAP PUKUL 03.00 WIB",
  "100% MENTEGA ASLI & COKELAT PEKAT",
  "TANPA BAHAN PENGAWET",
  "MELAYANI PESANAN HARIAN & SUPLAI MITRA KAFE",
];

export default function HomePage() {
  return (
    <main className="min-h-screen w-full bg-cream text-charcoal">
      <Navbar />
      <Hero />
      <CatalogMarquee
        items={MARQUEE_TOP_ITEMS}
        direction="left"
        variant="charcoal"
      />
      <Reveal>
        <CategoryBento />
      </Reveal>
      <Reveal>
        <AboutSection />
      </Reveal>
      {/* Kemitraan dan Footer tampil default tanpa animasi muncul */}
      <PartnershipSection />
      <Footer />
    </main>
  );
}