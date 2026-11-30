'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Flame, Clock, ArrowRight, ShoppingCart, Check } from 'lucide-react';
import { formatRupiah } from '@/lib/bookService';
import { useCart } from '@/context/CartContext';
import BookCoverArt from '@/components/buku/BookCoverArt';

export default function FlashSaleSection({ bukuFlashSale }) {
    const { tambahKeKeranjang } = useCart();
    const [ditambahId, setDitambahId] = useState(null);
    const [sisaDetik, setSisaDetik] = useState(6 * 3600 + 36 * 60 + 24);

    useEffect(() => {
        const timer = setInterval(() => {
            setSisaDetik((prev) => (prev > 0 ? prev - 1 : 0));
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const jam = String(Math.floor(sisaDetik / 3600)).padStart(2, '0');
    const menit = String(Math.floor((sisaDetik % 3600) / 60)).padStart(2, '0');
    const detik = String(sisaDetik % 60).padStart(2, '0');

    function handleTambah(buku) {
        tambahKeKeranjang(buku, 1);
        setDitambahId(buku.id);
        setTimeout(() => setDitambahId(null), 1000);
    }

    return (
        <section className="grid gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-3">
                        <h2 className="inline-flex items-center gap-1.5 text-lg font-extrabold text-slate-900">
                            <Flame className="h-5 w-5 fill-[#FF6B00] text-[#FF6B00]" />
                            <span>Flash Sale Hari Ini</span>
                        </h2>

                        <div className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                            <Clock className="h-3.5 w-3.5 text-slate-400" />
                            <span>Berakhir dalam</span>
                            <span className="rounded-md bg-[#FF6B00] px-2 py-0.5 font-mono text-xs font-extrabold text-white">
                                {jam}
                            </span>
                            <span className="font-bold text-[#FF6B00]">:</span>
                            <span className="rounded-md bg-[#FF6B00] px-2 py-0.5 font-mono text-xs font-extrabold text-white">
                                {menit}
                            </span>
                            <span className="font-bold text-[#FF6B00]">:</span>
                            <span className="rounded-md bg-[#FF6B00] px-2 py-0.5 font-mono text-xs font-extrabold text-white">
                                {detik}
                            </span>
                        </div>
                    </div>

                    <Link
                        href="/buku?filter=flash-sale"
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#FF6B00] hover:text-orange-600"
                    >
                        <span>Lihat Semua</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                </div>

                <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                    {bukuFlashSale.map((buku) => {
                        const sukses = ditambahId === buku.id;
                        return (
                            <div
                                key={buku.id}
                                className="group flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-xs transition hover:-translate-y-0.5 hover:border-orange-300 hover:shadow-md"
                            >
                                <div>
                                    <Link
                                        href={`/buku/${buku.id}`}
                                        className="relative flex items-center justify-center rounded-xl bg-[#F4F5F8] py-4"
                                    >
                                        <div className="transition-transform duration-200 group-hover:scale-105">
                                            <BookCoverArt buku={buku} size="sm" />
                                        </div>

                                        <span className="absolute top-2.5 left-2.5 rounded-md bg-[#FF6B00] px-2 py-0.5 text-[11px] font-extrabold text-white shadow-xs">
                                            -{buku.diskon}%
                                        </span>
                                    </Link>

                                    <Link href={`/buku/${buku.id}`}>
                                        <h3 className="mt-3 line-clamp-1 text-sm font-extrabold text-slate-900 group-hover:text-[#FF6B00]">
                                            {buku.judul}
                                        </h3>
                                    </Link>
                                    <p className="text-xs text-slate-500">{buku.penulis}</p>
                                </div>

                                <div className="mt-3 flex items-center justify-between gap-1 pt-1">
                                    <div>
                                        <p className="text-sm font-extrabold text-[#FF6B00]">
                                            {formatRupiah(buku.harga)}
                                        </p>
                                        <p className="text-[11px] text-slate-400 line-through">
                                            {formatRupiah(buku.hargaCoret)}
                                        </p>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() => handleTambah(buku)}
                                        aria-label={`Tambah ${buku.judul} ke keranjang`}
                                        className={`flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-white transition ${sukses ? 'bg-emerald-600' : 'bg-[#FF6B00] hover:bg-orange-600'
                                            }`}
                                    >
                                        {sukses ? (
                                            <Check className="h-4 w-4" />
                                        ) : (
                                            <ShoppingCart className="h-4 w-4" />
                                        )}
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            <div className="relative flex flex-col justify-between overflow-hidden rounded-[26px] border border-orange-200/70 bg-gradient-to-br from-[#FDF5EA] via-[#FCE6CE] to-[#F8D0AA] p-6 shadow-xs lg:col-span-4">
                <div className="relative z-10 max-w-[230px] space-y-2.5">
                    <span className="inline-block rounded-full bg-[#5B5CE6] px-3.5 py-1 text-[11px] font-bold text-white shadow-xs">
                        Promo Spesial
                    </span>
                    <h3 className="text-[28px] leading-[1.15] font-extrabold text-slate-900">
                        Paket
                        <br />
                        <span className="text-[#FF6B00]">Buku Hemat</span>
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-600">
                        Koleksi pilihan dengan harga lebih terjangkau!
                    </p>
                    <div className="pt-2">
                        <Link
                            href="/buku"
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#FF6B00] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-orange-600"
                        >
                            <span>Lihat Paket Buku</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                    </div>
                </div>

                <div className="pointer-events-none absolute right-3 bottom-2 flex items-end">
                    <div className="relative">
                        <div className="absolute -top-8 right-2 z-20 flex h-20 w-20 flex-col items-center justify-center rounded-full bg-gradient-to-b from-[#FF7A1A] to-[#EA580C] text-center text-white shadow-lg">
                            <span className="text-[10px] leading-tight font-medium">
                                Hemat
                                <br />
                                hingga
                            </span>
                            <span className="text-lg leading-none font-black">40%</span>
                        </div>

                        <svg viewBox="0 0 180 150" className="h-36 w-44" fill="none">
                            <path d="M25 68 L95 45 L165 68 L165 135 L95 150 L25 135 Z" fill="#DC2626" />
                            <path d="M95 45 L165 68 L165 135 L95 150 Z" fill="#B91C1C" />
                            <path d="M18 54 L95 30 L172 54 L172 72 L95 94 L18 72 Z" fill="#EF4444" />
                            <path d="M95 30 L172 54 L172 72 L95 94 Z" fill="#DC2626" />
                            <path d="M55 42 L130 66 L130 142 L114 146 L114 70 L39 46 Z" fill="#FBBF24" />
                            <path d="M135 42 L60 66 L60 142 L76 146 L76 70 L151 46 Z" fill="#F59E0B" />
                            <path d="M95 46 C72 26, 48 34, 62 50 C72 58, 86 52, 95 46 Z" fill="#FBBF24" />
                            <path d="M95 46 C118 26, 142 34, 128 50 C118 58, 104 52, 95 46 Z" fill="#F59E0B" />
                            <circle cx="95" cy="46" r="7" fill="#D97706" />
                        </svg>
                    </div>
                </div>
            </div>
        </section>
    );
}