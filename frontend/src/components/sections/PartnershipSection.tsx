"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCircle2, ChevronDown } from "lucide-react";

export function PartnershipSection() {
    const [isOpen, setIsOpen] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [formData, setFormData] = useState({
        businessName: "",
        ownerName: "",
        whatsapp: "",
        businessType: "Kafe / Kedai Kopi",
        notes: "",
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <section id="kemitraan" className="w-full overflow-hidden bg-cream">
            {/* WRAPPER AREA KREM ATAS + TIPOGRAFI RAKSASA DENGAN ORNAMEN KIRI */}
            <div className="relative w-full overflow-hidden">
                {/* Ornamen Sketsa Roti Lanjutan di Sisi Kiri (Mentok ke Area Kemitraan) */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 hidden w-[620px] bg-repeat-y opacity-45 mix-blend-multiply lg:block xl:w-[780px]"
                    style={{
                        backgroundImage: "url('/images/patterns/backgroun23.jpg')",
                        backgroundSize: "100% auto",
                        backgroundPosition: "left top",
                        WebkitMaskImage:
                            "linear-gradient(to right, rgba(0,0,0,1) 32%, rgba(0,0,0,0) 92%)",
                        maskImage:
                            "linear-gradient(to right, rgba(0,0,0,1) 32%, rgba(0,0,0,0) 92%)",
                    }}
                />

                {/* BAGIAN ATAS (KREM): Editorial Intro + Foto Overlapping */}
                <div className="relative z-20 mx-auto max-w-7xl px-6 pt-16 md:px-10 md:pt-24">
                    <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-12">
                        <div className="md:col-span-5">
                            <h2 className="font-serif text-3xl font-extrabold uppercase leading-[0.98] tracking-tight text-charcoal sm:text-4xl">
                                SUPLAI HARIAN
                                <br />
                                UNTUK USAHA ANDA.
                            </h2>
                        </div>

                        <div className="flex items-start gap-4 md:col-span-5">
                            <p className="max-w-xs text-xs leading-relaxed text-warm-gray">
                                Pasokan roti tawar, croissant, dan burger bun segar langsung
                                dari dapur sentral kami setiap pagi dengan harga khusus mitra.
                            </p>
                        </div>

                        <div className="hidden justify-end md:col-span-2 md:flex">
                            <a
                                href="#form-kemitraan"
                                onClick={() => setIsOpen(true)}
                                aria-label="Buka formulir kemitraan"
                                className="p-2 text-terracotta transition-transform hover:translate-x-0.5 hover:-translate-y-0.5"
                            >
                                <ArrowUpRight className="h-6 w-6" />
                            </a>
                        </div>
                    </div>

                    {/* Foto Roti di Tengah yang Menumpuk ke Kata Raksasa */}
                    <div className="relative z-20 mx-auto mt-14 -mb-20 w-64 sm:-mb-28 sm:w-80 md:-mb-32 md:w-96">
                        <div className="aspect-[4/3] w-full overflow-hidden bg-stone-300">
                            <img
                                src="/images/catalogcategories/suplai-mitra.jpg"
                                alt="Paket suplai roti untuk mitra kafe dan kedai kopi"
                                className="h-full w-full object-cover"
                            />
                        </div>
                    </div>
                </div>

                {/* TIPOGRAFI RAKSASA EDGE-TO-EDGE */}
                <div
                    aria-hidden="true"
                    className="relative z-10 w-full select-none overflow-hidden text-center leading-none"
                >
                    <p className="font-serif text-[17vw] font-black uppercase tracking-tighter text-charcoal leading-[0.82]">
                        KEMITRAAN
                    </p>
                </div>
            </div>

            {/* BAGIAN BAWAH (HITAM ARANG): Ajakan & Tombol Bulat Toggle Form */}
            <div
                id="form-kemitraan"
                className="w-full bg-charcoal px-6 pt-16 pb-20 text-cream md:px-10 md:pt-20 md:pb-24"
            >
                <div className="mx-auto max-w-4xl text-center">
                    <p className="text-xs font-bold uppercase tracking-[0.24em] text-gold">
                        PROGRAM MITRA B2B &amp; RESELLER
                    </p>
                    <h3 className="mt-3 font-serif text-3xl font-extrabold uppercase leading-tight tracking-tight text-cream sm:text-5xl">
                        JADIKAN COKO ROTI BAGIAN
                        <br />
                        DARI MENU KEDAI ANDA.
                    </h3>
                    <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-cream/75">
                        Klik tombol di bawah untuk membuka formulir pengajuan mitra. Tim
                        distribusi kami akan mengirimkan daftar harga grosir dan jadwal
                        pengiriman sampel roti.
                    </p>

                    {/* Tombol Bulat Tanda Panah (v) di Tengah */}
                    <div className="mt-8 flex justify-center">
                        <button
                            type="button"
                            onClick={() => setIsOpen((prev) => !prev)}
                            aria-expanded={isOpen}
                            aria-label={
                                isOpen
                                    ? "Tutup formulir kemitraan"
                                    : "Buka formulir kemitraan"
                            }
                            className="flex h-12 w-12 items-center justify-center rounded-full border border-cream/35 bg-transparent text-cream transition-colors hover:border-gold hover:bg-gold hover:text-charcoal"
                        >
                            <ChevronDown
                                className={`h-5 w-5 transition-transform duration-300 ${isOpen ? "rotate-180" : ""
                                    }`}
                            />
                        </button>
                    </div>
                </div>

                {/* Form Hanya Muncul Saat Tombol Bulat Diklik */}
                {isOpen && (
                    <div className="mx-auto mt-10 max-w-2xl border border-white/15 bg-white/[0.03] p-6 sm:p-10">
                        {submitted ? (
                            <div className="py-8 text-center">
                                <CheckCircle2 className="mx-auto h-10 w-10 text-gold" />
                                <h4 className="mt-4 font-serif text-2xl font-bold text-cream">
                                    Pengajuan Kemitraan Diterima
                                </h4>
                                <p className="mx-auto mt-2 max-w-md text-sm text-cream/75">
                                    Terima kasih,{" "}
                                    <strong>{formData.ownerName || "Mitra"}</strong>. Tim Coko
                                    Roti akan menghubungi nomor WhatsApp Anda dalam 1×24 jam kerja
                                    dengan katalog harga grosir.
                                </p>
                                <button
                                    type="button"
                                    onClick={() => setSubmitted(false)}
                                    className="mt-6 rounded-full border border-cream/30 px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-cream hover:bg-white/10"
                                >
                                    Kirim Pengajuan Lain
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                    <div>
                                        <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-cream/80">
                                            Nama Usaha / Kafe *
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            placeholder="Contoh: Kopi Senja Kendal"
                                            value={formData.businessName}
                                            onChange={(e) =>
                                                setFormData({
                                                    ...formData,
                                                    businessName: e.target.value,
                                                })
                                            }
                                            className="w-full border border-white/20 bg-transparent px-4 py-3 text-sm text-cream placeholder:text-cream/35 focus:border-gold focus:outline-none"
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-cream/80">
                                            Nama Penanggung Jawab *
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            placeholder="Nama lengkap Anda"
                                            value={formData.ownerName}
                                            onChange={(e) =>
                                                setFormData({ ...formData, ownerName: e.target.value })
                                            }
                                            className="w-full border border-white/20 bg-transparent px-4 py-3 text-sm text-cream placeholder:text-cream/35 focus:border-gold focus:outline-none"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                    <div>
                                        <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-cream/80">
                                            Nomor WhatsApp Aktif *
                                        </label>
                                        <input
                                            type="tel"
                                            required
                                            placeholder="0812-xxxx-xxxx"
                                            value={formData.whatsapp}
                                            onChange={(e) =>
                                                setFormData({ ...formData, whatsapp: e.target.value })
                                            }
                                            className="w-full border border-white/20 bg-transparent px-4 py-3 text-sm text-cream placeholder:text-cream/35 focus:border-gold focus:outline-none"
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-cream/80">
                                            Kategori Kemitraan
                                        </label>
                                        <select
                                            value={formData.businessType}
                                            onChange={(e) =>
                                                setFormData({
                                                    ...formData,
                                                    businessType: e.target.value,
                                                })
                                            }
                                            className="w-full border border-white/20 bg-charcoal px-4 py-3 text-sm text-cream focus:border-gold focus:outline-none"
                                        >
                                            <option value="Kafe / Kedai Kopi">
                                                Kafe / Kedai Kopi
                                            </option>
                                            <option value="Restoran / Burger Bar">
                                                Restoran / Burger Bar
                                            </option>
                                            <option value="Agen / Reseller Ritel">
                                                Agen / Reseller Ritel
                                            </option>
                                            <option value="Katering / Acara">Katering / Acara</option>
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-cream/80">
                                        Kebutuhan Varian &amp; Estimasi Kuantitas
                                    </label>
                                    <textarea
                                        rows={3}
                                        placeholder="Misal: 50 pcs Burger Bun wijen dan 30 pcs Croissant setiap 2 hari sekali"
                                        value={formData.notes}
                                        onChange={(e) =>
                                            setFormData({ ...formData, notes: e.target.value })
                                        }
                                        className="w-full border border-white/20 bg-transparent px-4 py-3 text-sm text-cream placeholder:text-cream/35 focus:border-gold focus:outline-none"
                                    />
                                </div>

                                <div className="pt-2 text-center">
                                    <button
                                        type="submit"
                                        className="inline-flex items-center gap-2.5 rounded-full bg-cream px-8 py-3.5 text-xs font-bold uppercase tracking-widest text-charcoal transition-colors hover:bg-gold"
                                    >
                                        <span>Kirim Pengajuan Mitra</span>
                                        <ArrowUpRight className="h-4 w-4" />
                                    </button>
                                </div>
                            </form>
                        )}
                    </div>
                )}
            </div>
        </section>
    );
}