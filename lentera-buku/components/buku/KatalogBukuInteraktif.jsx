'use client';

import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { daftarKategori } from '@/data/buku';
import BookCard from './BookCard';

export default function KatalogBukuInteraktif({ daftarBuku }) {
    const searchParams = useSearchParams();
    const [kategoriAktif, setKategoriAktif] = useState('Semua');
    const [kataKunci, setKataKunci] = useState('');
    const [urutan, setUrutan] = useState('default');
    const [hanyaFlashSale, setHanyaFlashSale] = useState(false);

    useEffect(() => {
        const paramKat = searchParams.get('kategori');
        const paramQ = searchParams.get('q');
        const paramFilter = searchParams.get('filter');
        const paramSort = searchParams.get('sort');

        setKategoriAktif(paramKat || 'Semua');
        setKataKunci(paramQ || '');
        setHanyaFlashSale(paramFilter === 'flash-sale');
        if (paramSort === 'terlaris') setUrutan('terlaris');
    }, [searchParams]);

    const hasilBuku = useMemo(() => {
        const q = kataKunci.trim().toLowerCase();

        const filtered = daftarBuku.filter((buku) => {
            const cocokKat = kategoriAktif === 'Semua' || buku.kategori === kategoriAktif;
            const cocokFlash = !hanyaFlashSale || buku.flashSale;
            const cocokCari =
                buku.judul.toLowerCase().includes(q) ||
                buku.penulis.toLowerCase().includes(q) ||
                buku.isbn.toLowerCase().includes(q);
            return cocokKat && cocokFlash && cocokCari;
        });

        if (urutan === 'termurah') return [...filtered].sort((a, b) => a.harga - b.harga);
        if (urutan === 'termahal') return [...filtered].sort((a, b) => b.harga - a.harga);
        if (urutan === 'terlaris') return [...filtered].sort((a, b) => b.terjual - a.terjual);
        return filtered;
    }, [daftarBuku, kategoriAktif, kataKunci, urutan, hanyaFlashSale]);

    return (
        <div className="space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                <div className="flex flex-col gap-3 md:flex-row">
                    <input
                        type="text"
                        value={kataKunci}
                        onChange={(e) => setKataKunci(e.target.value)}
                        maxLength={60}
                        placeholder="Cari judul buku, penulis, atau ISBN..."
                        className="flex-1 rounded-xl border border-slate-300 bg-slate-50 px-4 py-2 text-sm text-slate-900 focus:border-orange-500 focus:bg-white focus:outline-none"
                    />

                    <select
                        value={urutan}
                        onChange={(e) => setUrutan(e.target.value)}
                        className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 focus:border-orange-500 focus:outline-none"
                    >
                        <option value="default">Urutkan: Rekomendasi</option>
                        <option value="terlaris">Terlaris</option>
                        <option value="termurah">Harga Terendah</option>
                        <option value="termahal">Harga Tertinggi</option>
                    </select>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                        <button
                            type="button"
                            onClick={() => {
                                setKategoriAktif('Semua');
                                setHanyaFlashSale(false);
                            }}
                            className={`cursor-pointer rounded-full px-3 py-1 text-xs font-bold transition ${kategoriAktif === 'Semua' && !hanyaFlashSale
                                    ? 'bg-orange-500 text-white'
                                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                                }`}
                        >
                            Semua
                        </button>

                        {daftarKategori.map((kat) => (
                            <button
                                key={kat.slug}
                                type="button"
                                onClick={() => {
                                    setKategoriAktif(kat.slug);
                                    setHanyaFlashSale(false);
                                }}
                                className={`cursor-pointer rounded-full px-3 py-1 text-xs font-bold transition ${kategoriAktif === kat.slug
                                        ? 'bg-orange-500 text-white'
                                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                                    }`}
                            >
                                {kat.nama}
                            </button>
                        ))}
                    </div>

                    <span className="text-xs text-slate-500">
                        Menampilkan <strong className="text-slate-900">{hasilBuku.length}</strong> buku
                    </span>
                </div>
            </div>

            {hasilBuku.length > 0 ? (
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {hasilBuku.map((buku) => (
                        <BookCard key={buku.id} buku={buku} />
                    ))}
                </div>
            ) : (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
                    <p className="text-base font-extrabold text-slate-900">Buku tidak ditemukan</p>
                    <p className="mt-1 text-xs text-slate-500">
                        Coba kata kunci lain atau tampilkan semua kategori buku.
                    </p>
                    <button
                        type="button"
                        onClick={() => {
                            setKategoriAktif('Semua');
                            setKataKunci('');
                            setHanyaFlashSale(false);
                        }}
                        className="mt-4 cursor-pointer rounded-full bg-orange-500 px-5 py-2 text-xs font-bold text-white"
                    >
                        Reset Filter
                    </button>
                </div>
            )}
        </div>
    );
}