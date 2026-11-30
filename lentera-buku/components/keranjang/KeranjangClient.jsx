'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { formatRupiah } from '@/lib/bookService';

export default function KeranjangClient() {
    const { items, totalItem, totalHarga, ubahQty, hapusItem, kosongkanKeranjang } = useCart();
    const [namaPembeli, setNamaPembeli] = useState('');
    const [alamat, setAlamat] = useState('');
    const [metodeBayar, setMetodeBayar] = useState('QRIS');
    const [transaksiSukses, setTransaksiSukses] = useState(null);

    const ongkir = totalHarga >= 250000 || totalHarga === 0 ? 0 : 15000;
    const grandTotal = totalHarga + ongkir;

    function handleCheckout(e) {
        e.preventDefault();
        if (!namaPembeli.trim() || !alamat.trim() || items.length === 0) return;

        const kodeOrder = `INV-${Date.now().toString().slice(-6)}`;
        setTransaksiSukses({
            kodeOrder,
            namaPembeli: namaPembeli.trim(),
            alamat: alamat.trim(),
            metodeBayar,
            totalBayar: grandTotal,
            jumlahBuku: totalItem,
        });
        kosongkanKeranjang();
    }

    if (transaksiSukses) {
        return (
            <div className="rounded-3xl border border-emerald-200 bg-white p-8 text-center shadow-xs sm:p-12">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-3xl">
                    ✅
                </div>
                <span className="mt-4 inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                    Pembayaran Dikonfirmasi &bull; {transaksiSukses.kodeOrder}
                </span>
                <h1 className="mt-3 text-2xl font-extrabold text-slate-900">
                    Terima Kasih, {transaksiSukses.namaPembeli}!
                </h1>
                <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
                    Pesanan sebanyak <strong>{transaksiSukses.jumlahBuku} buku</strong> senilai{' '}
                    <strong className="text-indigo-600">{formatRupiah(transaksiSukses.totalBayar)}</strong>{' '}
                    melalui <strong>{transaksiSukses.metodeBayar}</strong> sedang diproses menuju{' '}
                    <em>{transaksiSukses.alamat}</em>.
                </p>
                <div className="mt-6">
                    <Link
                        href="/buku"
                        onClick={() => setTransaksiSukses(null)}
                        className="inline-block rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white hover:bg-indigo-700"
                    >
                        Lanjut Belanja Buku
                    </Link>
                </div>
            </div>
        );
    }

    if (items.length === 0) {
        return (
            <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center shadow-xs">
                <p className="text-5xl">🛒</p>
                <h1 className="mt-4 text-2xl font-extrabold text-slate-900">Keranjang Belanja Kosong</h1>
                <p className="mt-2 text-sm text-slate-500">
                    Belum ada buku yang ditambahkan. Yuk jelajahi koleksi buku terbaik kami!
                </p>
                <Link
                    href="/buku"
                    className="mt-6 inline-block rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white hover:bg-indigo-700"
                >
                    Mulai Belanja Buku
                </Link>
            </div>
        );
    }

    return (
        <div className="grid gap-8 lg:grid-cols-3">
            <div className="space-y-4 lg:col-span-2">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-extrabold text-slate-900">
                        Keranjang Belanja ({totalItem} Buku)
                    </h1>
                    <button
                        type="button"
                        onClick={kosongkanKeranjang}
                        className="text-xs font-bold text-rose-600 hover:underline"
                    >
                        Kosongkan Keranjang
                    </button>
                </div>

                {items.map((item) => (
                    <div
                        key={item.id}
                        className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:flex-row sm:items-center"
                    >
                        <div className="flex items-center gap-4">
                            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-3xl">
                                {item.ikon}
                            </div>
                            <div>
                                <Link
                                    href={`/buku/${item.id}`}
                                    className="font-bold text-slate-900 hover:text-indigo-600"
                                >
                                    {item.judul}
                                </Link>
                                <p className="text-xs text-slate-500">{item.penulis}</p>
                                <p className="mt-1 text-sm font-extrabold text-indigo-600">
                                    {formatRupiah(item.harga)}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center justify-between gap-4 sm:justify-end">
                            <div className="inline-flex items-center rounded-xl border border-slate-300 bg-slate-50">
                                <button
                                    type="button"
                                    onClick={() => ubahQty(item.id, -1)}
                                    className="px-3 py-1.5 text-sm font-bold text-slate-700"
                                >
                                    &minus;
                                </button>
                                <span className="w-8 text-center text-xs font-extrabold">{item.qty}</span>
                                <button
                                    type="button"
                                    disabled={item.qty >= item.stok}
                                    onClick={() => ubahQty(item.id, 1)}
                                    className="px-3 py-1.5 text-sm font-bold text-slate-700 disabled:opacity-40"
                                >
                                    +
                                </button>
                            </div>

                            <button
                                type="button"
                                onClick={() => hapusItem(item.id)}
                                className="rounded-lg bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-600 hover:bg-rose-100"
                            >
                                Hapus
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <form
                onSubmit={handleCheckout}
                className="h-fit space-y-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs"
            >
                <h2 className="text-lg font-extrabold text-slate-900">Ringkasan & Checkout</h2>

                <div className="space-y-3 border-b border-slate-100 pb-4 text-sm">
                    <div>
                        <label className="mb-1 block text-xs font-bold text-slate-700">Nama Penerima</label>
                        <input
                            type="text"
                            required
                            maxLength={60}
                            value={namaPembeli}
                            onChange={(e) => setNamaPembeli(e.target.value)}
                            placeholder="Contoh: Muhamad Nur Salam"
                            className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-indigo-500 focus:outline-none"
                        />
                    </div>

                    <div>
                        <label className="mb-1 block text-xs font-bold text-slate-700">Alamat Pengiriman</label>
                        <textarea
                            required
                            rows={2}
                            maxLength={160}
                            value={alamat}
                            onChange={(e) => setAlamat(e.target.value)}
                            placeholder="Jalan, Kecamatan, Kota..."
                            className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-indigo-500 focus:outline-none"
                        />
                    </div>

                    <div>
                        <label className="mb-1 block text-xs font-bold text-slate-700">Metode Pembayaran</label>
                        <select
                            value={metodeBayar}
                            onChange={(e) => setMetodeBayar(e.target.value)}
                            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold"
                        >
                            <option value="QRIS">QRIS (Instan)</option>
                            <option value="Transfer Virtual Account">Transfer Virtual Account</option>
                            <option value="COD (Bayar di Tempat)">COD (Bayar di Tempat)</option>
                        </select>
                    </div>
                </div>

                <div className="space-y-2 text-sm">
                    <div className="flex justify-between text-slate-600">
                        <span>Subtotal ({totalItem} buku)</span>
                        <span className="font-semibold text-slate-900">{formatRupiah(totalHarga)}</span>
                    </div>
                    <div className="flex justify-between text-slate-600">
                        <span>Ongkos Kirim</span>
                        <span className="font-semibold text-emerald-600">
                            {ongkir === 0 ? 'GRATIS' : formatRupiah(ongkir)}
                        </span>
                    </div>
                    <div className="flex justify-between border-t border-slate-100 pt-2 text-base font-extrabold text-slate-900">
                        <span>Total Bayar</span>
                        <span className="text-indigo-600">{formatRupiah(grandTotal)}</span>
                    </div>
                </div>

                <button
                    type="submit"
                    className="w-full cursor-pointer rounded-xl bg-amber-500 py-3 text-sm font-extrabold text-slate-950 shadow-xs transition hover:bg-amber-400"
                >
                    Bayar & Selesaikan Pesanan
                </button>
            </form>
        </div>
    );
}