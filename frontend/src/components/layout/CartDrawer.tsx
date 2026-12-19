"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Minus, Plus, Send, ShoppingBag, Trash2, X } from "lucide-react";
import { PRODUCTS } from "@/data/products";

interface CartDrawerProps {
    isOpen: boolean;
    onClose: () => void;
}

export function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
    const [cart, setCart] = useState<Record<string, number>>({});

    useEffect(() => {
        const syncCart = () => {
            try {
                const raw = window.localStorage.getItem("coko_roti_cart");
                setCart(raw ? JSON.parse(raw) : {});
            } catch {
                setCart({});
            }
        };

        syncCart();
        window.addEventListener("coko-cart-updated", syncCart);
        window.addEventListener("storage", syncCart);
        return () => {
            window.removeEventListener("coko-cart-updated", syncCart);
            window.removeEventListener("storage", syncCart);
        };
    }, [isOpen]);

    // Kunci scroll halaman utama saat drawer terbuka
    useEffect(() => {
        if (!isOpen) return;
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = "";
        };
    }, [isOpen]);

    const saveCart = (nextCart: Record<string, number>) => {
        setCart(nextCart);
        window.localStorage.setItem("coko_roti_cart", JSON.stringify(nextCart));
        window.dispatchEvent(new Event("coko-cart-updated"));
    };

    const updateQty = (id: string, delta: number) => {
        const nextQty = (cart[id] || 0) + delta;
        const nextCart = { ...cart };
        if (nextQty <= 0) {
            delete nextCart[id];
        } else {
            nextCart[id] = nextQty;
        }
        saveCart(nextCart);
    };

    const removeItem = (id: string) => {
        const nextCart = { ...cart };
        delete nextCart[id];
        saveCart(nextCart);
    };

    const cartItems = Object.entries(cart)
        .map(([id, qty]) => {
            const product = PRODUCTS.find((p) => p.id === id);
            if (!product) return null;
            return { ...product, qty };
        })
        .filter(Boolean) as Array<(typeof PRODUCTS)[number] & { qty: number }>;

    const totalItems = cartItems.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cartItems.reduce(
        (sum, item) => sum + item.price * item.qty,
        0
    );

    const handleWhatsAppCheckout = () => {
        const lines = cartItems.map(
            (item) =>
                `• ${item.name} (${item.qty} ${item.unit}) = Rp ${(
                    item.price * item.qty
                ).toLocaleString("id-ID")}`
        );

        const text = `Halo Coko Roti, saya ingin memesan dari Website:\n\n${lines.join(
            "\n"
        )}\n\n*Total Estimasi: Rp ${totalPrice.toLocaleString(
            "id-ID"
        )}*\nMohon info ketersediaan dan pengirimannya.`;

        window.open(
            `https://wa.me/6281234567890?text=${encodeURIComponent(text)}`,
            "_blank"
        );
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[60] flex justify-end">
            {/* Backdrop Gelap */}
            <div
                onClick={onClose}
                aria-hidden="true"
                className="absolute inset-0 bg-charcoal/65 backdrop-blur-[2px] transition-opacity"
            />

            {/* Panel Drawer Siku Tajam */}
            <aside className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-stone-300 bg-cream text-charcoal">
                {/* Header */}
                <div className="flex items-center justify-between border-b border-stone-300 bg-navy px-6 py-5 text-cream">
                    <div className="flex items-center gap-3">
                        <ShoppingBag className="h-5 w-5 text-gold" />
                        <div>
                            <h2 className="font-serif text-lg font-extrabold tracking-wide">
                                Keranjang Pesanan
                            </h2>
                            <p className="text-[11px] text-cream/70">
                                {totalItems} item dipilih
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Tutup keranjang"
                        className="flex h-9 w-9 items-center justify-center border border-cream/25 text-cream transition-colors hover:border-gold hover:bg-gold hover:text-charcoal"
                    >
                        <X className="h-4 w-4" />
                    </button>
                </div>

                {/* Daftar Item */}
                <div className="flex-1 overflow-y-auto px-6 py-5">
                    {cartItems.length === 0 ? (
                        <div className="flex h-full flex-col items-center justify-center text-center">
                            <div className="flex h-16 w-16 items-center justify-center border border-stone-300 bg-white text-warm-gray">
                                <ShoppingBag className="h-7 w-7" />
                            </div>
                            <p className="mt-4 font-serif text-xl font-extrabold text-charcoal">
                                Keranjang Masih Kosong
                            </p>
                            <p className="mt-2 max-w-[240px] text-xs leading-relaxed text-warm-gray">
                                Pilih varian roti segar favorit Anda dari katalog untuk mulai
                                memesan.
                            </p>
                            <Link
                                href="/katalog"
                                onClick={onClose}
                                className="mt-6 inline-flex items-center justify-center bg-navy px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-cream transition-colors hover:bg-terracotta"
                            >
                                Lihat Katalog Roti
                            </Link>
                        </div>
                    ) : (
                        <ul className="divide-y divide-stone-300">
                            {cartItems.map((item) => (
                                <li key={item.id} className="flex gap-4 py-4 first:pt-0">
                                    {/* Foto */}
                                    <div className="h-20 w-20 shrink-0 overflow-hidden border border-stone-300 bg-stone-200">
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="h-full w-full object-cover"
                                        />
                                    </div>

                                    {/* Detail & Kontrol */}
                                    <div className="flex flex-1 flex-col justify-between">
                                        <div className="flex items-start justify-between gap-2">
                                            <div>
                                                <h3 className="font-serif text-sm font-extrabold leading-snug text-charcoal">
                                                    {item.name}
                                                </h3>
                                                <p className="text-[11px] text-warm-gray">
                                                    Rp {item.price.toLocaleString("id-ID")} / {item.unit}
                                                </p>
                                            </div>
                                            <button
                                                type="button"
                                                onClick={() => removeItem(item.id)}
                                                aria-label={`Hapus ${item.name}`}
                                                className="p-1 text-warm-gray transition-colors hover:text-terracotta"
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </button>
                                        </div>

                                        <div className="mt-3 flex items-center justify-between">
                                            {/* Tombol - / + */}
                                            <div className="flex items-center border border-stone-300 bg-white">
                                                <button
                                                    type="button"
                                                    onClick={() => updateQty(item.id, -1)}
                                                    aria-label="Kurangi jumlah"
                                                    className="flex h-7 w-7 items-center justify-center text-charcoal transition-colors hover:bg-navy hover:text-cream"
                                                >
                                                    <Minus className="h-3 w-3" />
                                                </button>
                                                <span className="min-w-8 text-center text-xs font-extrabold">
                                                    {item.qty}
                                                </span>
                                                <button
                                                    type="button"
                                                    onClick={() => updateQty(item.id, 1)}
                                                    aria-label="Tambah jumlah"
                                                    className="flex h-7 w-7 items-center justify-center text-charcoal transition-colors hover:bg-navy hover:text-cream"
                                                >
                                                    <Plus className="h-3 w-3" />
                                                </button>
                                            </div>

                                            <p className="text-xs font-extrabold text-navy">
                                                Rp {(item.price * item.qty).toLocaleString("id-ID")}
                                            </p>
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                {/* Footer Subtotal & Checkout */}
                {cartItems.length > 0 && (
                    <div className="border-t border-stone-300 bg-white px-6 py-5">
                        <div className="flex items-center justify-between text-xs text-warm-gray">
                            <span>Total Item</span>
                            <span className="font-bold text-charcoal">{totalItems} pcs/pack</span>
                        </div>
                        <div className="mt-2 flex items-center justify-between border-t border-stone-200 pt-3">
                            <span className="text-xs font-extrabold uppercase tracking-wider text-charcoal">
                                Estimasi Total
                            </span>
                            <span className="font-serif text-xl font-extrabold text-navy">
                                Rp {totalPrice.toLocaleString("id-ID")}
                            </span>
                        </div>

                        <div className="mt-4 flex flex-col gap-2.5">
                            <button
                                type="button"
                                onClick={handleWhatsAppCheckout}
                                className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden bg-navy px-5 py-3.5 text-xs font-extrabold uppercase tracking-wider text-cream transition-colors duration-300 hover:text-charcoal"
                            >
                                {/* Lapisan Gelombang Gold Naik dari Bawah ke Atas */}
                                <span
                                    aria-hidden="true"
                                    className="pointer-events-none absolute inset-x-0 bottom-0 h-full translate-y-[calc(100%+32px)] text-gold opacity-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100"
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

                                <Send className="relative z-10 h-4 w-4" />
                                <span className="relative z-10">Pesan via WhatsApp</span>
                            </button>

                            <Link
                                href="/katalog"
                                onClick={onClose}
                                className="inline-flex w-full items-center justify-center border border-stone-300 bg-cream px-5 py-2.5 text-[11px] font-bold uppercase tracking-wider text-charcoal transition-colors hover:border-navy hover:text-navy"
                            >
                                Tambah Menu Lain
                            </Link>
                        </div>
                    </div>
                )}
            </aside>
        </div>
    );
}