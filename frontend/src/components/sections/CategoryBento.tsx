import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface CategoryItem {
    title: string;
    subtitle: string;
    image: string;
    href: string;
}

const CATEGORIES: Record<
    "rotiManis" | "rotiTawar" | "kuePastri" | "suplaiMitra",
    CategoryItem
> = {
    rotiManis: {
        title: "Roti Manis",
        subtitle: "Isian cokelat lumer, keju, dan krim klasik",
        image: "/images/catalogcategories/roti-manis.jpg",
        href: "/#katalog",
    },
    rotiTawar: {
        title: "Roti Tawar",
        subtitle: "Tekstur lembut berserat untuk sarapan keluarga",
        image: "/images/catalogcategories/roti-tawar.jpg",
        href: "/#katalog",
    },
    kuePastri: {
        title: "Kue & Pastri",
        subtitle: "Croissant mentega berlapis & brownies panggang",
        image: "/images/catalogcategories/kue-dan-pastri.jpg",
        href: "/#katalog",
    },
    suplaiMitra: {
        title: "Suplai Mitra",
        subtitle: "Paket burger bun & roti grosir untuk kafe",
        image: "/images/catalogcategories/suplai-mitra.jpg",
        href: "/#kemitraan",
    },
};

function BentoCard({
    item,
    className = "",
}: {
    item: CategoryItem;
    className?: string;
}) {
    return (
        <Link
            href={item.href}
            className={`group relative flex flex-col justify-end overflow-hidden rounded-2xl bg-[#261D17] p-6 md:p-8 ${className}`}
        >
            {/* Foto Latar Kategori */}
            <img
                src={item.image}
                alt={item.title}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />

            {/* Overlay Gelap Tipis di Bawah agar Teks Kontras */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                    background:
                        "linear-gradient(180deg, rgba(28,25,23,0.05) 35%, rgba(28,25,23,0.82) 100%)",
                }}
            />

            {/* Konten Bawah Kartu */}
            <div className="relative z-10 flex items-end justify-between gap-4">
                <div>
                    <h3 className="font-serif text-2xl font-bold tracking-tight text-cream md:text-3xl">
                        {item.title}
                    </h3>
                    <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-cream/80 md:text-sm">
                        {item.subtitle}
                    </p>
                </div>

                <span
                    aria-hidden="true"
                >
                    <span className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-terracotta text-cream transition-colors duration-300 group-hover:bg-gold group-hover:text-charcoal">
                        {/* Panah awal: keluar menyerong ke kanan-atas */}
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 ease-out group-hover:-translate-y-7 group-hover:translate-x-7" />
                        {/* Panah baru: masuk menyerong dari kiri-bawah */}
                        <ArrowUpRight className="absolute h-4 w-4 -translate-x-7 translate-y-7 transition-transform duration-300 ease-out group-hover:translate-x-0 group-hover:translate-y-0" />
                    </span>
                </span>
            </div>
        </Link>
    );
}

export function CategoryBento() {
    return (
        <section
            id="kategori"
            className="relative w-full overflow-hidden bg-cream py-20 md:py-28"
        >
            {/* Pola Ilustrasi Roti Tipis di Latar Belakang */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-repeat opacity-15"
                style={{
                    backgroundImage: "url('/images/patterns/bakery-pattern.jpg')",
                    backgroundSize: "420px auto",
                }}
            />

            <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10">
                {/* Header Section */}
                <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.22em] text-terracotta">
                            KOLEKSI PANGGANGAN
                        </p>
                        <h2 className="mt-2 font-serif text-3xl font-extrabold tracking-tight text-charcoal md:text-5xl">
                            Pilihan Kategori Roti
                        </h2>
                    </div>
                    <p className="max-w-md text-sm leading-relaxed text-warm-gray">
                        Diproses dari tepung gandum pilihan dan cokelat asli setiap pagi
                        untuk kebutuhan rumah tangga maupun mitra usaha.
                    </p>
                </div>

                {/* Bento Grid Asimetris 4 Kartu */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                    {/* Kiri: 1 Kartu Tinggi (Roti Manis) */}
                    <BentoCard
                        item={CATEGORIES.rotiManis}
                        className="min-h-[380px] lg:col-span-5 lg:min-h-[560px]"
                    />

                    {/* Kanan: 1 Kartu Lebar Atas + 2 Kartu Sejajar Bawah */}
                    <div className="flex flex-col gap-6 lg:col-span-7">
                        <BentoCard
                            item={CATEGORIES.rotiTawar}
                            className="min-h-[268px] flex-1"
                        />

                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                            <BentoCard
                                item={CATEGORIES.kuePastri}
                                className="min-h-[268px]"
                            />
                            <BentoCard
                                item={CATEGORIES.suplaiMitra}
                                className="min-h-[268px]"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}