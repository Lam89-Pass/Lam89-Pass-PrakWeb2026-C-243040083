'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';

export default function TombolBeli({ buku }) {
    const router = useRouter();
    const { tambahKeKeranjang } = useCart();
    const [jumlah, setJumlah] = useState(1);
    const [notifikasi, setNotifikasi] = useState('');

    const habis = buku.stok <= 0;

    function handleTambahKeranjang() {
        if (habis) return;
        tambahKeKeranjang(buku, jumlah);
        setNotifikasi(`Berhasil menambahkan ${jumlah}x "${buku.judul}" ke keranjang!`);
        setTimeout(() => setNotifikasi(''), 2500);
    }

    function handleBeliLangsung() {
        if (habis) return;
        tambahKeKeranjang(buku, jumlah);
        router.push('/keranjang');
    }

    return (
        <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-4">
                <div className="inline-flex items-center rounded-xl border border-slate-300 bg-slate-50">
                    <button
                        type="button"
                        disabled={habis || jumlah <= 1}
                        onClick={() => setJumlah((q) => Math.max(1, q - 1))}
                        className="px-3.5 py-2 text-base font-bold text-slate-700 disabled:opacity-40"
                    >
                        &minus;
                    </button>
                    <span className="w-10 text-center text-sm font-extrabold text-slate-900">
                        {habis ? 0 : jumlah}
                    </span>
                    <button
                        type="button"
                        disabled={habis || jumlah >= buku.stok}
                        onClick={() => setJumlah((q) => Math.min(buku.stok, q + 1))}
                        className="px-3.5 py-2 text-base font-bold text-slate-700 disabled:opacity-40"
                    >
                        +
                    </button>
                </div>

                <span className="text-xs font-medium text-slate-500">
                    Sisa stok tersedia: <strong className="text-slate-900">{buku.stok} eksemplar</strong>
                </span>
            </div>

            <div className="flex flex-wrap gap-3">
                <button
                    type="button"
                    disabled={habis}
                    onClick={handleTambahKeranjang}
                    className="cursor-pointer rounded-xl border-2 border-indigo-600 bg-white px-5 py-3 text-sm font-bold text-indigo-600 transition hover:bg-indigo-50 disabled:cursor-not-allowed disabled:border-slate-300 disabled:text-slate-400"
                >
                    + Masukkan Keranjang
                </button>

                <button
                    type="button"
                    disabled={habis}
                    onClick={handleBeliLangsung}
                    className="cursor-pointer rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-300"
                >
                    {habis ? 'Stok Habis' : 'Beli Sekarang'}
                </button>
            </div>

            {notifikasi && (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-800">
                    ✓ {notifikasi}
                </div>
            )}
        </div>
    );
}