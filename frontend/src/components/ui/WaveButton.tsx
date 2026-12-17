"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface WaveButtonProps {
    children: React.ReactNode;
    href?: string;
    onClick?: () => void;
    type?: "button" | "submit" | "reset";
    variant?: "navy" | "cream" | "terracotta";
    showArrow?: boolean;
    className?: string;
}

export function WaveButton({
    children,
    href,
    onClick,
    type = "button",
    variant = "navy",
    showArrow = true,
    className = "",
}: WaveButtonProps) {
    const styles = {
        navy: {
            base: "bg-navy text-cream hover:text-charcoal",
            wave: "text-gold",
            circle:
                "bg-cream text-navy group-hover:bg-charcoal group-hover:text-gold",
        },
        cream: {
            base: "bg-cream text-charcoal hover:text-charcoal",
            wave: "text-gold",
            circle:
                "bg-charcoal text-cream group-hover:bg-charcoal group-hover:text-gold",
        },
        terracotta: {
            base: "bg-terracotta text-cream hover:text-charcoal",
            wave: "text-gold",
            circle:
                "bg-cream text-terracotta group-hover:bg-charcoal group-hover:text-gold",
        },
    }[variant];

    const innerContent = (
        <>
            {/* Gelombang Kuning: benar-benar sembunyi di bawah saat diam */}
            <span
                aria-hidden="true"
                className={`pointer-events-none absolute inset-x-0 bottom-0 h-full translate-y-[calc(100%+32px)] opacity-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100 ${styles.wave}`}
            >
                {/* Puncak Gelombang */}
                <svg
                    viewBox="0 0 240 28"
                    preserveAspectRatio="none"
                    className="absolute -top-6 left-0 h-7 w-full fill-current"
                >
                    <path d="M0,20 C24,2 48,26 76,12 C104,0 132,24 162,10 C190,-2 218,22 240,14 L240,28 L0,28 Z" />
                </svg>
                <span className="block h-full w-full bg-current" />
            </span>

            {/* Teks Tombol */}
            <span className="relative z-10 transition-colors duration-300">
                {children}
            </span>

            {/* Lingkaran Panah: getar terpisah + panah bergeser masuk dari kanan */}
            {showArrow && (
                <span
                    className={`group-hover:animate-arrow-circle relative z-10 flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full transition-colors duration-300 ${styles.circle}`}
                >
                    {/* Panah awal: keluar ke kiri saat hover */}
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-out group-hover:-translate-x-7" />
                    {/* Panah baru: bergeser masuk dari kanan saat hover */}
                    <ArrowRight className="absolute h-4 w-4 translate-x-7 transition-transform duration-300 ease-out group-hover:translate-x-0" />
                </span>
            )}
        </>
    );

    const sharedClasses = `group hover:animate-btn-shake relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full px-6 py-2.5 text-xs font-extrabold uppercase tracking-wider transition-colors duration-300 select-none ${styles.base} ${className}`;

    if (href) {
        return (
            <Link href={href} className={sharedClasses}>
                {innerContent}
            </Link>
        );
    }

    return (
        <button type={type} onClick={onClick} className={sharedClasses}>
            {innerContent}
        </button>
    );
}