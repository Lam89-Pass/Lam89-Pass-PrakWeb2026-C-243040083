'use client';

import Link from 'next/link';
import { Heart } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { getAllBooks } from '@/lib/bookService';
import BookCard from '@/components/buku/BookCard';

export default function WishlistClient() {
    const { wishlist } = useCart();
    const bukuWishlist = getAllBooks().filter((b) => wishlist.includes(b.id));

    if (bukuWishlist.length === 0) {
        return (
            <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center shadow-xs">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-orange-50 text-orange-500">
                    <Heart className="h-7 w-7" />
                </div>
                <h1 className="mt-4 text-xl font-extrabold text-slate-900">Wishlist Masih Kosong</h1>
                <p className="mt-1 text-xs text-slate-500">
                    Klik ikon hati pada buku favoritmu untuk menyimpannya di sini.
                </p>
                <Link
                    href="/buku"
                    className="mt-5 inline-block rounded-full bg-orange-500 px-6 py-2.5 text-xs font-bold text-white hover:bg-orange-600"
                >
                    Jelajahi Katalog Buku
                </Link>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-extrabold text-slate-900">
                Wishlist Saya ({bukuWishlist.length} Buku)
            </h1>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {bukuWishlist.map((buku) => (
                    <BookCard key={buku.id} buku={buku} />
                ))}
            </div>
        </div>
    );
}