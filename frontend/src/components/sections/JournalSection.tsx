"use client";

import { useState } from "react";
import { ChevronRight, X, Calendar, MapPin } from "lucide-react";

export interface JournalPost {
    id: string;
    category: string;
    categoryTone: "terracotta" | "gold" | "navy";
    date: string;
    location: string;
    title: string;
    excerpt: string;
    content: string[];
    image: string;
}

const JOURNAL_POSTS: JournalPost[] = [
    {
        id: "suplai-kopi-semarang",
        category: "KEMITRAAN B2B",
        categoryTone: "terracotta",
        date: "10 Des 2026",
        location: "Semarang & Kendal",
        title: "Suplai Harian 350+ Croissant untuk 12 Kedai Kopi Lokal",
        excerpt:
            "Menjaga konsistensi tekstur berlapis sejak pukul 03.00 WIB agar tiba di etalase kedai sebelum jam buka pagi.",
        content: [
            "Kebutuhan pastry segar di kedai kopi lokal terus meningkat seiring budaya sarapan pagi di area Kendal, Weleri, hingga Semarang Barat. Sejak kuartal terakhir, dapur Coko Roti melayani pengiriman rutin lebih dari 350 potong butter croissant dan pain au chocolat setiap subuh.",
            "Seluruh adonan melalui proses laminasi terkontrol dengan mentega fermentasi asli dan dikirim menggunakan boks berventilasi khusus agar kerenyahan lapisan luar tetap terjaga tanpa lembap di perjalanan.",
        ],
        image: "/images/journal/jurnal-mitra-kopi.jpg",
    },
    {
        id: "jumat-berkah-weleri",
        category: "PROGRAM SOSIAL",
        categoryTone: "gold",
        date: "04 Des 2026",
        location: "Weleri, Kendal",
        title: "Dapur Subuh Berbagi: 200 Paket Roti Hangat Setiap Jumat",
        excerpt:
            "Kloter panggangan pertama setiap hari Jumat didedikasikan untuk pekerja pagi, pengemudi, dan warga sekitar outlet.",
        content: [
            "Program Dapur Subuh Berbagi lahir dari kebiasaan tim produksi kami menyisihkan kloter pertama oven setiap hari Jumat pagi. Sebanyak 200 paket roti manis isi cokelat dan susu dibagikan langsung mulai pukul 06.00 WIB.",
            "Inisiatif ini juga terbuka bagi pelanggan maupun mitra usaha yang ingin menitipkan paket donasi roti segar untuk panti asuhan dan masjid di sekitar jalur Pantura Kendal–Weleri.",
        ],
        image: "/images/journal/jurnal-jumat-berkah.jpg",
    },
    {
        id: "riset-brioche-yudane",
        category: "RISET DAPUR",
        categoryTone: "navy",
        date: "26 Nov 2026",
        location: "Dapur Produksi",
        title: "Pengembangan Adonan Yudane Tanpa Pengawet Buatan",
        excerpt:
            "Teknik gelatinisasi tepung dengan air panas mempertahankan kelembapan alami roti tawar hingga tiga hari.",
        content: [
            "Salah satu tantangan terbesar roti tanpa bahan pengawet adalah tekstur yang cepat mengering di hari kedua. Tim dapur Coko Roti menerapkan metode Yudane—mencampurkan sebagian tepung terigu dengan air mendidih sebelum proses pengulenan utama.",
            "Hasilnya, pati tepung mengikat molekul air lebih lama sehingga serat Roti Tawar Kupas dan Brioche Burger Bun tetap empuk alami tanpa perlu pelembut sintetis.",
        ],
        image: "/images/journal/jurnal-riset-adonan.jpg",
    },
];

export function JournalSection() {
    const [selectedPost, setSelectedPost] = useState<JournalPost | null>(null);

    return (
        <section
            id="jurnal-dapur"
            className="w-full border-y border-stone-300 bg-cream py-20 text-charcoal md:py-24"
        >
            <div className="mx-auto max-w-7xl px-6 md:px-10">
                {/* Header Terpusat di Atas (Mempertahankan teks "Jejak Dapur, Karya Nyata.") */}
                <div className="mx-auto mb-14 max-w-2xl text-center">
                    <p className="text-[11px] font-extrabold uppercase tracking-[0.24em] text-terracotta">
                        JURNAL &amp; PROGRAM
                    </p>
                    <h2 className="mt-2.5 font-serif text-3xl font-extrabold tracking-tight text-charcoal sm:text-5xl">
                        Jejak Dapur, Karya Nyata.
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-warm-gray">
                        Dokumentasi kolaborasi suplai bersama kedai mitra, kegiatan berbagi
                        kloter subuh, hingga pembaruan resep dari dapur kami.
                    </p>
                </div>

                {/* Grid 3 Kartu Besar dengan Kotak Teks Menumpuk di Bawah Foto */}
                <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                    {JOURNAL_POSTS.map((post) => (
                        <article
                            key={post.id}
                            onClick={() => setSelectedPost(post)}
                            className="group cursor-hand-yellow flex flex-col"
                        >
                            {/* Foto Utama Besar */}
                            <div className="aspect-[4/3] w-full overflow-hidden bg-stone-200">
                                <img
                                    src={post.image}
                                    alt={post.title}
                                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                                />
                            </div>

                            {/* Kotak Konten Putih → Biru Navy (Animasi naik dari bawah ke atas) */}
                            <div className="relative z-10 mx-4 -mt-14 flex flex-1 flex-col justify-between overflow-hidden border border-stone-200 bg-white p-6 transition-colors duration-300 group-hover:border-navy sm:mx-5">
                                {/* Lapisan Biru Navy naik dari bawah */}
                                <span
                                    aria-hidden="true"
                                    className="pointer-events-none absolute inset-x-0 bottom-0 h-full translate-y-[calc(100%+32px)] text-navy opacity-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100"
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

                                <div className="relative z-10">
                                    {/* Baris Metadata (Kategori & Tanggal) */}
                                    <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold text-warm-gray transition-colors duration-300 group-hover:text-cream/75">
                                        <span className="inline-flex items-center gap-1.5 font-bold uppercase tracking-wider text-terracotta transition-colors duration-300 group-hover:text-gold">
                                            <span className="h-1.5 w-1.5 bg-current" />
                                            {post.category}
                                        </span>
                                        <span className="text-stone-300 transition-colors duration-300 group-hover:text-white/25">
                                            ||
                                        </span>
                                        <span className="inline-flex items-center gap-1">
                                            <Calendar className="h-3 w-3 text-terracotta transition-colors duration-300 group-hover:text-gold" />
                                            {post.date}
                                        </span>
                                    </div>

                                    {/* Judul Artikel */}
                                    <h3 className="mt-3 font-serif text-xl font-extrabold leading-snug text-charcoal transition-colors duration-300 group-hover:text-cream">
                                        {post.title}
                                    </h3>
                                </div>

                                {/* Baris Bawah Kartu */}
                                <div className="relative z-10 mt-5 flex items-center justify-between border-t border-stone-200 pt-3.5 text-xs font-extrabold tracking-wide text-charcoal transition-colors duration-300 group-hover:border-white/15 group-hover:text-cream">
                                    <span className="inline-flex items-center gap-1">
                                        Selengkapnya
                                        <ChevronRight className="h-3.5 w-3.5 text-terracotta transition-transform duration-300 group-hover:translate-x-1 group-hover:text-gold" />
                                    </span>
                                    <span className="text-[10px] font-medium text-warm-gray transition-colors duration-300 group-hover:text-cream/70">
                                        {post.location}
                                    </span>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>

            {/* MODAL BACA DETAIL JURNAL (SUDUT SIKU TAJAM) */}
            {selectedPost && (
                <div
                    onClick={() => setSelectedPost(null)}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/75 p-4 backdrop-blur-xs"
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-stone-300 bg-cream p-6 text-charcoal sm:p-9"
                    >
                        <button
                            type="button"
                            onClick={() => setSelectedPost(null)}
                            aria-label="Tutup artikel"
                            className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center border border-stone-300 bg-white text-charcoal transition-colors hover:bg-navy hover:text-cream"
                        >
                            <X className="h-4 w-4" />
                        </button>

                        <span
                            className={`inline-block px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest ${selectedPost.categoryTone === "terracotta"
                                ? "bg-terracotta text-cream"
                                : selectedPost.categoryTone === "gold"
                                    ? "bg-gold text-charcoal"
                                    : "bg-navy text-cream"
                                }`}
                        >
                            {selectedPost.category}
                        </span>

                        <h3 className="mt-3 font-serif text-2xl font-extrabold leading-tight sm:text-3xl">
                            {selectedPost.title}
                        </h3>

                        <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-warm-gray">
                            <span className="inline-flex items-center gap-1.5">
                                <Calendar className="h-3.5 w-3.5 text-terracotta" />
                                {selectedPost.date}
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                                <MapPin className="h-3.5 w-3.5 text-terracotta" />
                                {selectedPost.location}
                            </span>
                        </div>

                        <div className="mt-5 aspect-[16/9] w-full overflow-hidden bg-stone-200">
                            <img
                                src={selectedPost.image}
                                alt={selectedPost.title}
                                className="h-full w-full object-cover"
                            />
                        </div>

                        <div className="mt-6 space-y-4 text-sm leading-relaxed text-charcoal/90">
                            {selectedPost.content.map((paragraph, idx) => (
                                <p key={idx}>{paragraph}</p>
                            ))}
                        </div>
                    </div>
                </div>
            )}

        </section>
    );
}