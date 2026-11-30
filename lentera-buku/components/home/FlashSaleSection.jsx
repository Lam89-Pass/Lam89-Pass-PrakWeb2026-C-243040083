'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight, ShoppingCart, Check } from 'lucide-react';
import { formatRupiah, getFotoSampul } from '@/lib/bookService';
import { useCart } from '@/context/CartContext';

export default function FlashSaleSection({ bukuFlashSale }) {
    const { tambahKeKeranjang } = useCart();
    const [ditambahId, setDitambahId] = useState(null);
    const scrollRef = useRef(null);

    function handleTambah(buku) {
        tambahKeKeranjang(buku, 1);
        setDitambahId(buku.id);
        setTimeout(() => setDitambahId(null), 1000);
    }

    function geser(arah) {
        if (!scrollRef.current) return;
        scrollRef.current.scrollBy({ left: arah * 240, behavior: 'smooth' });
    }

    return (
        <section className="space-y-4">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                    <span className="h-5 w-1.5 rounded-full bg-orange-500" />
                    <h2 className="text-lg font-extrabold text-slate-900">Buku Terlaris</h2>
                </div>

                <Link
                    href="/buku?sort=terlaris"
                    className="inline-flex items-center gap-1 text-xs font-bold text-orange-500 hover:text-orange-600"
                >
                    <span>Lihat Semua</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                </Link>
            </div>

            <div className="relative">
                <button
                    type="button"
                    onClick={() => geser(-1)}
                    aria-label="Sebelumnya"
                    className="absolute top-1/2 -left-3 z-10 hidden h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-md transition hover:bg-orange-50 hover:text-orange-600 sm:flex"
                >
                    <ChevronLeft className="h-4 w-4" />
                </button>

                <div
                    ref={scrollRef}
                    className="grid grid-flow-col auto-cols-[46%] gap-4 overflow-x-auto scroll-smooth pb-1 sm:auto-cols-[31%] lg:auto-cols-[19%]"
                    style={{ scrollbarWidth: 'none' }}
                >
                    {bukuFlashSale.map((buku) => {
                        const sukses = ditambahId === buku.id;
                        const fotoSampul = getFotoSampul(buku);

                        return (
                            <div
                                key={buku.id}
                                className="group flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-xs transition hover:-translate-y-0.5 hover:border-orange-300 hover:shadow-md"
                            >
                                <div>
                                    <Link
                                        href={`/buku/${buku.id}`}
                                        className="block overflow-hidden rounded-xl bg-[#F4F5F8]"
                                    >
                                        <img
                                            src={fotoSampul}
                                            alt={buku.judul}
                                            loading="lazy"
                                            className="aspect-[3/4] w-full object-cover transition-transform duration-200 group-hover:scale-105"
                                        />
                                    </Link>

                                    <Link href={`/buku/${buku.id}`}>
                                        <h3 className="mt-3 line-clamp-1 text-sm font-extrabold text-slate-900 group-hover:text-[#FF6B00]">
                                            {buku.judul}
                                        </h3>
                                    </Link>
                                </div>

                                <div className="mt-3 flex items-center justify-between gap-1 pt-1">
                                    <p className="text-sm font-extrabold text-[#FF6B00]">
                                        {formatRupiah(buku.harga)}
                                    </p>

                                    <button
                                        type="button"
                                        onClick={() => handleTambah(buku)}
                                        aria-label={`Tambah ${buku.judul} ke keranjang`}
                                        className={`flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-white transition ${sukses ? 'bg-emerald-600' : 'bg-[#FF6B00] hover:bg-orange-600'
                                            }`}
                                    >
                                        {sukses ? <Check className="h-4 w-4" /> : <ShoppingCart className="h-4 w-4" />}
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>

                <button
                    type="button"
                    onClick={() => geser(1)}
                    aria-label="Berikutnya"
                    className="absolute top-1/2 -right-3 z-10 hidden h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-md transition hover:bg-orange-50 hover:text-orange-600 sm:flex"
                >
                    <ChevronRight className="h-4 w-4" />
                </button>
            </div>
        </section>
    );
}