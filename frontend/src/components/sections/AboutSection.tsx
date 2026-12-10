"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const TESTIMONIALS = [
    {
        id: 1,
        name: "NADIA KUSUMA",
        role: "Pelanggan Harian • Roti Sobek Cokelat Keju",
        quote:
            "Serat rotinya lembut banget dan tetap empuk sampai besok pagi. Cokelatnya pekat, nggak bikin enek sama sekali.",
        image: "/images/testimonials/pelanggan-1.jpg",
    },
    {
        id: 2,
        name: "DIMAS PRATAMA",
        role: "Owner Kopi Ruang Sudut • Mitra Suplai",
        quote:
            "Sejak pakai suplai croissant dan burger bun dari Coko Roti, komplain soal roti keras di kedai kami nol. Pengiriman subuhnya selalu tepat waktu.",
        image: "/images/testimonials/pelanggan-2.jpg",
    },
    {
        id: 3,
        name: "CLARA WIJAYA",
        role: "Pelanggan Ritel • Brownies & Coko Lava",
        quote:
            "Selalu jadi andalan buat suguhan tamu di rumah. Wangi mentega panggangnya langsung kerasa begitu kotaknya dibuka.",
        image: "/images/testimonials/pelanggan-3.jpg",
    },
];

function BakeryEmblem({ className = "h-12 w-12" }: { className?: string }) {
    return (
        <svg
            viewBox="0 0 64 64"
            fill="none"
            aria-hidden="true"
            className={className}
        >
            <ellipse
                cx="32"
                cy="32"
                rx="12"
                ry="24"
                stroke="currentColor"
                strokeWidth="1.2"
            />
            <ellipse
                cx="24"
                cy="32"
                rx="12"
                ry="24"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeOpacity="0.6"
            />
            <ellipse
                cx="40"
                cy="32"
                rx="12"
                ry="24"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeOpacity="0.6"
            />
            <circle cx="8" cy="32" r="2" fill="currentColor" />
            <circle cx="56" cy="32" r="2" fill="currentColor" />
        </svg>
    );
}

export function AboutSection() {
    const [featuredIndex, setFeaturedIndex] = useState(1);

    const handlePrev = () => {
        setFeaturedIndex((prev) =>
            prev === 0 ? TESTIMONIALS.length - 1 : prev - 1
        );
    };

    const handleNext = () => {
        setFeaturedIndex((prev) =>
            prev === TESTIMONIALS.length - 1 ? 0 : prev + 1
        );
    };

    const sideReviews = TESTIMONIALS.filter((_, idx) => idx !== featuredIndex);
    const featuredReview = TESTIMONIALS[featuredIndex];

    return (
        <section id="tentang-kami" className="w-full bg-cream text-charcoal">
            {/* BLOK 1: SPLIT 50/50 (KIRI SOLID NAVY, KANAN FOTO DAPUR PENUH) */}
            <div className="grid min-h-[640px] w-full grid-cols-1 lg:grid-cols-2">
                <div className="flex flex-col justify-between bg-navy px-8 py-14 text-cream sm:px-14 sm:py-16 lg:px-20 lg:py-20">
                    <div>
                        <p className="mb-3 text-xs font-bold uppercase tracking-[0.24em] text-gold sm:text-sm">
                            TENTANG COKO ROTI
                        </p>
                        <h2 className="font-serif text-4xl font-extrabold uppercase leading-[1.02] tracking-tight text-cream sm:text-5xl lg:text-[3.5rem]">
                            KEJUJURAN RASA
                            <br />
                            DI SETIAP
                            <br />
                            LAPISAN.
                        </h2>
                    </div>

                    <div className="my-10 text-cream/85">
                        <BakeryEmblem className="h-16 w-16" />
                    </div>

                    <div className="max-w-md space-y-4 text-base leading-relaxed text-cream/90 sm:text-lg">
                        <p>
                            Dimulai dari dapur produksi setiap pukul 03.00 WIB, kami menguleni
                            tepung gandum pilihan, mentega asli, dan cokelat pekat tanpa
                            tambahan bahan pengawet.
                        </p>
                        <p className="text-cream/75">
                            Melayani panggangan segar harian untuk keluarga sekaligus pasokan
                            terjadwal bagi kafe, kedai kopi, dan mitra usaha kuliner.
                        </p>
                    </div>
                </div>

                <div className="relative min-h-[420px] w-full bg-[#261D17] lg:min-h-full">
                    <img
                        src="/images/about/dapur-coko-roti.jpg"
                        alt="Kepala baker Coko Roti menyiapkan panggangan segar"
                        className="h-full w-full object-cover object-center"
                    />
                </div>
            </div>

            {/* BLOK 2: TESTIMONI ASIMETRIS DENGAN ILUSTRASI BESAR DI KIRI TANPA GARIS BATAS */}
            <div className="relative w-full overflow-hidden">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 hidden w-[620px] bg-repeat-y opacity-45 mix-blend-multiply lg:block xl:w-[780px]"
                    style={{
                        backgroundImage: "url('/images/patterns/backgroun23.jpg')",
                        backgroundSize: "100% auto",
                        backgroundPosition: "left top",
                        WebkitMaskImage:
                            "linear-gradient(to right, rgba(0,0,0,1) 32%, rgba(0,0,0,0) 92%)",
                        maskImage:
                            "linear-gradient(to right, rgba(0,0,0,1) 32%, rgba(0,0,0,0) 92%)",
                    }}
                />

                <div className="relative z-10 mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
                    <div className="mb-14 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
                        <div className="flex items-start gap-6 lg:col-span-5">
                            <p className="text-xs font-semibold leading-snug text-warm-gray">
                                Cerita dari
                                <br />
                                pelanggan &amp; mitra
                            </p>
                            <div className="flex items-center gap-4 pt-2">
                                <BakeryEmblem className="h-10 w-10 text-charcoal/70" />
                                <p className="max-w-[190px] text-[11px] leading-relaxed text-warm-gray">
                                    Setiap batch dipanggang dengan standar gramasi yang sama untuk
                                    menjaga kualitas rasa.
                                </p>
                            </div>
                        </div>

                        <div className="lg:col-span-7 lg:text-right">
                            <h3 className="font-serif text-3xl font-extrabold uppercase leading-[0.98] tracking-tight text-charcoal sm:text-5xl">
                                HANGAT DARI DAPUR KAMI
                                <br />
                                KE MEJA ANDA.
                            </h3>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
                        <div className="divide-y divide-stone-300 border-t border-b border-stone-300 lg:col-span-7">
                            {sideReviews.map((review) => (
                                <article
                                    key={review.id}
                                    className="flex flex-col gap-6 py-7 sm:flex-row sm:items-start"
                                >
                                    <div className="w-full shrink-0 sm:w-44">
                                        <div className="aspect-square w-full overflow-hidden bg-stone-200">
                                            <img
                                                src={review.image}
                                                alt={review.name}
                                                className="h-full w-full object-cover"
                                            />
                                        </div>
                                        <p className="mt-2 text-[10px] tracking-wide text-warm-gray">
                                            {review.role}
                                        </p>
                                    </div>

                                    <div className="flex flex-1 flex-col justify-between pt-1">
                                        <p className="text-sm leading-relaxed text-charcoal/90">
                                            “{review.quote}”
                                        </p>
                                        <p className="mt-5 text-xs font-extrabold uppercase tracking-[0.16em] text-charcoal">
                                            — {review.name}
                                        </p>
                                    </div>
                                </article>
                            ))}
                        </div>

                        <div className="flex flex-col justify-between lg:col-span-5 lg:pl-6">
                            <div>
                                <div className="aspect-[16/10] w-full overflow-hidden bg-stone-200">
                                    <img
                                        src={featuredReview.image}
                                        alt={featuredReview.name}
                                        className="h-full w-full object-cover"
                                    />
                                </div>

                                <p className="mt-4 text-sm leading-relaxed text-charcoal/90">
                                    “{featuredReview.quote}”
                                </p>

                                <div className="mt-3 flex items-center justify-between">
                                    <div>
                                        <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-charcoal">
                                            — {featuredReview.name}
                                        </p>
                                        <p className="mt-0.5 text-[11px] text-warm-gray">
                                            {featuredReview.role}
                                        </p>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <button
                                            type="button"
                                            onClick={handlePrev}
                                            aria-label="Testimoni sebelumnya"
                                            className="flex h-9 w-9 items-center justify-center rounded-full border border-stone-400 bg-cream/80 text-charcoal transition-colors hover:border-charcoal"
                                        >
                                            <ChevronLeft className="h-4 w-4" />
                                        </button>
                                        <button
                                            type="button"
                                            onClick={handleNext}
                                            aria-label="Testimoni berikutnya"
                                            className="flex h-9 w-9 items-center justify-center rounded-full bg-terracotta text-cream transition-opacity hover:opacity-90"
                                        >
                                            <ChevronRight className="h-4 w-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}