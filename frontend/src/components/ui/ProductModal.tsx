"use client";

import { useEffect } from "react";
import { X, Scale, ShieldCheck, ArrowUpRight } from "lucide-react";
import { Product, formatRupiah } from "@/data/seed-products";

interface ProductModalProps {
    product: Product | null;
    onClose: () => void;
}

export function ProductModal({ product, onClose }: ProductModalProps) {
    useEffect(() => {
        if (!product) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };

        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = "";
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [product, onClose]);

    if (!product) return null;

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-product-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 sm:p-6"
            onClick={onClose}
        >
            <div
                className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-stone-300 bg-white text-charcoal"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Tombol Tutup */}
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Tutup detail produk"
                    className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-cream text-charcoal transition-colors hover:bg-gold"
                >
                    <X className="h-5 w-5" />
                </button>

                <div className="grid grid-cols-1 md:grid-cols-12">
                    {/* Kolom Kiri: Foto Produk */}
                    <div className="relative aspect-[4/3] bg-cream md:col-span-5 md:aspect-auto">
                        <img
                            src={product.imageUrl}
                            alt={product.name}
                            className="h-full w-full object-cover"
                        />
                    </div>

                    {/* Kolom Kanan: Detail Informasi */}
                    <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-7">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-terracotta">
                                {product.category}
                            </p>

                            <h3
                                id="modal-product-title"
                                className="mt-1.5 font-serif text-2xl font-extrabold tracking-tight text-charcoal"
                            >
                                {product.name}
                            </h3>

                            <div className="mt-3 flex items-center gap-4 text-sm font-semibold text-charcoal">
                                <span className="text-lg font-extrabold text-terracotta">
                                    {formatRupiah(product.priceIdr)}
                                </span>
                                <span aria-hidden="true" className="text-stone-300">
                                    |
                                </span>
                                <span className="inline-flex items-center gap-1.5 text-warm-gray">
                                    <Scale className="h-4 w-4" aria-hidden="true" />
                                    Berat Bersih {product.weightGrams}g
                                </span>
                            </div>

                            <p className="mt-4 text-sm leading-relaxed text-warm-gray">
                                {product.description}
                            </p>

                            <div className="my-5 border-t border-stone-200" />

                            <div className="space-y-3 text-xs leading-relaxed">
                                <div>
                                    <p className="font-bold uppercase tracking-wider text-charcoal">
                                        Komposisi Utama
                                    </p>
                                    <p className="mt-1 text-warm-gray">{product.ingredients}</p>
                                </div>

                                <div>
                                    <p className="font-bold uppercase tracking-wider text-charcoal">
                                        Informasi Alergen
                                    </p>
                                    <p className="mt-1 text-warm-gray">{product.allergens}</p>
                                </div>
                            </div>
                        </div>

                        {/* Footer Modal */}
                        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-stone-200 pt-4">
                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-charcoal">
                                <ShieldCheck className="h-4 w-4 text-terracotta" />
                                Halal &amp; Tanpa Pengawet
                            </span>

                            <a
                                href="#kemitraan"
                                onClick={onClose}
                                className="inline-flex items-center gap-1.5 rounded-full bg-charcoal px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-terracotta"
                            >
                                <span>Pesan / Suplai</span>
                                <ArrowUpRight className="h-4 w-4" />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}