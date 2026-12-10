import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const MENU_HIGHLIGHTS = [
  { name: "COKO LAVA BUN", weight: "90G", price: "RP 11.000" },
  { name: "ROTI SOBEK COKELAT KEJU", weight: "280G", price: "RP 22.000" },
  { name: "ROTI TAWAR KUPAS", weight: "350G", price: "RP 15.000" },
  { name: "BROWNIES PANGGANG", weight: "250G", price: "RP 32.000" },
];

export function Hero() {
  return (
    <section className="relative min-h-[820px] w-full overflow-hidden md:min-h-screen">
      {/* 1. Foto Full Background */}
      <Image
        src="/images/hero/hero-navbar.jpeg"
        alt="Aneka pastry dan croissant panggang hangat Coko Roti"
        fill
        priority
        className="object-cover object-center"
      />

      {/* 2. Lapisan Overlay Navy ke Krem yang Memudar Halus */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(14,42,71,0.94) 0%, rgba(14,42,71,0.82) 38%, rgba(14,42,71,0.28) 62%, rgba(243,239,236,0.22) 100%)",
        }}
      />

      {/* 3. Vignette Tipis di Bagian Atas untuk Kontras Navbar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-36"
        style={{
          background:
            "linear-gradient(180deg, rgba(14,42,71,0.6) 0%, rgba(14,42,71,0) 100%)",
        }}
      />

      {/* 4. Konten Utama Hero */}
      <div className="relative z-10 mx-auto flex min-h-[820px] max-w-7xl flex-col justify-between px-6 pt-36 pb-12 md:min-h-screen md:flex-row md:items-end md:px-10 md:pt-40 md:pb-14">
        {/* Blok Judul & CTA Kiri */}
        <div className="my-auto flex w-full max-w-2xl flex-col items-start justify-center">
          <p className="mb-6 text-sm font-semibold uppercase tracking-[0.24em] text-cream/90 md:text-base">
            DIPANGGANG SEGAR SETIAP HARI.
          </p>

          <h1 className="mb-10 font-serif text-6xl font-extrabold uppercase leading-[0.92] tracking-tight text-cream md:text-8xl">
            <span className="block">HANGAT</span>
            <span className="block">DARI</span>
            <span className="block">OVEN</span>
            <span className="block">KAMI.</span>
          </h1>

          <Link
            href="#katalog"
            className="inline-flex items-center gap-3.5 rounded-full bg-gold px-8 py-4 text-sm font-bold uppercase tracking-wider text-charcoal transition-opacity hover:opacity-90 md:text-base"
          >
            <span>Jelajahi Roti</span>
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </div>

        {/* Pojok Kanan Bawah: Struk Menu & Harga Bergaya Bakery */}
        <div className="mt-12 self-end md:mt-0">
          <div className="relative w-[290px] -rotate-2 bg-cream px-5 py-6 font-mono text-charcoal sm:w-[320px]">
            {/* Gerigi Kertas Atas */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 -top-2 h-2"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 6px 0px, transparent 4px, #F3EFE6 4.5px)",
                backgroundSize: "12px 8px",
              }}
            />

            {/* Header Struk */}
            <div className="text-center">
              <p className="font-sans text-lg font-black uppercase tracking-wider text-[#3B1E12]">
                MENU HARI INI
              </p>
              <div className="mt-2 space-y-0.5 text-[11px] tracking-widest text-charcoal/80">
                <p>BATCH : PAGI 05.30 WIB</p>
                <p>DAPUR : COKO ROTI PUSAT</p>
              </div>
            </div>

            <div className="my-3 border-t border-dashed border-charcoal/40" />

            {/* Daftar Item & Harga */}
            <ul className="space-y-2 text-[11px] font-semibold tracking-tight">
              {MENU_HIGHLIGHTS.map((item) => (
                <li key={item.name} className="flex items-baseline justify-between gap-2">
                  <span className="truncate">• {item.name}</span>
                  <span className="shrink-0 text-[#3B1E12]">{item.price}</span>
                </li>
              ))}
            </ul>

            <div className="my-3 border-t border-dashed border-charcoal/40" />

            {/* Footer Struk */}
            <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-charcoal/80">
              <span>STATUS : READY OVEN</span>
              <span>100% HALAL</span>
            </div>

            {/* Gerigi Kertas Bawah */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 -bottom-2 h-2"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 6px 8px, transparent 4px, #F3EFE6 4.5px)",
                backgroundSize: "12px 8px",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}