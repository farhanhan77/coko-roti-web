"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useRef, useState } from "react";

export function KatalogOilButton() {
    const btnRef = useRef<HTMLAnchorElement>(null);
    const [pos, setPos] = useState({ x: -120, y: -120 });
    const [hovered, setHovered] = useState(false);

    const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
        const rect = btnRef.current?.getBoundingClientRect();
        if (!rect) return;
        setPos({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
        });
    };

    return (
        <>
            {/* Filter SVG untuk membuat batas cairan tajam seperti minyak & air */}
            <svg className="pointer-events-none absolute h-0 w-0" aria-hidden="true">
                <defs>
                    <filter id="oil-water-effect">
                        <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
                        <feColorMatrix
                            in="blur"
                            mode="matrix"
                            values="1 0 0 0 0  
                      0 1 0 0 0  
                      0 0 1 0 0  
                      0 0 0 22 -9"
                            result="goo"
                        />
                        <feComposite in="SourceGraphic" in2="goo" operator="atop" />
                    </filter>
                </defs>
            </svg>

            {/* Animasi bentuk acak organik cairan */}
            <style>{`
        @keyframes oil-morph {
          0%, 100% { border-radius: 62% 38% 46% 54% / 60% 44% 56% 40%; }
          33%      { border-radius: 38% 62% 64% 36% / 42% 58% 42% 58%; }
          66%      { border-radius: 52% 48% 34% 66% / 55% 36% 64% 45%; }
        }
        .animate-oil-blob {
          animation: oil-morph 3.2s ease-in-out infinite;
        }
      `}</style>

            {/* Ukuran tombol diperbesar: px-9 py-4 & text-sm */}
            <Link
                ref={btnRef}
                href="/katalog"
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
                onMouseMove={handleMouseMove}
                className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-terracotta px-9 py-4 text-sm font-extrabold uppercase tracking-wider text-cream select-none"
            >
                {/* Wadah Lapisan Minyak & Air */}
                <span
                    aria-hidden="true"
                    style={{ filter: "url(#oil-water-effect)" }}
                    className="pointer-events-none absolute inset-0 overflow-hidden"
                >
                    {/* 1. Tetesan Minyak Kuning Utama */}
                    <span
                        style={{
                            transform: `translate3d(${pos.x - 52}px, ${pos.y - 44}px, 0) scale(${hovered ? 1 : 0
                                })`,
                        }}
                        className="animate-oil-blob absolute h-22 w-26 bg-gold transition-transform duration-150 ease-out"
                    />

                    {/* 2. Tetesan Minyak Kuning Satelit 1 */}
                    <span
                        style={{
                            transform: `translate3d(${pos.x - 74}px, ${pos.y - 20}px, 0) scale(${hovered ? 0.9 : 0
                                })`,
                        }}
                        className="animate-oil-blob absolute h-13 w-15 bg-gold transition-transform duration-300 ease-out"
                    />

                    {/* 3. Tetesan Minyak Kuning Satelit 2 */}
                    <span
                        style={{
                            transform: `translate3d(${pos.x + 26}px, ${pos.y - 28}px, 0) scale(${hovered ? 0.85 : 0
                                })`,
                        }}
                        className="animate-oil-blob absolute h-11 w-12 bg-gold transition-transform duration-500 ease-out"
                    />

                    {/* 4. Kantong Air Terakota di Tengah (Memecah Kuning agar Tidak Menyatu Penuh) */}
                    <span
                        style={{
                            transform: `translate3d(${pos.x - 18}px, ${pos.y - 16}px, 0) scale(${hovered ? 1 : 0
                                })`,
                        }}
                        className="animate-oil-blob absolute h-8 w-9 bg-terracotta transition-transform duration-200 ease-out"
                    />
                </span>

                {/* Ikon dan Teks Tombol Diperbesar */}
                <ShoppingBag className="relative z-10 h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
                <span className="relative z-10 drop-shadow-[0_1px_1px_rgba(0,0,0,0.35)]">
                    KATALOG ROTI
                </span>
            </Link>
        </>
    );
}