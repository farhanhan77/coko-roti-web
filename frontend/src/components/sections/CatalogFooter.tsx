export function CatalogFooter() {
    return (
        <footer className="w-full overflow-hidden bg-cream text-charcoal">
            {/* Bagian Atas: Foto Roti Lebih Ramping */}
            <div className="relative h-40 w-full bg-[#261D17] sm:h-48">
                <img
                    src="/images/catalog/footer-banner.jpg"
                    alt="Aneka roti segar Coko Roti"
                    className="h-full w-full object-cover object-center"
                />
            </div>

            {/* SVG ClipPath untuk Bentuk Lengkungan */}
            <svg width="0" height="0" aria-hidden="true" className="absolute">
                <defs>
                    <clipPath id="footer-wave-clip" clipPathUnits="objectBoundingBox">
                        <path d="M 0,0.14 C 0.22,0.38 0.36,0 0.5,0 C 0.64,0 0.78,0.38 1,0.14 L 1,1 L 0,1 Z" />
                    </clipPath>
                </defs>
            </svg>

            {/* Bagian Bawah: Lebih Padat & Ramping */}
            <div
                className="relative z-10 -mt-14 w-full bg-cream pt-6 pb-7 text-center sm:-mt-20 sm:pt-8 sm:pb-8"
                style={{ clipPath: "url(#footer-wave-clip)" }}
            >
                {/* Pola Sketsa Roti */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-[0.22] mix-blend-multiply"
                    style={{
                        backgroundImage: "url('/images/patterns/bakery-pattern.jpg')",
                        backgroundSize: "380px auto",
                        backgroundRepeat: "repeat",
                        backgroundPosition: "center top",
                    }}
                />

                {/* Konten Tengah Lebih Kompak */}
                <div className="relative z-10 mx-auto flex flex-col items-center px-6">
                    <div className="flex h-20 w-24 flex-col items-center justify-center border-2 border-cream bg-navy px-2.5 text-center text-cream">
                        <span className="text-[7px] font-bold uppercase tracking-[0.2em] text-gold">
                            ARTISAN
                        </span>
                        <span className="mt-0.5 border-y border-cream/30 py-0.5 font-serif text-[11px] font-extrabold uppercase tracking-wider">
                            COKO ROTI
                        </span>
                        <span className="mt-0.5 text-[6px] uppercase tracking-widest text-cream/75">
                            FRESH DAILY
                        </span>
                    </div>

                    <h2 className="mt-3.5 font-serif text-2xl font-black uppercase tracking-tight text-charcoal sm:text-3xl">
                        COKO ROTI BAKERY
                    </h2>

                    <div className="mx-auto mt-1.5 inline-block bg-navy px-4 py-0.5 text-[9px] font-extrabold uppercase tracking-[0.22em] text-cream">
                        FRESH DAILY PRODUCTS
                    </div>

                    <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.2em] text-warm-gray">
                        KENDAL • WELERI • SEMARANG — © 2026 COKO ROTI
                    </p>
                </div>
            </div>
        </footer>
    );
}