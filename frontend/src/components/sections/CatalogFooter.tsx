export function CatalogFooter() {
    return (
        <footer className="w-full overflow-hidden bg-cream text-charcoal">
            {/* Bagian Atas: Foto Roti */}
            <div className="relative h-64 w-full bg-[#261D17] sm:h-72">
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
                        <path d="M 0,0.12 C 0.22,0.34 0.36,0 0.5,0 C 0.64,0 0.78,0.34 1,0.12 L 1,1 L 0,1 Z" />
                    </clipPath>
                </defs>
            </svg>

            {/* Bagian Bawah: SATU Latar Utuh Naik Mengikuti Lengkungan */}
            <div
                className="relative z-10 -mt-20 w-full bg-cream pt-10 pb-12 text-center sm:-mt-28 sm:pt-12"
                style={{ clipPath: "url(#footer-wave-clip)" }}
            >
                {/* Satu Gambar Sketsa Roti Full Menyambung dari Puncak Lengkungan ke Bawah */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-[0.22] mix-blend-multiply"
                    style={{
                        backgroundImage: "url('/images/patterns/bakery-pattern.jpg')",
                        backgroundSize: "460px auto",
                        backgroundRepeat: "repeat",
                        backgroundPosition: "center top",
                    }}
                />

                {/* Emblem Tengah Tepat di Puncak Lengkungan */}
                <div className="relative z-10 mx-auto flex flex-col items-center px-6">
                    <div className="flex h-24 w-28 flex-col items-center justify-center border-2 border-cream bg-navy px-3 text-center text-cream">
                        <span className="text-[8px] font-bold uppercase tracking-[0.2em] text-gold">
                            ARTISAN
                        </span>
                        <span className="mt-0.5 border-y border-cream/30 py-0.5 font-serif text-xs font-extrabold uppercase tracking-wider">
                            COKO ROTI
                        </span>
                        <span className="mt-0.5 text-[7px] uppercase tracking-widest text-cream/75">
                            FRESH DAILY
                        </span>
                    </div>

                    <h2 className="mt-6 font-serif text-3xl font-black uppercase tracking-tight text-charcoal sm:text-4xl">
                        COKO ROTI BAKERY
                    </h2>

                    <div className="mx-auto mt-2.5 inline-block bg-navy px-5 py-1 text-[10px] font-extrabold uppercase tracking-[0.22em] text-cream">
                        FRESH DAILY PRODUCTS
                    </div>

                    <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.2em] text-warm-gray">
                        KENDAL • WELERI • SEMARANG — © 2026 COKO ROTI
                    </p>
                </div>
            </div>
        </footer>
    );
}