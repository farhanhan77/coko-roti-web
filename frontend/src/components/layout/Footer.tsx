import Link from "next/link";
import { WaveButton } from "@/components/ui/WaveButton";

export function Footer() {
    return (
        <footer id="kontak" className="w-full bg-charcoal text-cream">
            {/* Strip Foto Lebar: Proses Mengeluarkan Roti dari Oven */}
            <div className="relative h-64 w-full overflow-hidden sm:h-80 md:h-96">
                <img
                    src="/images/about/oven-strip.jpg"
                    alt="Tangan baker mengeluarkan roti hangat dari oven Coko Roti"
                    className="h-full w-full object-cover object-center"
                />
            </div>

            {/* Konten Utama Footer */}
            <div className="mx-auto max-w-7xl px-6 pt-16 pb-10 md:px-10 md:pt-20">
                {/* Baris 1: Tagline Brand */}
                <div className="flex flex-col justify-between gap-6 pb-12 md:flex-row md:items-center">
                    <h2 className="max-w-lg font-serif text-2xl font-extrabold uppercase leading-tight tracking-tight text-cream sm:text-3xl">
                        COKO ROTI — PANGGANGAN SEGAR,
                        <br />
                        KEHANGATAN YANG BERTAHAN LAMA.
                    </h2>

                    <p className="text-xs uppercase tracking-[0.22em] text-cream/60">
                        Dapur Sentral &amp; Ritel • 100% Halal
                    </p>
                </div>

                {/* Baris 2: Navigasi Horizontal dengan Garis Tipis Atas-Bawah */}
                <div className="grid grid-cols-2 gap-4 border-t border-b border-white/15 py-5 text-xs font-medium text-cream/80 sm:grid-cols-4">
                    <Link href="/" className="transition-colors hover:text-gold">
                        Beranda
                    </Link>
                    <Link
                        href="/#tentang-kami"
                        className="transition-colors hover:text-gold"
                    >
                        Tentang Kami
                    </Link>
                    <Link href="/katalog" className="transition-colors hover:text-gold">
                        Katalog &amp; Harga
                    </Link>
                    <Link
                        href="/#kemitraan"
                        className="text-left transition-colors hover:text-gold sm:text-right"
                    >
                        Program Kemitraan
                    </Link>
                </div>

                {/* Baris 3: Jam Operasional, Tombol Katalog Tengah, & Kontak */}
                <div className="mt-10 grid grid-cols-1 items-center gap-8 text-xs text-cream/75 md:grid-cols-3">
                    {/* Kiri: Jam & Alamat */}
                    <div className="space-y-1">
                        <p className="font-semibold text-cream">
                            Senin – Minggu : 06.00 – 21.00 WIB
                        </p>
                        <p>Jl. Raya Utama No. 45, Kendal – Jawa Tengah</p>
                    </div>

                    {/* Tengah: Tombol Kapsul Katalog */}
                    <div className="flex md:justify-center">
                        <Link
                            href="/katalog"
                        >
                            <WaveButton type="submit" variant="cream">
                                Buka Katalog Roti
                            </WaveButton>
                        </Link>
                    </div>

                    {/* Kanan: Email & Telepon/WhatsApp */}
                    <div className="space-y-1 md:text-right">
                        <p className="font-semibold text-cream">halo@cokoroti.id</p>
                        <p>+62 812-3456-7890 (WhatsApp &amp; Mitra)</p>
                    </div>
                </div>
            </div>

            {/* Baris 4: Wordmark Raksasa COKO ROTI di Tepi Paling Bawah */}
            <div
                aria-hidden="true"
                className="mt-8 w-full select-none overflow-hidden text-center"
            >
                <p className="font-serif text-[17.5vw] font-black uppercase leading-[0.76] tracking-tighter text-cream">
                    COKO ROTI
                </p>
            </div>
        </footer>
    );
}