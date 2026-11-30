export default function KontakPage() {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-extrabold text-slate-900">Kontak & Layanan Pelanggan</h1>
            <div className="grid gap-5 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                    <h2 className="font-bold text-slate-900">Alamat Toko & Gudang</h2>
                    <p className="mt-2 text-sm text-slate-600">
                        Jl. Dr. Setiabudi No. 193, Gegerkalong, Kec. Sukasari, Kota Bandung, Jawa Barat 40153.
                    </p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                    <h2 className="font-bold text-slate-900">Jam Layanan Order</h2>
                    <p className="mt-2 text-sm text-slate-600">
                        Senin &ndash; Sabtu: 08.00 &ndash; 20.00 WIB &bull; WhatsApp: +62 812-3456-7890
                    </p>
                </div>
            </div>
        </div>
    );
}