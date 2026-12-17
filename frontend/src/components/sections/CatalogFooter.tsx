"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Mail, MapPin, MessageCircle } from "lucide-react";

export function CatalogFooter() {
    const [email, setEmail] = useState("");
    const [subscribed, setSubscribed] = useState(false);

    const handleSubscribe = (e: React.FormEvent) => {
        e.preventDefault();
        if (!email.trim()) return;
        setSubscribed(true);
        setEmail("");
    };

    return (
        <footer className="w-full border-t border-white/10 bg-navy text-cream">
            {/* Bagian Utama: Grid 5 Kolom */}
            <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20">
                <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
                    {/* KOLOM 1: Brand & Deskripsi */}
                    <div className="lg:col-span-3">
                        <Link
                            href="/"
                            className="font-serif text-2xl font-black uppercase tracking-[0.14em] text-cream"
                        >
                            COKO ROTI
                        </Link>
                        <p className="mt-4 max-w-xs text-xs leading-relaxed text-cream/70">
                            Panggangan segar setiap pukul 03.00 WIB dengan mentega asli dan
                            cokelat pekat untuk keluarga serta suplai rutin mitra kafe di
                            Kendal, Weleri, dan Semarang.
                        </p>

                        {/* Ikon Sosial & Kontak */}
                        <div className="mt-6 flex items-center gap-3">
                            <a
                                href="#"
                                aria-label="Instagram Coko Roti"
                                className="flex h-9 w-9 items-center justify-center border border-white/20 text-cream/80 transition-colors hover:border-gold hover:text-gold"
                            >
                                <svg
                                    className="h-4 w-4"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                >
                                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                                </svg>
                            </a>

                            <a
                                href="#"
                                aria-label="WhatsApp Coko Roti"
                                className="flex h-9 w-9 items-center justify-center border border-white/20 text-cream/80 transition-colors hover:border-gold hover:text-gold"
                            >
                                <MessageCircle className="h-4 w-4" />
                            </a>
                            <a
                                href="mailto:halo@cokoroti.com"
                                aria-label="Email Coko Roti"
                                className="flex h-9 w-9 items-center justify-center border border-white/20 text-cream/80 transition-colors hover:border-gold hover:text-gold"
                            >
                                <Mail className="h-4 w-4" />
                            </a>
                            <a
                                href="#kemitraan"
                                aria-label="Lokasi Outlet"
                                className="flex h-9 w-9 items-center justify-center border border-white/20 text-cream/80 transition-colors hover:border-gold hover:text-gold"
                            >
                                <MapPin className="h-4 w-4" />
                            </a>
                        </div>
                    </div>

                    {/* KOLOM 2: Produk */}
                    <div className="lg:col-span-2">
                        <h3 className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-cream">
                            Produk
                        </h3>
                        <ul className="mt-4 space-y-2.5 text-xs text-cream/70">
                            <li>
                                <Link href="/katalog" className="transition-colors hover:text-gold">
                                    Semua Varian
                                </Link>
                            </li>
                            <li>
                                <Link href="/katalog" className="transition-colors hover:text-gold">
                                    Roti Tawar
                                </Link>
                            </li>
                            <li>
                                <Link href="/katalog" className="transition-colors hover:text-gold">
                                    Roti Manis
                                </Link>
                            </li>
                            <li>
                                <Link href="/katalog" className="transition-colors hover:text-gold">
                                    Croissant &amp; Pastry
                                </Link>
                            </li>
                            <li>
                                <Link href="/katalog" className="transition-colors hover:text-gold">
                                    Burger Bun &amp; Suplai
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* KOLOM 3: Layanan */}
                    <div className="lg:col-span-2">
                        <h3 className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-cream">
                            Layanan
                        </h3>
                        <ul className="mt-4 space-y-2.5 text-xs text-cream/70">
                            <li>
                                <Link href="/#kemitraan" className="transition-colors hover:text-gold">
                                    Hubungi Kami
                                </Link>
                            </li>
                            <li>
                                <Link href="/katalog" className="transition-colors hover:text-gold">
                                    Jadwal Pengiriman
                                </Link>
                            </li>
                            <li>
                                <Link href="/#kemitraan" className="transition-colors hover:text-gold">
                                    Pemesanan Grosir
                                </Link>
                            </li>
                            <li>
                                <Link href="/katalog" className="transition-colors hover:text-gold">
                                    Panduan Simpan Roti
                                </Link>
                            </li>
                            <li>
                                <Link href="/#kemitraan" className="transition-colors hover:text-gold">
                                    Permintaan Sampel
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* KOLOM 4: Perusahaan */}
                    <div className="lg:col-span-2">
                        <h3 className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-cream">
                            Perusahaan
                        </h3>
                        <ul className="mt-4 space-y-2.5 text-xs text-cream/70">
                            <li>
                                <Link href="/#tentang-kami" className="transition-colors hover:text-gold">
                                    Tentang Kami
                                </Link>
                            </li>
                            <li>
                                <Link href="/#kemitraan" className="transition-colors hover:text-gold">
                                    Kemitraan B2B
                                </Link>
                            </li>
                            <li>
                                <Link href="/#jurnal-dapur" className="transition-colors hover:text-gold">
                                    Jurnal Dapur
                                </Link>
                            </li>
                            <li>
                                <Link href="/katalog" className="transition-colors hover:text-gold">
                                    Etalase Katalog
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* KOLOM 5: Kabar & Promo (Newsletter) */}
                    <div className="sm:col-span-2 lg:col-span-3">
                        <h3 className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-cream">
                            Kabar &amp; Promo
                        </h3>
                        <p className="mt-4 text-xs leading-relaxed text-cream/70">
                            Dapatkan informasi peluncuran varian baru, jadwal kloter subuh,
                            dan penawaran khusus mitra.
                        </p>

                        <form onSubmit={handleSubscribe} className="mt-5 flex w-full">
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => {
                                    setEmail(e.target.value);
                                    if (subscribed) setSubscribed(false);
                                }}
                                placeholder="Masukkan email Anda"
                                className="w-full min-w-0 border border-white/20 bg-white/5 px-4 py-3 text-xs text-cream placeholder:text-cream/40 focus:border-gold focus:outline-none"
                            />
                            <button
                                type="submit"
                                aria-label="Daftar info promo"
                                className="flex shrink-0 items-center justify-center border border-l-0 border-white/20 bg-white/10 px-4 text-cream transition-colors hover:border-gold hover:bg-gold hover:text-charcoal"
                            >
                                {subscribed ? (
                                    <Check className="h-4 w-4" />
                                ) : (
                                    <ArrowRight className="h-4 w-4" />
                                )}
                            </button>
                        </form>

                        {subscribed && (
                            <p className="mt-2 text-[11px] text-gold">
                                Terima kasih, email Anda sudah terdaftar.
                            </p>
                        )}
                    </div>
                </div>
            </div>

            {/* Baris Bawah: Hak Cipta & Kebijakan */}
            <div className="border-t border-white/10">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-5 text-[11px] text-cream/60 sm:flex-row md:px-10">
                    <p>© 2026 Coko Roti. Hak Cipta Dilindungi.</p>

                    <div className="flex items-center gap-4">
                        <Link href="#" className="transition-colors hover:text-cream">
                            Syarat &amp; Ketentuan
                        </Link>
                        <span className="text-white/20">|</span>
                        <Link href="#" className="transition-colors hover:text-cream">
                            Kebijakan Privasi
                        </Link>
                    </div>
                </div>
            </div>
        </footer >
    );
}