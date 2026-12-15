"use client";

import { useEffect, useRef } from "react";

interface CatalogMarqueeProps {
    items: string[];
    direction?: "left" | "right";
    variant?: "navy" | "charcoal" | "dark";
}

export function CatalogMarquee({
    items,
    direction = "left",
    variant = "navy",
}: CatalogMarqueeProps) {
    const trackRef = useRef<HTMLDivElement>(null);
    const offsetRef = useRef(0);
    const velocityBoostRef = useRef(0);
    const lastScrollYRef = useRef(0);

    useEffect(() => {
        lastScrollYRef.current = window.scrollY;

        const handleScroll = () => {
            const currentY = window.scrollY;
            const delta = Math.abs(currentY - lastScrollYRef.current);
            lastScrollYRef.current = currentY;
            // Tambah dorongan kecepatan proporsional dengan kecepatan scroll
            velocityBoostRef.current = Math.min(
                velocityBoostRef.current + delta * 0.03,
                3.5);
        };

        window.addEventListener("scroll", handleScroll, { passive: true });

        let rafId: number;
        const baseSpeed = 0.65; // kecepatan normal santai

        const animate = () => {
            const track = trackRef.current;
            if (track) {
                const halfWidth = track.scrollWidth / 2;
                if (halfWidth > 0) {
                    const step = baseSpeed + velocityBoostRef.current;
                    offsetRef.current += direction === "left" ? -step : step;

                    // Loop mulus tanpa putus
                    if (offsetRef.current <= -halfWidth) {
                        offsetRef.current += halfWidth;
                    } else if (offsetRef.current >= 0) {
                        offsetRef.current -= halfWidth;
                    }

                    track.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
                }
            }

            // Redam dorongan kecepatan secara halus saat user berhenti scroll
            velocityBoostRef.current *= 0.88;
            if (velocityBoostRef.current < 0.01) velocityBoostRef.current = 0;

            rafId = requestAnimationFrame(animate);
        };

        rafId = requestAnimationFrame(animate);

        return () => {
            window.removeEventListener("scroll", handleScroll);
            cancelAnimationFrame(rafId);
        };
    }, [direction]);

    const repeatedItems = [...items, ...items, ...items, ...items];

    const bgStyle =
        variant === "navy"
            ? "bg-[#081A2D] text-cream border-y border-white/10"
            : "bg-charcoal text-cream border-y border-white/10";

    return (
        <div className={`w-full overflow-hidden py-3 select-none ${bgStyle}`}>
            <div
                ref={trackRef}
                className="flex w-max whitespace-nowrap will-change-transform"
            >
                {repeatedItems.map((text, idx) => (
                    <div key={idx} className="flex items-center">
                        <span className="px-6 text-[11px] font-extrabold uppercase tracking-[0.24em]">
                            {text}
                        </span>
                        <span className="h-1.5 w-1.5 bg-gold" aria-hidden="true" />
                    </div>
                ))}
            </div>
        </div>
    );
}