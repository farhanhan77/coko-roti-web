"use client";

import { useState } from "react";
import {
    ChevronLeft,
    ChevronRight,
    Star,
    ShoppingBag,
    Eye,
    X,
    Plus,
    Minus,
    Send,
} from "lucide-react";

export interface ProductItem {
    id: string;
    name: string;
    category: string;
    price: number;
    unit: string;
    rating: string;
    shortDesc: string;
    fullDesc: string;
    ingredients: string[];
    image: string;
}

const MENU_CATEGORIES = [
    {
        id: "semua",
        label: "SEMUA MENU",
        image: "/images/categories/semua-roti.png",
    },
    {
        id: "roti-tawar",
        label: "ROTI TAWAR",
        image: "/images/categories/cat-tawar.png",
    },
    {
        id: "roti-manis",
        label: "ROTI MANIS",
        image: "/images/categories/cat-manis.png",
    },
    {
        id: "pastry",
        label: "PASTRY",
        image: "/images/categories/cat-pastry.png",
    },
    {
        id: "cake-brownies",
        label: "BROWNIES",
        image: "/images/categories/cat-brownies.png",
    },
    {
        id: "suplai-mitra",
        label: "BURGER BUN",
        image: "/images/categories/cat-bun.png",
    },
];

const PRODUCTS: ProductItem[] = [
    {
        id: "coko-lava-bun",
        name: "Coko Lava Signature",
        category: "roti-manis",
        price: 12000,
        unit: "pcs",
        rating: "4.9",
        shortDesc: "Roti lembut isi cokelat lumer pekat dengan taburan bubuk kakao.",
        fullDesc:
            "Adonan brioche lembut yang dipanggang hingga keemasan dengan isian ganache cokelat hitam Belgia yang lumer saat hangat.",
        ingredients: ["Tepung Protein Tinggi", "Dark Chocolate 65%", "Mentega Asli", "Susu Segar"],
        image: "/images/products/coko-lava-bun.jpg",
    },
    {
        id: "roti-tawar-kupas",
        name: "Roti Tawar Kupas Susu",
        category: "roti-tawar",
        price: 18000,
        unit: "pack (10 slice)",
        rating: "4.8",
        shortDesc: "Serat halus dan lembap tanpa pinggiran, cocok untuk sarapan keluarga.",
        fullDesc:
            "Dipanggang menggunakan metode Yudane agar kelembapan alami roti bertahan hingga 3 hari tanpa bahan pengawet.",
        ingredients: ["Tepung Gandum", "Susu Bubuk Full Cream", "Mentega", "Ragi Alami"],
        image: "/images/products/roti-tawar-kupas.jpg",
    },
    {
        id: "roti-sobek-cokelat",
        name: "Roti Sobek Cokelat Keju",
        category: "roti-manis",
        price: 28000,
        unit: "box (9 potong)",
        rating: "4.9",
        shortDesc: "Kombinasi pasta cokelat pekat dan parutan keju cheddar melimpah.",
        fullDesc:
            "Sembilan bagian roti sobek empuk dengan dua varian isian favorit dalam satu kotak hangat.",
        ingredients: ["Tepung Terigu", "Cokelat Pasta", "Keju Cheddar", "Kuning Telur"],
        image: "/images/products/roti-sobek.jpg",
    },
    {
        id: "butter-croissant",
        name: "French Butter Croissant",
        category: "pastry",
        price: 16000,
        unit: "pcs",
        rating: "4.9",
        shortDesc: "Lapisan renyah beraroma mentega asli dengan rongga sarang lebah.",
        fullDesc:
            "Proses laminasi 27 lapisan menggunakan mentega fermentasi untuk menghasilkan tekstur luar renyah dan dalam lembut.",
        ingredients: ["Unsalted Butter", "Tepung Prancis", "Gula Tebu", "Garam Laut"],
        image: "/images/products/croissant.jpg",
    },
    {
        id: "roti-tawar-gandum",
        name: "Roti Tawar Gandum Utuh",
        category: "roti-tawar",
        price: 22000,
        unit: "pack (10 slice)",
        rating: "4.8",
        shortDesc: "Kaya serat dengan campuran biji gandum utuh dan madu hutan.",
        fullDesc:
            "Pilihan tepat untuk menu diet sehat dan roti panggang dengan indeks glikemik lebih rendah.",
        ingredients: ["Whole Wheat Flour", "Madu Murni", "Oat", "Minyak Zaitun"],
        image: "/images/products/roti-tawar-gandum.jpg",
    },
    {
        id: "fudgy-brownies",
        name: "Fudgy Almond Brownies",
        category: "cake-brownies",
        price: 45000,
        unit: "box (20x10 cm)",
        rating: "5.0",
        shortDesc: "Tekstur padat fudgy dengan lapisan shiny crust dan kacang almond.",
        fullDesc:
            "Dipanggang perlahan agar bagian dalamnya tetap lembap pekat dengan potongan kacang almond panggang di atasnya.",
        ingredients: ["Couverture Chocolate", "Mentega", "Telur Ayam Kampung", "Almond Slice"],
        image: "/images/products/brownies.jpg",
    },
    {
        id: "roti-krim-moka",
        name: "Roti Jadul Krim Moka",
        category: "roti-manis",
        price: 11000,
        unit: "pcs",
        rating: "4.7",
        shortDesc: "Olesan krim moka klasik dengan taburan meses cokelat renyah.",
        fullDesc:
            "Resep klasik sejak hari pertama dapur Coko Roti berdiri, menggunakan ekstrak kopi sangrai asli.",
        ingredients: ["Tepung Terigu", "Krim Mentega Moka", "Meses Cokelat", "Susu"],
        image: "/images/products/roti-krim-moka.jpg",
    },
    {
        id: "sesame-burger-bun",
        name: "Brioche Burger Bun (Mitra)",
        category: "suplai-mitra",
        price: 25000,
        unit: "pack (6 pcs)",
        rating: "4.9",
        shortDesc: "Roti burger kokoh namun empuk, tidak mudah hancur terkena saus.",
        fullDesc:
            "Diformulasikan khusus untuk kebutuhan kedai burger dan kafe agar tetap kokoh menopang patty dan saus panas.",
        ingredients: ["Tepung Protein Tinggi", "Mentega", "Telur", "Wijen Putih"],
        image: "/images/products/burger-bun.jpg",
    },
];

export function ProductCatalog() {
    const [activeCatIndex, setActiveCatIndex] = useState(0);
    const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(
        null
    );
    const [cart, setCart] = useState<Record<string, number>>({});

    const activeCategory = MENU_CATEGORIES[activeCatIndex];

    const filteredProducts =
        activeCategory.id === "semua"
            ? PRODUCTS
            : PRODUCTS.filter((p) => p.category === activeCategory.id);

    const handlePrevCat = () => {
        setActiveCatIndex((prev) =>
            prev === 0 ? MENU_CATEGORIES.length - 1 : prev - 1
        );
    };

    const handleNextCat = () => {
        setActiveCatIndex((prev) =>
            prev === MENU_CATEGORIES.length - 1 ? 0 : prev + 1
        );
    };

    const updateCart = (id: string, delta: number) => {
        const nextQty = (cart[id] || 0) + delta;
        const nextCart = { ...cart };

        if (nextQty <= 0) {
            delete nextCart[id];
        } else {
            nextCart[id] = nextQty;
        }

        setCart(nextCart);
        if (typeof window !== "undefined") {
            window.localStorage.setItem("coko_roti_cart", JSON.stringify(nextCart));
            window.dispatchEvent(new Event("coko-cart-updated"));
        }
    };

    const totalItems = Object.values(cart).reduce((a, b) => a + b, 0);
    const totalPrice = Object.entries(cart).reduce((sum, [id, qty]) => {
        const item = PRODUCTS.find((p) => p.id === id);
        return sum + (item ? item.price * qty : 0);
    }, 0);

    const handleWhatsAppCheckout = () => {
        const lines = Object.entries(cart)
            .map(([id, qty]) => {
                const item = PRODUCTS.find((p) => p.id === id);
                if (!item) return "";
                return `• ${item.name} (${qty} ${item.unit}) = Rp ${(
                    item.price * qty
                ).toLocaleString("id-ID")}`;
            })
            .filter(Boolean);

        const text = `Halo Coko Roti, saya ingin memesan dari Katalog Website:\n\n${lines.join(
            "\n"
        )}\n\n*Total Estimasi: Rp ${totalPrice.toLocaleString(
            "id-ID"
        )}*\nMohon info ketersediaan dan pengirimannya.`;

        window.open(
            `https://wa.me/6281234567890?text=${encodeURIComponent(text)}`,
            "_blank"
        );
    };

    return (
        <div className="w-full bg-cream pt-28 pb-24 text-charcoal">
            {/* 1. PILIHAN MENU KATEGORI */}
            <section
                id="pilihan-menu"
                className="mx-auto max-w-7xl px-6 text-center md:px-10"
            >
                <h2 className="font-serif text-3xl font-extrabold uppercase tracking-tight text-charcoal sm:text-4xl">
                    PILIHAN MENU KAMI
                </h2>

                <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                    {MENU_CATEGORIES.map((cat, idx) => {
                        const isActive = idx === activeCatIndex;
                        return (
                            <button
                                key={cat.id}
                                type="button"
                                onClick={() => setActiveCatIndex(idx)}
                                className={`group flex flex-col items-center justify-between border p-5 transition-all duration-300 ${isActive
                                    ? "border-navy bg-navy text-cream -translate-y-1"
                                    : "border-stone-300 bg-white text-warm-gray hover:border-navy hover:bg-navy/5"
                                    }`}
                            >
                                <div className="flex h-16 w-16 items-center justify-center overflow-hidden">
                                    <img
                                        src={cat.image}
                                        alt={cat.label}
                                        className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                                    />
                                </div>
                                <span
                                    className={`mt-3.5 text-xs font-extrabold uppercase tracking-wider transition-colors duration-300 ${isActive
                                        ? "text-cream"
                                        : "text-warm-gray group-hover:text-navy"
                                        }`}
                                >
                                    {cat.label}
                                </span>
                            </button>
                        );
                    })}
                </div>

                {/* Navigasi Panah Bulat + Indikator Titik */}
                <div className="mt-8 flex items-center justify-center gap-5">
                    <button
                        type="button"
                        onClick={handlePrevCat}
                        aria-label="Kategori sebelumnya"
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-navy/50 text-navy transition-colors duration-300 hover:bg-navy hover:text-cream"
                    >
                        <ChevronLeft className="h-4 w-4" />
                    </button>

                    <div className="flex items-center gap-2.5">
                        {MENU_CATEGORIES.map((cat, idx) => (
                            <button
                                key={cat.id}
                                type="button"
                                onClick={() => setActiveCatIndex(idx)}
                                aria-label={`Pilih kategori ${cat.label}`}
                                className={`h-2 transition-all duration-300 ${idx === activeCatIndex
                                    ? "w-5 bg-navy"
                                    : "w-2 border border-navy/50 bg-transparent hover:bg-navy/30"
                                    }`}
                            />
                        ))}
                    </div>

                    <button
                        type="button"
                        onClick={handleNextCat}
                        aria-label="Kategori berikutnya"
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-navy/50 text-navy transition-colors duration-300 hover:bg-navy hover:text-cream"
                    >
                        <ChevronRight className="h-4 w-4" />
                    </button>
                </div>
            </section>

            {/* 2. GRID PRODUK DENGAN ANIMASI GELOMBANG BIRU NAVY */}
            <section
                id="daftar-produk"
                className="mx-auto mt-16 max-w-7xl px-6 md:px-10"
            >
                <div className="mb-8 flex items-end justify-between">
                    <div>
                        <h3 className="font-serif text-2xl font-extrabold text-charcoal sm:text-3xl">
                            Varian <span className="text-navy">Terfavorit</span>
                        </h3>
                        <p className="mt-1 text-xs text-warm-gray">
                            Menampilkan {filteredProducts.length} varian untuk kategori{" "}
                            <strong className="uppercase text-charcoal">
                                {activeCategory.label}
                            </strong>
                        </p>
                    </div>

                    {activeCategory.id !== "semua" && (
                        <button
                            type="button"
                            onClick={() => setActiveCatIndex(0)}
                            className="text-xs font-bold uppercase tracking-wider text-navy hover:underline"
                        >
                            Lihat Semua →
                        </button>
                    )}
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {filteredProducts.map((product) => {
                        const qtyInCart = cart[product.id] || 0;
                        const isSelected = qtyInCart > 0;

                        return (
                            <article
                                key={product.id}
                                className={`group cursor-hand-yellow relative flex flex-col justify-between overflow-hidden border bg-white p-5 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-navy hover:text-cream ${isSelected
                                    ? "border-navy text-cream"
                                    : "border-stone-300 text-charcoal"
                                    }`}
                            >
                                {/* Lapisan Gelombang Biru Navy Naik dari Bawah ke Atas */}
                                <span
                                    aria-hidden="true"
                                    className={`pointer-events-none absolute inset-x-0 bottom-0 h-full text-navy transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${isSelected
                                        ? "translate-y-0 opacity-100"
                                        : "translate-y-[calc(100%+32px)] opacity-0 group-hover:translate-y-0 group-hover:opacity-100"
                                        }`}
                                >
                                    <svg
                                        viewBox="0 0 240 28"
                                        preserveAspectRatio="none"
                                        className="absolute -top-6 left-0 h-7 w-full fill-current"
                                    >
                                        <path d="M0,20 C24,2 48,26 76,12 C104,0 132,24 162,10 C190,-2 218,22 240,14 L240,28 L0,28 Z" />
                                    </svg>
                                    <span className="block h-full w-full bg-current" />
                                </span>

                                {/* Konten Atas (Foto, Nama, Rating, Deskripsi) */}
                                <div className="relative z-10">
                                    {/* Foto Produk */}
                                    <div
                                        onClick={() => setSelectedProduct(product)}
                                        className="relative mx-auto aspect-[16/10] w-full overflow-hidden bg-stone-100"
                                    >
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        />
                                    </div>

                                    {/* Nama + Tombol Detail */}
                                    <div className="mt-4 flex items-start justify-between gap-2">
                                        <h4 className="font-serif text-lg font-extrabold leading-snug transition-colors duration-300">
                                            {product.name}
                                        </h4>
                                        <button
                                            type="button"
                                            onClick={() => setSelectedProduct(product)}
                                            aria-label={`Detail ${product.name}`}
                                            className={`p-1.5 transition-colors duration-300 ${isSelected
                                                ? "bg-white/15 text-cream hover:bg-white/25"
                                                : "bg-cream text-charcoal group-hover:bg-white/15 group-hover:text-cream"
                                                }`}
                                        >
                                            <Eye className="h-3.5 w-3.5" />
                                        </button>
                                    </div>

                                    {/* Bintang Rating */}
                                    <div className="mt-1 flex items-center gap-1 text-xs">
                                        <Star className="h-3.5 w-3.5 fill-current text-gold" />
                                        <span className="font-bold">{product.rating}</span>
                                        <span
                                            className={`text-[11px] transition-colors duration-300 ${isSelected
                                                ? "text-cream/80"
                                                : "text-warm-gray group-hover:text-cream/80"
                                                }`}
                                        >
                                            • per {product.unit}
                                        </span>
                                    </div>

                                    <p
                                        className={`mt-2.5 text-xs leading-relaxed transition-colors duration-300 ${isSelected
                                            ? "text-cream/90"
                                            : "text-warm-gray group-hover:text-cream/90"
                                            }`}
                                    >
                                        {product.shortDesc}
                                    </p>
                                </div>

                                {/* Harga & Tombol Keranjang */}
                                <div className="relative z-10 mt-5 flex items-center justify-between border-t border-current/15 pt-3">
                                    <p className="text-base font-extrabold transition-colors duration-300">
                                        Rp {product.price.toLocaleString("id-ID")}
                                    </p>

                                    {qtyInCart === 0 ? (
                                        <button
                                            type="button"
                                            onClick={() => updateCart(product.id, 1)}
                                            aria-label={`Tambah ${product.name} ke keranjang`}
                                            className="flex h-9 w-9 items-center justify-center bg-navy text-cream transition-colors duration-300 group-hover:bg-cream group-hover:text-navy hover:!bg-gold hover:!text-charcoal"
                                        >
                                            <ShoppingBag className="h-4 w-4" />
                                        </button>
                                    ) : (
                                        <div className="flex items-center gap-2 bg-cream px-2 py-1 text-xs font-bold text-charcoal">
                                            <button
                                                type="button"
                                                onClick={() => updateCart(product.id, -1)}
                                                className="p-0.5 hover:text-navy"
                                            >
                                                <Minus className="h-3.5 w-3.5" />
                                            </button>
                                            <span className="min-w-[16px] text-center">
                                                {qtyInCart}
                                            </span>
                                            <button
                                                type="button"
                                                onClick={() => updateCart(product.id, 1)}
                                                className="p-0.5 hover:text-navy"
                                            >
                                                <Plus className="h-3.5 w-3.5" />
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </article>
                        );
                    })}
                </div>
            </section>

            {/* FLOATING BAR KERANJANG WHATSAPP */}
            {totalItems > 0 && (
                <div className="fixed bottom-6 left-1/2 z-40 w-[92%] max-w-lg -translate-x-1/2 border border-white/15 bg-navy px-5 py-3.5 text-cream">
                    <div className="flex items-center justify-between gap-4">
                        <div>
                            <p className="text-[11px] font-bold uppercase tracking-wider text-gold">
                                {totalItems} Item Dipilih
                            </p>
                            <p className="text-sm font-extrabold">
                                Total: Rp {totalPrice.toLocaleString("id-ID")}
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={handleWhatsAppCheckout}
                            className="group relative inline-flex items-center gap-2 overflow-hidden bg-gold px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-charcoal transition-colors duration-300 hover:text-navy"
                        >
                            {/* Lapisan Gelombang Cream Naik dari Bawah */}
                            <span
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-x-0 bottom-0 h-full translate-y-[calc(100%+32px)] text-cream opacity-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100"
                            >
                                <svg
                                    viewBox="0 0 240 28"
                                    preserveAspectRatio="none"
                                    className="absolute -top-6 left-0 h-7 w-full fill-current"
                                >
                                    <path d="M0,20 C24,2 48,26 76,12 C104,0 132,24 162,10 C190,-2 218,22 240,14 L240,28 L0,28 Z" />
                                </svg>
                                <span className="block h-full w-full bg-current" />
                            </span>

                            <Send className="relative z-10 h-3.5 w-3.5" />
                            <span className="relative z-10">Pesan via WhatsApp</span>
                        </button>
                    </div>
                </div>
            )}

            {/* MODAL DETAIL PRODUK */}
            {selectedProduct && (
                <div
                    onClick={() => setSelectedProduct(null)}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/70 p-4 backdrop-blur-xs"
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="relative w-full max-w-xl border border-stone-300 bg-cream p-6 text-charcoal sm:p-8"
                    >
                        <button
                            type="button"
                            onClick={() => setSelectedProduct(null)}
                            aria-label="Tutup detail"
                            className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center border border-stone-300 bg-white text-charcoal hover:bg-stone-200"
                        >
                            <X className="h-4 w-4" />
                        </button>

                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                            <div className="aspect-square w-full overflow-hidden bg-stone-200">
                                <img
                                    src={selectedProduct.image}
                                    alt={selectedProduct.name}
                                    className="h-full w-full object-cover"
                                />
                            </div>

                            <div className="flex flex-col justify-between">
                                <div>
                                    <span className="text-[10px] font-bold uppercase tracking-widest text-navy">
                                        {selectedProduct.category.replace("-", " ")}
                                    </span>
                                    <h3 className="mt-1 font-serif text-2xl font-extrabold leading-tight">
                                        {selectedProduct.name}
                                    </h3>
                                    <p className="mt-2 text-lg font-extrabold text-navy">
                                        Rp {selectedProduct.price.toLocaleString("id-ID")}{" "}
                                        <span className="text-xs font-normal text-warm-gray">
                                            / {selectedProduct.unit}
                                        </span>
                                    </p>
                                    <p className="mt-3 text-xs leading-relaxed text-warm-gray">
                                        {selectedProduct.fullDesc}
                                    </p>

                                    <div className="mt-4">
                                        <p className="text-[10px] font-bold uppercase tracking-wider text-charcoal">
                                            Komposisi Utama:
                                        </p>
                                        <div className="mt-1.5 flex flex-wrap gap-1.5">
                                            {selectedProduct.ingredients.map((ing) => (
                                                <span
                                                    key={ing}
                                                    className="border border-stone-300 bg-white px-2 py-1 text-[10px] font-medium text-charcoal"
                                                >
                                                    {ing}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => {
                                        updateCart(selectedProduct.id, 1);
                                        setSelectedProduct(null);
                                    }}
                                    className="mt-6 w-full bg-navy py-3 text-xs font-extrabold uppercase tracking-wider text-cream transition-colors hover:bg-navy/90"
                                >
                                    + Tambah ke Pesanan
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default ProductCatalog;