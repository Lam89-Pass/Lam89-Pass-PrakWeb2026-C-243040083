'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Heart, ShoppingCart, Check, Star } from 'lucide-react';
import { formatRupiah } from '@/lib/bookService';
import { useCart } from '@/context/CartContext';
import BookCoverArt from '@/components/buku/BookCoverArt';

export default function BookCard({ buku }) {
    const { wishlist = [], tambahKeKeranjang, toggleWishlist } = useCart();
    const [ditambah, setDitambah] = useState(false);

    const isWishlisted = wishlist.some((item) =>
        typeof item === 'string' ? item === buku.id : item.id === buku.id
    );

    function handleTambahKeranjang() {
        tambahKeKeranjang(buku, 1);
        setDitambah(true);
        setTimeout(() => setDitambah(false), 1100);
    }

    return (
        <div className="group flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-xs transition duration-200 hover:-translate-y-0.5 hover:border-orange-300 hover:shadow-md">
            <div>
                <div className="relative flex items-center justify-center rounded-xl bg-[#F4F5F8] py-5">
                    <Link
                        href={`/buku/${buku.id}`}
                        className="transition-transform duration-200 group-hover:scale-105"
                    >
                        <BookCoverArt buku={buku} size="md" />
                    </Link>

                    {buku.diskon > 0 && (
                        <span className="absolute top-2.5 left-2.5 rounded-md bg-[#FF6B00] px-2 py-0.5 text-[11px] font-extrabold text-white shadow-xs">
                            -{buku.diskon}%
                        </span>
                    )}

                    {toggleWishlist && (
                        <button
                            type="button"
                            onClick={() => toggleWishlist(buku.id)}
                            aria-label={
                                isWishlisted ? 'Hapus dari wishlist' : 'Tambah ke wishlist'
                            }
                            className={`absolute top-2.5 right-2.5 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border transition ${isWishlisted
                                    ? 'border-rose-200 bg-rose-50 text-rose-500 shadow-xs'
                                    : 'border-slate-200/80 bg-white/90 text-slate-400 hover:border-orange-200 hover:text-rose-500'
                                }`}
                        >
                            <Heart
                                className={`h-4 w-4 ${isWishlisted ? 'fill-rose-500' : ''}`}
                            />
                        </button>
                    )}
                </div>

                <div className="mt-3 flex items-center justify-between gap-2 text-[11px]">
                    <span className="truncate font-semibold text-orange-600 capitalize">
                        {buku.kategori?.replace(/-/g, ' ') || 'Buku Pilihan'}
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1 font-bold text-slate-600">
                        <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                        <span>{buku.rating ?? '4.9'}</span>
                    </span>
                </div>

                <Link href={`/buku/${buku.id}`}>
                    <h3 className="mt-1 line-clamp-1 text-sm font-extrabold text-slate-900 transition group-hover:text-[#FF6B00]">
                        {buku.judul}
                    </h3>
                </Link>
                <p className="mt-0.5 line-clamp-1 text-xs text-slate-500">
                    {buku.penulis}
                </p>
            </div>

            <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
                <div>
                    <p className="text-sm font-extrabold text-[#FF6B00]">
                        {formatRupiah(buku.harga)}
                    </p>
                    {buku.hargaCoret > buku.harga && (
                        <p className="text-[11px] text-slate-400 line-through">
                            {formatRupiah(buku.hargaCoret)}
                        </p>
                    )}
                </div>

                <button
                    type="button"
                    onClick={handleTambahKeranjang}
                    aria-label={`Tambah ${buku.judul} ke keranjang`}
                    className={`flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl text-white shadow-xs transition ${ditambah
                            ? 'bg-emerald-600'
                            : 'bg-[#FF6B00] hover:bg-orange-600 active:scale-95'
                        }`}
                >
                    {ditambah ? (
                        <Check className="h-4 w-4 stroke-[2.5]" />
                    ) : (
                        <ShoppingCart className="h-4 w-4" />
                    )}
                </button>
            </div>
        </div>
    );
}