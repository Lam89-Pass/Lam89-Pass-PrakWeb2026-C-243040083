'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
    Truck,
    BookOpen,
    Search,
    ShoppingCart,
    User,
    Menu,
    X,
} from 'lucide-react';
import { useCart } from '@/context/CartContext';

const navLinks = [
    { href: '/', label: 'Beranda' },
    { href: '/buku', label: 'Kategori' },
    { href: '/tentang', label: 'Tentang' },
    { href: '/kontak', label: 'Kontak' },
];

export default function Navbar() {
    const pathname = usePathname();
    const router = useRouter();
    const { totalItem } = useCart();

    const [kataKunci, setKataKunci] = useState('');
    const [mobileMenu, setMobileMenu] = useState(false);
    const [bannerTampil, setBannerTampil] = useState(true);
    const [modalLogin, setModalLogin] = useState(false);
    const [namaUser, setNamaUser] = useState('');
    const [inputNama, setInputNama] = useState('');

    function handleSearch(e) {
        e.preventDefault();
        const q = kataKunci.trim();
        router.push(q ? `/buku?q=${encodeURIComponent(q)}` : '/buku');
        setMobileMenu(false);
    }

    function handleLoginSubmit(e) {
        e.preventDefault();
        if (!inputNama.trim()) return;
        setNamaUser(inputNama.trim());
        setModalLogin(false);
    }

    function isAktif(href) {
        if (href === '/') return pathname === '/';
        return pathname.startsWith(href);
    }

    return (
        <>
            <header className="sticky top-0 z-40 w-full bg-white">
                {bannerTampil && (
                    <div className="relative bg-[#FCEADA] py-2 text-center text-[11px] font-medium text-[#8A5A2E] sm:text-xs">
                        <span className="inline-flex items-center justify-center gap-1.5">
                            <Truck className="h-3.5 w-3.5" />
                            <span>Gratis Ongkir untuk pembelian minimal Rp250.000</span>
                        </span>
                        <button
                            type="button"
                            onClick={() => setBannerTampil(false)}
                            aria-label="Tutup pengumuman"
                            className="absolute top-1/2 right-4 -translate-y-1/2 cursor-pointer text-[#8A5A2E]/70 hover:text-[#8A5A2E]"
                        >
                            <X className="h-3.5 w-3.5" />
                        </button>
                    </div>
                )}

                <div className="border-b border-slate-100 bg-white">
                    <div className="container-toko flex items-center justify-between gap-6 py-3.5">
                        <Link href="/" className="flex shrink-0 items-center gap-2">
                            <BookOpen className="h-7 w-7 stroke-[1.8] text-orange-500" />
                            <span className="text-xl font-extrabold tracking-tight text-slate-900">
                                Lentera<span className="text-orange-500">Buku</span>
                            </span>
                        </Link>

                        <form
                            onSubmit={handleSearch}
                            className="hidden max-w-md flex-1 items-center md:flex"
                        >
                            <div className="flex w-full items-center rounded-full bg-slate-100 px-4 py-2 transition focus-within:bg-slate-50 focus-within:ring-1 focus-within:ring-orange-300">
                                <Search className="h-4 w-4 shrink-0 text-slate-400" />
                                <input
                                    type="text"
                                    value={kataKunci}
                                    onChange={(e) => setKataKunci(e.target.value)}
                                    maxLength={60}
                                    placeholder="Cari buku favoritmu..."
                                    className="w-full bg-transparent px-2.5 py-0.5 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none"
                                />
                            </div>
                        </form>

                        <nav aria-label="Menu Utama" className="hidden lg:block">
                            <ul className="flex items-center gap-7">
                                {navLinks.map((item) => (
                                    <li key={item.href}>
                                        <Link
                                            href={item.href}
                                            className={`relative inline-block pb-1 text-sm font-semibold transition ${isAktif(item.href)
                                                ? 'text-orange-500'
                                                : 'text-slate-700 hover:text-orange-500'
                                                }`}
                                        >
                                            {item.label}
                                            {isAktif(item.href) && (
                                                <span className="absolute right-0 -bottom-0.5 left-0 h-0.5 rounded-full bg-orange-500" />
                                            )}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </nav>

                        <div className="flex shrink-0 items-center gap-4">
                            <Link
                                href="/keranjang"
                                aria-label="Keranjang"
                                className="relative inline-flex items-center text-slate-700 transition hover:text-orange-600"
                            >
                                <ShoppingCart className="h-5 w-5" />
                                {totalItem > 0 && (
                                    <span className="absolute -top-2 -right-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-orange-500 px-1 text-[10px] font-extrabold text-white">
                                        {totalItem}
                                    </span>
                                )}
                            </Link>

                            <button
                                type="button"
                                onClick={() => setModalLogin(true)}
                                aria-label={namaUser ? `Halo, ${namaUser}` : 'Masuk / Daftar'}
                                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-slate-100 text-slate-700 transition hover:bg-orange-100 hover:text-orange-600"
                            >
                                <User className="h-4.5 w-4.5" />
                            </button>

                            <button
                                type="button"
                                onClick={() => setMobileMenu((prev) => !prev)}
                                aria-label="Menu"
                                className="rounded-lg border border-slate-200 p-1.5 text-slate-700 lg:hidden"
                            >
                                {mobileMenu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                            </button>
                        </div>
                    </div>
                </div>

                {mobileMenu && (
                    <div className="space-y-3 border-b border-slate-200 bg-white px-6 py-4 lg:hidden">
                        <form onSubmit={handleSearch} className="flex">
                            <input
                                type="text"
                                value={kataKunci}
                                onChange={(e) => setKataKunci(e.target.value)}
                                placeholder="Cari judul buku..."
                                className="flex-1 rounded-l-full border border-r-0 border-slate-300 bg-slate-50 px-4 py-2 text-xs focus:outline-none"
                            />
                            <button
                                type="submit"
                                className="rounded-r-full bg-orange-500 px-4 py-2 text-xs font-bold text-white"
                            >
                                Cari
                            </button>
                        </form>
                        <div className="grid grid-cols-2 gap-1.5">
                            {navLinks.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setMobileMenu(false)}
                                    className="rounded-lg px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-orange-50 hover:text-orange-600"
                                >
                                    {item.label}
                                </Link>
                            ))}
                        </div>
                    </div>
                )}
            </header>

            {modalLogin && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
                    <div className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-xl">
                        <div className="flex items-center justify-between">
                            <h2 className="text-lg font-extrabold text-slate-900">Masuk ke LenteraBuku</h2>
                            <button
                                type="button"
                                onClick={() => setModalLogin(false)}
                                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        </div>
                        <p className="mt-1 text-xs text-slate-500">
                            Masuk untuk menyimpan riwayat keranjang dan promo member.
                        </p>
                        <form onSubmit={handleLoginSubmit} className="mt-4 space-y-3">
                            <div>
                                <label className="mb-1 block text-xs font-bold text-slate-700">Nama Panggilan</label>
                                <input
                                    type="text"
                                    required
                                    maxLength={30}
                                    value={inputNama}
                                    onChange={(e) => setInputNama(e.target.value)}
                                    placeholder="Contoh: Alam"
                                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-orange-500 focus:outline-none"
                                />
                            </div>
                            <button
                                type="submit"
                                className="w-full cursor-pointer rounded-xl bg-orange-500 py-2.5 text-sm font-bold text-white hover:bg-orange-600"
                            >
                                Masuk Sekarang
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}