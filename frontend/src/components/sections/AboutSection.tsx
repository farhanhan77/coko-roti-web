"use client";

import { useEffect, useState } from "react";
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

interface CursorNavButtonProps {
    onClick: () => void;
    label: string;
    children: React.ReactNode;
}

function CursorNavButton({ onClick, label, children }: CursorNavButtonProps) {
    const [coords, setCoords] = useState({ x: 50, y: 50 });
    const [isHovered, setIsHovered] = useState(false);
    const [isPressed, setIsPressed] = useState(false);

    const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        setCoords({ x, y });
    };

    return (
        <button
            type="button"
            onClick={onClick}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => {
                setIsHovered(false);
                setIsPressed(false);
            }}
            onMouseMove={handleMouseMove}
            onMouseDown={() => setIsPressed(true)}
            onMouseUp={() => setIsPressed(false)}
            aria-label={label}
            style={{
                background: isPressed
                    ? "#0E2A47"
                    : isHovered
                        ? `radial-gradient(circle at ${coords.x}% ${coords.y}%, #D96B43 0%, #B85032 68%)`
                        : "rgba(243, 239, 230, 0.85)",
            }}
            className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-200 select-none ${isPressed
                    ? "scale-90 border-navy text-cream"
                    : isHovered
                        ? "scale-105 border-terracotta text-cream"
                        : "border-stone-400 text-charcoal"
                }`}
        >
            {children}
        </button>
    );
}

export function AboutSection() {
    const [featuredIndex, setFeaturedIndex] = useState(1);

    // Slide otomatis berkelanjutan (kiri ke kanan) setiap 4 detik
    useEffect(() => {
        const timer = setInterval(() => {
            setFeaturedIndex((prev) =>
                prev === 0 ? TESTIMONIALS.length - 1 : prev - 1
            );
        }, 4000);

        return () => clearInterval(timer);
    }, [featuredIndex]);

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
            <style>{`
        @keyframes slide-ltr-smooth {
          0% {
            opacity: 0.25;
            transform: translateX(-28px);
          }
          100% {
            opacity: 1;
            transform: translateX(0);
          }
        }
        .animate-slide-ltr {
          animation: slide-ltr-smooth 0.75s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
      `}</style>

            {/* BLOK 1: SPLIT 50/50 */}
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

            {/* BLOK 2: TESTIMONI ASIMETRIS */}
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

                    <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-10">
                        {/* Dua Testimoni Samping */}
                        <div
                            key={`side-${featuredIndex}`}
                            className="animate-slide-ltr divide-y divide-stone-300 border-t border-b border-stone-300 lg:col-span-7"
                        >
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

                        {/* Testimoni Utama Kanan dengan Tinggi Kontainer Tetap agar Tombol Tidak Bergeser */}
                        <div className="flex flex-col justify-between lg:col-span-5 lg:min-h-[470px] lg:pl-6">
                            <div
                                key={`featured-${featuredReview.id}`}
                                className="animate-slide-ltr"
                            >
                                <div className="aspect-[16/10] w-full overflow-hidden bg-stone-200">
                                    <img
                                        src={featuredReview.image}
                                        alt={featuredReview.name}
                                        className="h-full w-full object-cover"
                                    />
                                </div>

                                <p className="mt-4 min-h-[4.5rem] text-sm leading-relaxed text-charcoal/90">
                                    “{featuredReview.quote}”
                                </p>
                            </div>

                            {/* Baris Bawah Terkunci di Dasar Kolom */}
                            <div className="mt-4 flex items-center justify-between pt-2">
                                <div
                                    key={`meta-${featuredReview.id}`}
                                    className="animate-slide-ltr pr-4"
                                >
                                    <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-charcoal">
                                        — {featuredReview.name}
                                    </p>
                                    <p className="mt-0.5 text-[11px] text-warm-gray">
                                        {featuredReview.role}
                                    </p>
                                </div>

                                <div className="flex shrink-0 items-center gap-2.5">
                                    <CursorNavButton
                                        onClick={handlePrev}
                                        label="Testimoni sebelumnya"
                                    >
                                        <ChevronLeft className="h-4 w-4" />
                                    </CursorNavButton>
                                    <CursorNavButton
                                        onClick={handleNext}
                                        label="Testimoni berikutnya"
                                    >
                                        <ChevronRight className="h-4 w-4" />
                                    </CursorNavButton>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}