import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { ProductCatalog } from "@/components/sections/ProductCatalog";
import { Marquee } from "@/components/sections/Marquee";

const MARQUEE_BOTTOM_ITEMS = [
    "LEMBUT",
    "LUMER",
    "HANGAT",
    "HARUM MENTEGA",
    "RENYAH DI LUAR",
    "PADAT BERGIZI",
];

export const metadata = {
    title: "Katalog Produk & Pemesanan — Coko Roti",
    description:
        "Daftar lengkap varian roti tawar, roti manis, kue & pastri, serta paket suplai mitra dari Coko Roti.",
};

export default function KatalogPage() {
    return (
        <main className="min-h-screen w-full bg-cream text-charcoal">
            <Navbar />

            {/* Header Halaman Katalog (Latar Navy agar Navbar Transparan Tetap Kontras) */}
            <section className="w-full bg-navy pt-32 pb-16 text-cream md:pt-36 md:pb-20">
                <div className="mx-auto max-w-7xl px-6 md:px-10">
                    <Link
                        href="/"
                        className="mb-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-cream/75 transition-colors hover:text-gold"
                    >
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                        <span>Kembali ke Beranda</span>
                    </Link>

                    <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold">
                        ETALASE &amp; PEMESANAN
                    </p>
                    <h1 className="mt-2 font-serif text-4xl font-extrabold uppercase tracking-tight text-cream md:text-6xl">
                        Katalog Coko Roti
                    </h1>
                    <p className="mt-4 max-w-2xl text-sm leading-relaxed text-cream/80 md:text-base">
                        Pilih varian roti untuk kebutuhan harian maupun paket suplai rutin
                        kafe dan agen reseller. Klik pada kartu produk untuk melihat
                        komposisi bahan dan berat bersih.
                    </p>
                </div>
            </section>

            {/* Grid Katalog & Filter */}
            <ProductCatalog />

            {/* Pita Marquee Kuning */}
            <Marquee items={MARQUEE_BOTTOM_ITEMS} variant="gold" />
        </main>
    );
}