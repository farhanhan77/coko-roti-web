import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export function CatalogHeader() {
    return (
        <header className="w-full bg-navy text-cream">
            <div className="grid w-full grid-cols-1 lg:h-[640px] lg:grid-cols-12">
                {/* KOLOM KIRI (3 Kolom) */}
                <div className="flex h-full min-h-0 flex-col lg:col-span-3">
                    {/* Tinggi dikunci lg:h-[300px] agar sejajar lurus dengan kotak judul tengah */}
                    <div className="h-60 w-full shrink-0 overflow-hidden bg-[#173657] lg:h-[300px]">
                        <img
                            src="/images/catalog/header-rak.jpg"
                            alt="Rak panggangan harian Coko Roti"
                            className="h-full w-full object-cover"
                        />
                    </div>

                    <div className="flex min-h-0 flex-1 flex-col justify-between bg-[#0B2239] p-7 lg:p-8">
                        <div>
                            <h2 className="font-serif text-4xl font-black leading-[0.95] tracking-tight text-cream sm:text-[3.1rem]">
                                Fresh
                                <br />
                                Baked
                            </h2>
                            <p className="mt-3.5 text-sm leading-relaxed text-cream/85 lg:text-[15px]">
                                Dipanggang setiap pukul 03.00 WIB dengan tepung pilihan dan
                                mentega asli tanpa pengawet.
                            </p>
                        </div>

                        <Link
                            href="/"
                            className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-gold transition-opacity hover:opacity-80"
                        >
                            <ArrowLeft className="h-3.5 w-3.5" />
                            <span>Kembali ke Beranda</span>
                        </Link>
                    </div>
                </div>

                {/* KOLOM TENGAH (4 Kolom) */}
                <div className="flex h-full min-h-0 flex-col lg:col-span-4">
                    {/* Tinggi disamakan persis lg:h-[300px] dengan foto kiri atas */}
                    <div className="flex shrink-0 flex-col justify-end bg-navy px-7 pt-24 pb-7 lg:h-[300px] lg:px-10">
                        <p className="mb-2 text-xs font-bold uppercase tracking-[0.24em] text-gold">
                            ETALASE &amp; PEMESANAN
                        </p>
                        <h1 className="font-serif text-5xl font-black leading-[0.92] tracking-tight text-cream sm:text-6xl lg:text-[4.6rem]">
                            Coko
                            <br />
                            Roti
                        </h1>
                    </div>

                    <div className="shrink-0 bg-[#081A2D] px-7 py-5 lg:px-10">
                        <p className="text-sm leading-relaxed text-cream/90">
                            Pilih varian roti harian untuk keluarga maupun paket suplai rutin
                            kafe dan agen reseller. Klik kartu produk untuk detail komposisi.
                        </p>
                    </div>

                    <div className="min-h-[200px] flex-1 overflow-hidden bg-[#173657] lg:min-h-0">
                        <img
                            src="/images/catalog/header-adonan.jpg"
                            alt="Proses menguleni adonan roti"
                            className="h-full w-full object-cover"
                        />
                    </div>
                </div>

                {/* KOLOM KANAN (5 Kolom) */}
                <div className="relative h-80 overflow-hidden bg-[#173657] lg:col-span-5 lg:h-full">
                    <img
                        src="/images/catalog/header-pastry.jpg"
                        alt="Koleksi croissant dan pastry Coko Roti"
                        className="h-full w-full object-cover"
                    />
                </div>
            </div>
        </header>
    );
}