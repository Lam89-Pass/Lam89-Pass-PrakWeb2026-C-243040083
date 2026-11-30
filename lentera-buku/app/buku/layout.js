import { Tag } from 'lucide-react';

export default function BukuLayout({ children }) {
    return (
        <section className="space-y-6">
            <div className="flex flex-col justify-between gap-2 rounded-2xl border border-orange-200 bg-orange-50 px-5 py-4 sm:flex-row sm:items-center">
                <div className="flex items-start gap-3 sm:items-center">
                    <div className="rounded-xl bg-orange-600 p-2 text-white">
                        <Tag className="h-4 w-4" />
                    </div>
                    <div>
                        <p className="text-sm font-bold text-orange-950">
                            Garansi 100% Buku Original &amp; Gratis Ongkir Otomatis di atas Rp 250.000
                        </p>
                        <p className="text-xs text-orange-800/80">
                            Nested Layout (app/buku/layout.js) &mdash; Tampil konsisten di halaman katalog maupun detail buku.
                        </p>
                    </div>
                </div>
                <span className="w-fit rounded-lg bg-orange-600 px-3 py-1 text-xs font-bold text-white">
                    LENTERABUKU26
                </span>
            </div>

            {children}
        </section>
    );
}