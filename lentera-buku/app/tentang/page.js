import Link from 'next/link';

export default function TentangPage() {
    return (
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xs">
            <h1 className="text-3xl font-extrabold text-slate-900">Tentang LenteraBook</h1>
            <p className="mt-3 max-w-3xl leading-relaxed text-slate-600">
                LenteraBook adalah platform e-commerce buku yang berfokus menyediakan literatur teknologi,
                rekayasa perangkat lunak, desain produk, dan pengembangan diri edisi resmi dengan pengalaman
                belanja cepat dan transparan.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-slate-50 p-5">
                    <h2 className="font-bold text-slate-900">Jaminan Buku Original</h2>
                    <p className="mt-1 text-sm text-slate-600">
                        Seluruh buku didatangkan langsung dari penerbit resmi nasional maupun internasional.
                    </p>
                </div>
                <div className="rounded-2xl bg-slate-50 p-5">
                    <h2 className="font-bold text-slate-900">Pengemasan Aman</h2>
                    <p className="mt-1 text-sm text-slate-600">
                        Dilengkapi bubble wrap tebal dan kardus pelindung sudut buku tanpa biaya tambahan.
                    </p>
                </div>
            </div>
            <Link
                href="/buku"
                className="mt-6 inline-block rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white"
            >
                Jelajahi Katalog
            </Link>
        </div>
    );
}