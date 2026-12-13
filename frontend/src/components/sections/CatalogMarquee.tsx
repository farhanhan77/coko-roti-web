interface CatalogMarqueeProps {
    items: string[];
    direction?: "left" | "right";
    variant?: "navy" | "charcoal";
}

export function CatalogMarquee({
    items,
    direction = "left",
    variant = "navy",
}: CatalogMarqueeProps) {
    const repeatedItems = [...items, ...items, ...items, ...items];

    const bgStyle =
        variant === "navy"
            ? "bg-[#081A2D] text-cream border-y border-white/10"
            : "bg-charcoal text-cream border-y border-white/10";

    return (
        <div className={`w-full overflow-hidden py-3 select-none ${bgStyle}`}>
            <style>{`
        @keyframes coko-marquee-left {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        @keyframes coko-marquee-right {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0%); }
        }
      `}</style>

            <div
                className="flex w-max whitespace-nowrap"
                style={{
                    animation: `${direction === "left"
                            ? "coko-marquee-left"
                            : "coko-marquee-right"
                        } 28s linear infinite`,
                }}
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