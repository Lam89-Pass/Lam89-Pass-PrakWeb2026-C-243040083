'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
    ChevronRight,
    Star,
    Heart,
    ShoppingCart,
    Check,
    Minus,
    Plus,
    ShieldCheck,
    Truck,
    RotateCcw,
    BookOpen,
    Building2,
    Calendar,
    FileText,
    Hash,
    ArrowLeft,
} from 'lucide-react';
import { daftarBuku } from '@/data/buku';
import { formatRupiah } from '@/lib/bookService';
import { useCart } from '@/context/CartContext';
import BookCoverArt from '@/components/buku/BookCoverArt';
import BookCard from '@/components/buku/BookCard';

export default function DetailBukuPage() {
    const params = useParams();
    const router = useRouter();
    const { wishlist = [], tambahKeKeranjang, toggleWishlist } = useCart();

    const [jumlah, setJumlah] = useState(1);
    const [ditambah, setDitambah] = useState(false);

    const buku = daftarBuku.find((item) => item.id === params?.id);

    if (!buku) {
        return (
            <div className="my-12 rounded-[26px] border border-slate-200 bg-white p-10 text-center shadow-xs">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-100 text-[#FF6B00]">
                    <BookOpen className="h-7 w-7" />
                </div>
                <h1 className="mt-4 text-xl font-extrabold text-slate-900">
                    Buku Tidak Ditemukan
                </h1>
                <p className="mx-auto mt-1.5 max-w-md text-xs leading-relaxed text-slate-500 sm:text-sm">
                    Maaf, buku yang kamu cari tidak tersedia atau tautan sudah berubah.
                </p>
                <Link
                    href="/buku"
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#FF6B00] px-6 py-2.5 text-xs font-bold text-white transition hover:bg-orange-600 sm:text-sm"
                >
                    <ArrowLeft className="h-4 w-4" />
                    <span>Kembali ke Katalog Buku</span>
                </Link>
            </div>
        );
    }

    const isWishlisted = wishlist.some((item) =>
        typeof item === 'string' ? item === buku.id : item.id === buku.id
    );

    const stokMaks = buku.stok ?? 25;
    const hematNominal =
        buku.hargaCoret && buku.hargaCoret > buku.harga
            ? buku.hargaCoret - buku.harga
            : 0;

    const bukuTerkait = daftarBuku
        .filter((item) => item.id !== buku.id && item.kategori === buku.kategori)
        .concat(
            daftarBuku.filter(
                (item) => item.id !== buku.id && item.kategori !== buku.kategori
            )
        )
        .slice(0, 4);

    function handleTambahKeranjang() {
        tambahKeKeranjang(buku, jumlah);
        setDitambah(true);
        setTimeout(() => setDitambah(false), 1500);
    }

    function handleBeliLangsung() {
        tambahKeKeranjang(buku, jumlah);
        router.push('/keranjang');
    }

    return (
        <div className="space-y-10 pb-6">
            <nav
                aria-label="Breadcrumb"
                className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500"
            >
                <Link href="/" className="hover:text-[#FF6B00]">
                    Beranda
                </Link>
                <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                <Link href="/buku" className="hover:text-[#FF6B00]">
                    Katalog Buku
                </Link>
                <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                <span className="font-semibold text-slate-800">{buku.judul}</span>
            </nav>

            <section className="grid gap-8 rounded-[26px] border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8 lg:grid-cols-12">
                <div className="lg:col-span-5">
                    <div className="relative flex min-h-[360px] flex-col items-center justify-center rounded-2xl border border-slate-200/60 bg-[#F4F5F8] p-8">
                        {buku.diskon > 0 && (
                            <span className="absolute top-4 left-4 rounded-lg bg-[#FF6B00] px-3 py-1 text-xs font-extrabold text-white shadow-xs">
                                Hemat {buku.diskon}%
                            </span>
                        )}

                        <span className="absolute top-4 right-4 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-700">
                            100% Original
                        </span>

                        <div className="my-2 transition-transform duration-300 hover:scale-105">
                            <BookCoverArt buku={buku} size="lg" />
                        </div>

                        <p className="mt-4 text-[11px] font-medium text-slate-400">
                            Buku fisik baru &amp; bersegel resmi penerbit
                        </p>
                    </div>
                </div>

                <div className="flex flex-col justify-between space-y-6 lg:col-span-7">
                    <div className="space-y-4">
                        <div className="flex flex-wrap items-center gap-2.5 text-xs">
                            <span className="rounded-full bg-orange-100 px-3 py-1 font-bold text-[#FF6B00] capitalize">
                                {buku.kategori?.replace(/-/g, ' ') || 'Koleksi Pilihan'}
                            </span>

                            <span className="inline-flex items-center gap-1 font-bold text-slate-700">
                                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                                <span>{buku.rating ?? '4.9'}</span>
                                <span className="font-normal text-slate-400">(128 ulasan)</span>
                            </span>

                            <span className="text-slate-300">|</span>

                            <span className="font-medium text-slate-600">
                                Terjual <strong className="text-slate-900">{buku.terjual ?? '250+'}</strong>
                            </span>
                        </div>

                        <div>
                            <h1 className="text-2xl leading-tight font-extrabold text-slate-900 sm:text-3xl">
                                {buku.judul}
                            </h1>
                            <p className="mt-1.5 text-sm text-slate-600">
                                Penulis:{' '}
                                <span className="font-bold text-slate-900">{buku.penulis}</span>
                            </p>
                        </div>

                        <div className="rounded-2xl border border-orange-200/70 bg-gradient-to-r from-orange-50/90 to-amber-50/60 p-4">
                            <div className="flex flex-wrap items-baseline gap-3">
                                <span className="text-2xl font-black text-[#FF6B00] sm:text-3xl">
                                    {formatRupiah(buku.harga)}
                                </span>

                                {buku.hargaCoret > buku.harga && (
                                    <span className="text-sm text-slate-400 line-through">
                                        {formatRupiah(buku.hargaCoret)}
                                    </span>
                                )}

                                {hematNominal > 0 && (
                                    <span className="rounded-md bg-orange-500/15 px-2 py-0.5 text-xs font-extrabold text-[#FF6B00]">
                                        Hemat {formatRupiah(hematNominal)}
                                    </span>
                                )}
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <h2 className="text-sm font-extrabold text-slate-900">
                                Sinopsis &amp; Deskripsi Buku
                            </h2>
                            <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
                                {buku.deskripsi ||
                                    `${buku.judul} karya ${buku.penulis} menghadirkan pembahasan mendalam yang dikemas dengan bahasa jernih, relevan, dan aplikatif untuk pembaca masa kini. Cocok untuk memperluas wawasan sekaligus menjadi koleksi bacaan harianmu.`}
                            </p>
                        </div>

                        <div className="grid grid-cols-2 gap-3 pt-1 sm:grid-cols-4">
                            <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3">
                                <p className="flex items-center gap-1.5 text-[11px] text-slate-500">
                                    <Building2 className="h-3.5 w-3.5 text-[#FF6B00]" />
                                    <span>Penerbit</span>
                                </p>
                                <p className="mt-1 truncate text-xs font-bold text-slate-900">
                                    {buku.penerbit || 'Gramedia Pustaka'}
                                </p>
                            </div>

                            <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3">
                                <p className="flex items-center gap-1.5 text-[11px] text-slate-500">
                                    <Calendar className="h-3.5 w-3.5 text-[#FF6B00]" />
                                    <span>Tahun Terbit</span>
                                </p>
                                <p className="mt-1 text-xs font-bold text-slate-900">
                                    {buku.tahunTerbit || '2024'}
                                </p>
                            </div>

                            <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3">
                                <p className="flex items-center gap-1.5 text-[11px] text-slate-500">
                                    <FileText className="h-3.5 w-3.5 text-[#FF6B00]" />
                                    <span>Halaman</span>
                                </p>
                                <p className="mt-1 text-xs font-bold text-slate-900">
                                    {buku.halaman ? `${buku.halaman} hlm` : '320 hlm'}
                                </p>
                            </div>

                            <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3">
                                <p className="flex items-center gap-1.5 text-[11px] text-slate-500">
                                    <Hash className="h-3.5 w-3.5 text-[#FF6B00]" />
                                    <span>ISBN</span>
                                </p>
                                <p className="mt-1 truncate text-xs font-bold text-slate-900">
                                    {buku.isbn || '978-602-06-3317-6'}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-4 border-t border-slate-100 pt-5">
                        <div className="flex flex-wrap items-center gap-4">
                            <div className="inline-flex items-center rounded-xl border border-slate-300 bg-white p-1">
                                <button
                                    type="button"
                                    onClick={() => setJumlah((prev) => Math.max(1, prev - 1))}
                                    aria-label="Kurangi jumlah"
                                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-slate-600 transition hover:bg-slate-100"
                                >
                                    <Minus className="h-3.5 w-3.5" />
                                </button>
                                <span className="w-10 text-center text-sm font-extrabold text-slate-900">
                                    {jumlah}
                                </span>
                                <button
                                    type="button"
                                    onClick={() =>
                                        setJumlah((prev) => Math.min(stokMaks, prev + 1))
                                    }
                                    aria-label="Tambah jumlah"
                                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-slate-600 transition hover:bg-slate-100"
                                >
                                    <Plus className="h-3.5 w-3.5" />
                                </button>
                            </div>

                            <span className="text-xs text-slate-500">
                                Stok tersedia:{' '}
                                <strong className="text-slate-800">{stokMaks} eks</strong>
                            </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-3">
                            <button
                                type="button"
                                onClick={handleTambahKeranjang}
                                className={`inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3 text-xs font-extrabold text-white shadow-sm transition sm:flex-none sm:text-sm ${ditambah
                                    ? 'bg-emerald-600'
                                    : 'bg-[#FF6B00] hover:bg-orange-600'
                                    }`}
                            >
                                {ditambah ? (
                                    <>
                                        <Check className="h-4 w-4 stroke-[2.5]" />
                                        <span>Masuk Keranjang</span>
                                    </>
                                ) : (
                                    <>
                                        <ShoppingCart className="h-4 w-4" />
                                        <span>+ Keranjang</span>
                                    </>
                                )}
                            </button>

                            <button
                                type="button"
                                onClick={handleBeliLangsung}
                                className="inline-flex flex-1 cursor-pointer items-center justify-center rounded-full border-2 border-[#FF6B00] bg-orange-50/70 px-6 py-2.5 text-xs font-extrabold text-[#FF6B00] transition hover:bg-[#FF6B00] hover:text-white sm:flex-none sm:text-sm"
                            >
                                Beli Sekarang
                            </button>

                            {toggleWishlist && (
                                <button
                                    type="button"
                                    onClick={() => toggleWishlist(buku.id)}
                                    aria-label="Simpan ke Wishlist"
                                    className={`flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border transition ${isWishlisted
                                        ? 'border-rose-200 bg-rose-50 text-rose-500'
                                        : 'border-slate-300 bg-white text-slate-600 hover:border-orange-400 hover:text-rose-500'
                                        }`}
                                >
                                    <Heart
                                        className={`h-5 w-5 ${isWishlisted ? 'fill-rose-500' : ''}`}
                                    />
                                </button>
                            )}
                        </div>

                        <div className="grid grid-cols-1 gap-2.5 pt-2 text-xs text-slate-600 sm:grid-cols-3">
                            <div className="flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2">
                                <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600" />
                                <span>Jaminan 100% Original</span>
                            </div>
                            <div className="flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2">
                                <Truck className="h-4 w-4 shrink-0 text-[#FF6B00]" />
                                <span>Gratis Ongkir Nasional</span>
                            </div>
                            <div className="flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2">
                                <RotateCcw className="h-4 w-4 shrink-0 text-indigo-600" />
                                <span>Garansi Tukar 7 Hari</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {bukuTerkait.length > 0 && (
                <section className="space-y-4">
                    <div className="flex items-center justify-between">
                        <h2 className="text-lg font-extrabold text-slate-900">
                            Buku Terkait Lainnya
                        </h2>
                        <Link
                            href="/buku"
                            className="text-xs font-bold text-[#FF6B00] hover:text-orange-600"
                        >
                            Lihat Semua Katalog &rarr;
                        </Link>
                    </div>

                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                        {bukuTerkait.map((item) => (
                            <BookCard key={item.id} buku={item} />
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
}