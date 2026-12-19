"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { CartDrawer } from "@/components/layout/CartDrawer";

const NAV_LINKS = [
  { label: "Produk", href: "/katalog" },
  { label: "Tentang Kami", href: "/#tentang-kami" },
  { label: "Kemitraan", href: "/#kemitraan" },
  { label: "Kontak", href: "/#kontak" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [cartOpen, setCartOpen] = useState(false);

  // Pantau posisi scroll untuk mempertegas gradasi biru saat halaman digulir
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Sinkronisasi jumlah item keranjang dari localStorage / custom event
  useEffect(() => {
    const readCartCount = () => {
      try {
        const raw = window.localStorage.getItem("coko_roti_cart");
        if (!raw) {
          setCartCount(0);
          return;
        }
        const parsed = JSON.parse(raw) as Record<string, number>;
        const total = Object.values(parsed).reduce((sum, qty) => sum + qty, 0);
        setCartCount(total);
      } catch {
        setCartCount(0);
      }
    };

    readCartCount();
    window.addEventListener("coko-cart-updated", readCartCount);
    window.addEventListener("storage", readCartCount);
    return () => {
      window.removeEventListener("coko-cart-updated", readCartCount);
      window.removeEventListener("storage", readCartCount);
    };
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled
          ? "bg-gradient-to-b from-[#0E2A47]/98 via-[#0E2A47]/90 to-[#0E2A47]/40 backdrop-blur-xs"
          : "bg-gradient-to-b from-[#0E2A47]/90 via-[#0E2A47]/55 to-transparent"
          }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 md:px-10">
          {/* KIRI: Brand + Divider + Menu */}
          <div className="flex items-center gap-7">
            <Link
              href="/"
              className="font-serif text-lg font-black uppercase tracking-[0.2em] text-cream md:text-xl"
            >
              COKO ROTI
            </Link>

            <span
              aria-hidden="true"
              className="hidden h-5 w-px bg-cream/25 md:block"
            />

            <nav className="hidden items-center gap-7 md:flex">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="group relative py-1 text-xs font-semibold tracking-wide text-cream/90 transition-colors duration-200 hover:text-cream"
                >
                  {link.label}
                  {/* Garis bawah animasi dari kiri ke kanan */}
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-gold transition-transform duration-300 ease-out group-hover:scale-x-100"
                  />
                </Link>
              ))}
            </nav>
          </div>

          {/* KANAN: Pencarian + Keranjang Belanja + Toggle Mobile */}
          <div className="flex items-center gap-3 md:gap-4">
            <Link
              href="/katalog#daftar-produk"
              aria-label="Cari produk"
              className="flex h-10 w-10 items-center justify-center border border-transparent text-cream/85 transition-colors duration-200 hover:border-cream/25 hover:text-gold"
            >
              <Search className="h-[18px] w-[18px]" />
            </Link>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label="Buka keranjang pesanan"
              className="group relative inline-flex h-10 items-center gap-2 overflow-hidden border border-cream/25 bg-[#0E2A47]/60 px-4 text-xs font-bold uppercase tracking-wider text-cream transition-colors duration-300 hover:border-gold hover:text-charcoal"
            >
              {/* Lapisan Gelombang Gold Naik dari Bawah */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-full translate-y-[calc(100%+32px)] text-gold opacity-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100"
              >
                <svg
                  viewBox="0 0 240 28"
                  preserveAspectRatio="none"
                  className="absolute -top-6 left-0 h-7 w-full fill-current"
                >
                  <path d="M0,20 C24,2 48,26 76,12 C104,0 132,24 162,10 C190,-2 218,22 240,14 L240,28 L0,28 Z" />
                </svg>
                <span className="block h-full w-full bg-current" />
              </span>

              {/* Konten Tombol */}
              <ShoppingBag className="relative z-10 h-4 w-4" />
              <span className="relative z-10 hidden sm:inline">Keranjang</span>
              {cartCount > 0 && (
                <span className="relative z-10 flex h-5 min-w-5 items-center justify-center bg-terracotta px-1 text-[10px] font-extrabold text-cream transition-colors duration-300 group-hover:bg-navy group-hover:text-cream">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Buka menu navigasi"
              className="flex h-10 w-10 items-center justify-center border border-cream/25 text-cream transition-colors hover:border-gold hover:text-gold md:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Menu Mobile */}
        {mobileOpen && (
          <div className="border-t border-cream/10 bg-[#0E2A47]/98 px-6 py-5 backdrop-blur-xs md:hidden">
            <nav className="flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="group relative w-fit py-1 text-sm font-semibold text-cream/90 hover:text-cream"
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-gold transition-transform duration-300 ease-out group-hover:scale-x-100"
                  />
                </Link>
              ))}
            </nav>
          </div>
        )}

      </header>
      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}