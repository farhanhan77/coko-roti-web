interface MarqueeProps {
    items: string[];
    variant?: "dark" | "gold";
}

export function Marquee({ items, variant = "dark" }: MarqueeProps) {
    const isDark = variant === "dark";

    return (
        <div
            className={`w-full overflow-hidden py-3.5 select-none ${isDark ? "bg-charcoal text-cream" : "bg-gold text-charcoal"
                }`}
        >
            <div className="animate-marquee items-center">
                {[0, 1].map((dupIndex) => (
                    <div
                        key={dupIndex}
                        aria-hidden={dupIndex === 1}
                        className="flex shrink-0 items-center"
                    >
                        {items.map((text, idx) => (
                            <div key={`${dupIndex}-${idx}`} className="flex items-center">
                                <span
                                    className={`px-6 text-xs uppercase tracking-[0.22em] ${isDark ? "font-semibold" : "font-bold"
                                        }`}
                                >
                                    {text}
                                </span>
                                <span
                                    aria-hidden="true"
                                    className={`h-1.5 w-1.5 rounded-full ${isDark ? "bg-gold" : "bg-charcoal"
                                        }`}
                                />
                            </div>
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
}