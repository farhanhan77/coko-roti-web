"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import {
    PRODUCT_CATEGORIES,
    Product,
    ProductCategory,
    SEED_PRODUCTS,
    formatRupiah,
} from "@/data/seed-products";
import { ProductModal } from "@/components/ui/ProductModal";

export function ProductCatalog() {
    const [activeCategory, setActiveCategory] = useState<
        "Semua" | ProductCategory
    >("Semua");
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

    const filteredProducts =
        activeCategory === "Semua"
            ? SEED_PRODUCTS
            : SEED_PRODUCTS.filter((item) => item.category === activeCategory);

    return (
        <section
            id="katalog"
            className="w-full border-t border-stone-200 bg-white py-20 md:py-28"
        >
            <div className="mx-auto max-w-7xl px-6 md:px-10">
                {/* Header Katalog */}
                <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.22em] text-terracotta">
                            KATALOG PRODUK
                        </p>
                        <h2 className="mt-2 font-serif text-3xl font-extrabold tracking-tight text-charcoal md:text-5xl">
                            Varian Roti &amp; Pastri
                        </h2>
                    </div>

                    {/* Baris Tombol Filter Kapsul */}
                    <div
                        role="tablist"
                        aria-label="Filter kategori produk"
                        className="flex flex-wrap items-center gap-2.5"
                    >
                        {PRODUCT_CATEGORIES.map((category) => {
                            const isActive = activeCategory === category;
                            return (
                                <button
                                    key={category}
                                    type="button"
                                    role="tab"
                                    aria-selected={isActive}
                                    onClick={() => setActiveCategory(category)}
                                    className={`rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors ${isActive
                                            ? "bg-charcoal text-white"
                                            : "border border-charcoal bg-transparent text-charcoal hover:bg-cream"
                                        }`}
                                >
                                    {category}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Grid 4 Kolom Kartu Produk */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {filteredProducts.map((product) => (
                        <article
                            key={product.id}
                            onClick={() => setSelectedProduct(product)}
                            className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white transition-colors hover:border-charcoal"
                        >
                            {/* Foto Produk Rasio 4:3 */}
                            <div className="relative aspect-[4/3] w-full overflow-hidden bg-cream">
                                <img
                                    src={product.imageUrl}
                                    alt={product.name}
                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                            </div>

                            {/* Detail Bawah Kartu */}
                            <div className="flex flex-1 flex-col justify-between p-5">
                                <div>
                                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-warm-gray">
                                        {product.category}
                                    </p>
                                    <h3 className="mt-1.5 font-serif text-xl font-bold leading-snug text-charcoal">
                                        {product.name}
                                    </h3>
                                </div>

                                <div className="mt-6 flex items-end justify-between gap-2 pt-2">
                                    <div>
                                        <p className="text-xs text-warm-gray">
                                            {product.weightGrams}g
                                        </p>
                                        <p className="text-base font-extrabold text-charcoal">
                                            {formatRupiah(product.priceIdr)}
                                        </p>
                                    </div>

                                    {/* Tombol Bulat Hitam + */}
                                    <button
                                        type="button"
                                        aria-label={`Lihat detail ${product.name}`}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setSelectedProduct(product);
                                        }}
                                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-charcoal text-white transition-colors group-hover:bg-gold group-hover:text-charcoal"
                                    >
                                        <Plus className="h-5 w-5" aria-hidden="true" />
                                    </button>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>

            {/* Modal Detail Produk */}
            <ProductModal
                product={selectedProduct}
                onClose={() => setSelectedProduct(null)}
            />
        </section>
    );
}