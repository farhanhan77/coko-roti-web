import { Navbar } from "@/components/layout/Navbar";
import { CatalogHeader } from "@/components/sections/CatalogHeader";
import { CatalogMarquee } from "@/components/sections/CatalogMarquee";
import { ProductCatalog } from "@/components/sections/ProductCatalog";
import { CatalogFooter } from "@/components/sections/CatalogFooter";
import { Reveal } from "@/components/ui/Reveal";

const TOP_MARQUEE_ITEMS = [
    "PANGGANG SEGAR SETIAP PUKUL 03.00 WIB",
    "100% MENTEGA ASLI & COKELAT PEKAT",
    "TANPA BAHAN PENGAWET",
    "MELAYANI PESANAN HARIAN & SUPLAI MITRA KAFE",
];

const BOTTOM_MARQUEE_ITEMS = [
    "PEMESANAN WHATSAPP CEPAT & TERJADWAL",
    "PENGIRIMAN AREA KENDAL • WELERI • SEMARANG",
    "KUALITAS TERJAGA DI SETIAP LAPISAN",
    "COKO ROTI BAKERY",
];

export default function KatalogPage() {
    return (
        <main className="min-h-screen w-full bg-cream text-charcoal">
            <Navbar />
            <CatalogHeader />

            <CatalogMarquee
                items={TOP_MARQUEE_ITEMS}
                direction="left"
                variant="navy"
            />

            <Reveal>
                <ProductCatalog />
            </Reveal>

            <CatalogMarquee
                items={BOTTOM_MARQUEE_ITEMS}
                direction="right"
                variant="charcoal"
            />

            {/* Footer katalog tampil default tanpa animasi muncul */}
            <CatalogFooter />
        </main>
    );
}