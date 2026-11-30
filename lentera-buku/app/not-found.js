import Link from 'next/link';

export default function NotFound() {
    return (
        <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center shadow-xs">
            <p className="text-5xl font-extrabold text-indigo-600">404</p>
            <h1 className="mt-3 text-2xl font-bold text-slate-900">
                Halaman atau Buku Tidak Ditemukan
            </h1>
            <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
                Maaf, halaman yang kamu tuju tidak tersedia atau buku yang dicari tidak ada di katalog LenteraBook.
            </p>
            <Link
                href="/buku"
                className="mt-6 inline-block rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-indigo-700"
            >
                Kembali ke Katalog Buku
            </Link>
        </div>
    );
}