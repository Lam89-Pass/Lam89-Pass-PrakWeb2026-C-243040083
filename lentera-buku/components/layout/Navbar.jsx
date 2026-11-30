'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
    Truck,
    ShieldCheck,
    BadgePercent,
    BookOpen,
    Headphones,
    Search,
    Heart,
    ShoppingCart,
    User,
    Menu,
    X,
    ChevronDown,
    Home,
    Zap,
    Award,
    Newspaper,
    Percent,
} from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { daftarKategori } from '@/data/buku';

const subMenuLinks = [
    { href: '/', label: 'Beranda', icon: Home },
    { href: '/buku', label: 'Katalog Buku', icon: BookOpen },
    { href: '/buku?filter=flash-sale', label: 'Flash Sale', icon: Zap },
    { href: '/buku?sort=terlaris', label: 'Buku Terlaris', icon: Award },
    { href: '/buku?filter=baru', label: 'Buku Baru', icon: Newspaper, badge: 'New' },
    { href: '/tentang', label: 'Promo', icon: Percent },
];

export default function Navbar() {
    const pathname = usePathname();
    const router = useRouter();
    const { totalItem, wishlist } = useCart();

    const [kataKunci, setKataKunci] = useState('');
    const [dropdownKategori, setDropdownKategori] = useState(false);
    const [mobileMenu, setMobileMenu] = useState(false);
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

    return (
        <>
            <header className="sticky top-0 z-40 w-full bg-white shadow-xs">
                <div className="bg-[#1D1A2B] py-2 text-[11px] text-slate-200">
                    <div className="container-toko flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                            <span className="inline-flex items-center gap-1.5">
                                <Truck className="h-3.5 w-3.5 text-orange-400" />
                                <span>Gratis Ongkir ke Seluruh Indonesia</span>
                            </span>
                            <span className="hidden text-slate-600 sm:inline">|</span>
                            <span className="hidden items-center gap-1.5 sm:inline-flex">
                                <ShieldCheck className="h-3.5 w-3.5 text-orange-400" />
                                <span>100% Buku Original &amp; Bergaransi</span>
                            </span>
                            <span className="hidden text-slate-600 md:inline">|</span>
                            <span className="hidden items-center gap-1.5 md:inline-flex">
                                <BadgePercent className="h-3.5 w-3.5 text-orange-400" />
                                <span>Diskon Spesial Setiap Minggu</span>
                            </span>
                        </div>

                        <div className="flex items-center gap-3 text-slate-300">
                            <Link href="/tentang" className="inline-flex items-center gap-1 hover:text-orange-400">
                                <BookOpen className="h-3.5 w-3.5" />
                                <span>Bantuan</span>
                            </Link>
                            <span className="text-slate-600">|</span>
                            <Link href="/kontak" className="inline-flex items-center gap-1 hover:text-orange-400">
                                <Headphones className="h-3.5 w-3.5" />
                                <span>Hubungi Kami</span>
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="border-b border-slate-100 bg-white">
                    <div className="container-toko flex items-center justify-between gap-6 py-3.5">
                        <Link href="/" className="flex shrink-0 items-center gap-2.5">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500 text-white shadow-xs">
                                <BookOpen className="h-5 w-5 stroke-[2.4]" />
                            </div>
                            <div className="leading-tight">
                                <span className="text-xl font-extrabold tracking-tight text-slate-900">
                                    Lentera<span className="text-orange-500">Buku</span>
                                </span>
                                <span className="block text-[9px] font-bold tracking-[0.16em] text-slate-400 uppercase">
                                    OFFICIAL BOOKSTORE
                                </span>
                            </div>
                        </Link>

                        <form
                            onSubmit={handleSearch}
                            className="hidden max-w-2xl flex-1 items-center md:flex"
                        >
                            <div className="relative flex w-full items-center rounded-full border border-slate-200 bg-slate-50/80 p-1 pl-4 transition focus-within:border-orange-400 focus-within:bg-white">
                                <Search className="h-4 w-4 shrink-0 text-slate-400" />
                                <input
                                    type="text"
                                    value={kataKunci}
                                    onChange={(e) => setKataKunci(e.target.value)}
                                    maxLength={60}
                                    placeholder="Cari judul buku, penulis, kategori, atau ISBN..."
                                    className="w-full bg-transparent px-3 py-1.5 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none"
                                />
                                <button
                                    type="submit"
                                    aria-label="Cari buku"
                                    className="flex h-8 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-orange-500 text-white transition hover:bg-orange-600"
                                >
                                    <Search className="h-4 w-4" />
                                </button>
                            </div>
                        </form>

                        <div className="flex shrink-0 items-center gap-4 sm:gap-5">
                            <Link
                                href="/wishlist"
                                className={`relative inline-flex items-center gap-1.5 text-xs font-semibold transition ${pathname === '/wishlist'
                                        ? 'text-orange-600'
                                        : 'text-slate-700 hover:text-orange-600'
                                    }`}
                            >
                                <Heart className="h-4 w-4" />
                                <span className="hidden sm:inline">Wishlist</span>
                                {wishlist.length > 0 && (
                                    <span className="rounded-full bg-orange-100 px-1.5 py-0.5 text-[10px] font-extrabold text-orange-600">
                                        {wishlist.length}
                                    </span>
                                )}
                            </Link>

                            <Link
                                href="/keranjang"
                                className={`relative inline-flex items-center gap-1.5 text-xs font-semibold transition ${pathname === '/keranjang'
                                        ? 'text-orange-600'
                                        : 'text-slate-700 hover:text-orange-600'
                                    }`}
                            >
                                <div className="relative">
                                    <ShoppingCart className="h-4 w-4" />
                                    <span className="absolute -top-2.5 -right-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-orange-500 px-1 text-[10px] font-extrabold text-white">
                                        {totalItem}
                                    </span>
                                </div>
                                <span className="hidden sm:inline">Keranjang</span>
                            </Link>

                            <button
                                type="button"
                                onClick={() => setModalLogin(true)}
                                className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-800 hover:text-orange-600"
                            >
                                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-orange-400 to-orange-600 text-white">
                                    <User className="h-3.5 w-3.5" />
                                </span>
                                <span className="hidden sm:inline">
                                    {namaUser ? `Halo, ${namaUser}` : 'Masuk / Daftar'}
                                </span>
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

                <div className="hidden border-b border-slate-200/80 bg-white lg:block">
                    <div className="container-toko flex items-center gap-6 py-2">
                        <div className="relative">
                            <button
                                type="button"
                                onClick={() => setDropdownKategori((prev) => !prev)}
                                className="flex cursor-pointer items-center gap-2.5 rounded-lg bg-orange-500 px-4 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-orange-600"
                            >
                                <Menu className="h-4 w-4" />
                                <span>Semua Kategori</span>
                                <ChevronDown className="ml-2 h-3.5 w-3.5" />
                            </button>

                            {dropdownKategori && (
                                <div
                                    onMouseLeave={() => setDropdownKategori(false)}
                                    className="absolute top-full left-0 z-50 mt-1.5 w-60 rounded-2xl border border-slate-200 bg-white p-2 shadow-lg"
                                >
                                    {daftarKategori.map((kat) => (
                                        <Link
                                            key={kat.slug}
                                            href={`/buku?kategori=${encodeURIComponent(kat.slug)}`}
                                            onClick={() => setDropdownKategori(false)}
                                            className="block rounded-xl px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-orange-50 hover:text-orange-600"
                                        >
                                            {kat.nama}
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>

                        <nav aria-label="Menu Kategori & Halaman">
                            <ul className="flex items-center gap-6">
                                {subMenuLinks.map((item) => {
                                    const IconComponent = item.icon;
                                    const aktif =
                                        item.href === '/'
                                            ? pathname === '/'
                                            : item.href === '/buku'
                                                ? pathname.startsWith('/buku')
                                                : item.href === '/tentang'
                                                    ? pathname === '/tentang'
                                                    : false;

                                    return (
                                        <li key={item.label}>
                                            <Link
                                                href={item.href}
                                                className={`relative inline-flex items-center gap-1.5 py-1.5 text-xs font-semibold transition ${aktif
                                                        ? 'font-bold text-orange-500'
                                                        : 'text-slate-600 hover:text-orange-500'
                                                    }`}
                                            >
                                                <IconComponent className="h-3.5 w-3.5" />
                                                <span>{item.label}</span>
                                                {item.badge && (
                                                    <span className="rounded-full bg-orange-500 px-1.5 py-0.2 text-[9px] font-extrabold text-white">
                                                        {item.badge}
                                                    </span>
                                                )}
                                                {aktif && (
                                                    <span className="absolute right-0 -bottom-2 left-0 h-0.5 rounded-full bg-orange-500" />
                                                )}
                                            </Link>
                                        </li>
                                    );
                                })}
                            </ul>
                        </nav>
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
                            {subMenuLinks.map((item) => (
                                <Link
                                    key={item.label}
                                    href={item.href}
                                    onClick={() => setMobileMenu(false)}
                                    className="rounded-lg px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-orange-50 hover:text-orange-600"
                                >
                                    {item.label}
                                </Link>
                            ))}
                            <Link
                                href="/kontak"
                                onClick={() => setMobileMenu(false)}
                                className="rounded-lg px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-orange-50 hover:text-orange-600"
                            >
                                Kontak
                            </Link>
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