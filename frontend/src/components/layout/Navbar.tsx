"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ShoppingBag, Search } from "lucide-react";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 w-full transition-all duration-300 ${isScrolled
        ? "border-b border-white/10 bg-black/75 backdrop-blur-md"
        : "border-b border-transparent bg-transparent"
        }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 md:px-10">
        {/* Kiri: Logo & Menu Navigasi */}
        <div className="flex items-center gap-8 md:gap-10">
          <Link
            href="/"
            className="text-lg font-extrabold uppercase tracking-[0.2em] text-white md:text-xl"
          >
            COKO ROTI
          </Link>

          <span
            aria-hidden="true"
            className="hidden h-5 w-px bg-white/25 md:block"
          />

          <nav className="hidden items-center gap-7 md:flex">
            {[
              { label: "Produk", href: "/katalog" },
              { label: "Tentang Kami", href: "#tentang-kami" },
              { label: "Kemitraan", href: "#kemitraan" },
              { label: "Kontak", href: "#kontak" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-white/90 transition-opacity hover:opacity-75"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Kanan: Tombol Katalog & Ikon Pencarian */}
        <div className="flex items-center gap-5">
          <Link
            href="/katalog"
            className="inline-flex items-center gap-2.5 rounded-full bg-terracotta px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-opacity hover:opacity-90 md:text-sm"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span>Katalog Roti</span>
          </Link>

          <button
            type="button"
            aria-label="Cari produk roti"
            className="p-2 text-white transition-opacity hover:opacity-75"
          >
            <Search className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}