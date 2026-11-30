import { Suspense } from 'react';
import { getAllBooks } from '@/lib/bookService';
import KatalogBukuInteraktif from '@/components/buku/KatalogBukuInteraktif';

export default function KatalogBukuPage() {
    const semuaBuku = getAllBooks();

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-extrabold text-slate-900">Katalog Buku LenteraBuku</h1>
                <p className="mt-1 text-xs text-slate-600 sm:text-sm">
                    Pilih buku favoritmu, saring berdasarkan kategori, dan masukkan ke keranjang belanja.
                </p>
            </div>

            <Suspense fallback={<div className="rounded-2xl bg-white p-8 text-sm text-slate-500">Memuat katalog...</div>}>
                <KatalogBukuInteraktif daftarBuku={semuaBuku} />
            </Suspense>
        </div>
    );
}