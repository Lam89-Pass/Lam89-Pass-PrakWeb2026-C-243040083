'use client';

import Link from 'next/link';
import { BookOpen, ArrowUp } from 'lucide-react';

const navigasiLinks = [
    { label: 'Beranda', href: '/' },
    { label: 'Kategori', href: '/buku' },
    { label: 'Tentang', href: '/tentang' },
    { label: 'Kontak', href: '/kontak' },
];

const bantuanLinks = [
    { label: 'FAQ', href: '/tentang' },
    { label: 'Pengiriman', href: '/tentang' },
    { label: 'Pembayaran', href: '/tentang' },
    { label: 'Retur & Refund', href: '/kontak' },
];

const lainnyaLinks = [
    { label: 'Blog', href: '/buku' },
    { label: 'Karir', href: '/tentang' },
    { label: 'Syarat & Ketentuan', href: '/tentang' },
    { label: 'Kebijakan Privasi', href: '/tentang' },
];

const sosialMedia = [
    { label: 'Instagram', path: 'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm5.5-.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2z' },
    { label: 'YouTube', path: 'M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8ZM10 15V9l5.2 3-5.2 3Z' },
    { label: 'TikTok', path: 'M16.6 5.8A4.3 4.3 0 0 1 15.3 3h-3v12.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.8a5.6 5.6 0 1 0 4.8 5.6V9.2a7.2 7.2 0 0 0 4.2 1.3V7.5a4.3 4.3 0 0 1-2.9-1.7Z' },
    { label: 'X', path: 'M18.2 3h2.9l-6.3 7.2L22 21h-5.8l-4.5-6-5.2 6H3.6l6.7-7.7L3 3h6l4.1 5.4L18.2 3Zm-1 16.2h1.6L8.2 4.7H6.5l10.7 14.5Z' },
];

const metodePembayaran = ['VISA', 'Mastercard', 'BCA', 'BRI'];

export default function Footer() {
    function handleScrollTop() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    return (
        <footer className="mt-16 bg-[#121023] text-white">
            <div className="container-toko pt-14 pb-8">
                <div className="grid gap-10 lg:grid-cols-12">
                    <div className="space-y-4 lg:col-span-4">
                        <Link href="/" className="inline-flex items-center gap-2">
                            <BookOpen className="h-7 w-7 stroke-[1.8] text-orange-500" />
                            <span className="text-xl font-extrabold tracking-tight">
                                Lentera<span className="text-orange-500">Buku</span>
                            </span>
                        </Link>
                        <p className="max-w-xs text-xs leading-relaxed text-slate-400 sm:text-sm">
                            Buku lebih dekat, ilmu lebih luas.
                        </p>
                        <div className="flex items-center gap-2.5 pt-1">
                            {sosialMedia.map((soc) => (
                                <a
                                    key={soc.label}
                                    href={`#${soc.label.toLowerCase()}`}
                                    aria-label={soc.label}
                                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-slate-300 transition hover:bg-orange-500 hover:text-white"
                                >
                                    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                                        <path d={soc.path} />
                                    </svg>
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-4 lg:col-span-2">
                        <h3 className="text-sm font-extrabold text-white">Navigasi</h3>
                        <ul className="space-y-2.5 text-xs text-slate-400 sm:text-sm">
                            {navigasiLinks.map((item) => (
                                <li key={item.label}>
                                    <Link href={item.href} className="transition hover:text-orange-400">
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="space-y-4 lg:col-span-2">
                        <h3 className="text-sm font-extrabold text-white">Bantuan</h3>
                        <ul className="space-y-2.5 text-xs text-slate-400 sm:text-sm">
                            {bantuanLinks.map((item) => (
                                <li key={item.label}>
                                    <Link href={item.href} className="transition hover:text-orange-400">
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="space-y-4 lg:col-span-2">
                        <h3 className="text-sm font-extrabold text-white">Lainnya</h3>
                        <ul className="space-y-2.5 text-xs text-slate-400 sm:text-sm">
                            {lainnyaLinks.map((item) => (
                                <li key={item.label}>
                                    <Link href={item.href} className="transition hover:text-orange-400">
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="space-y-4 border-slate-700/60 pl-0 lg:col-span-2 lg:border-l lg:pl-6">
                        <h3 className="text-sm font-extrabold text-white">Metode Pembayaran</h3>
                        <div className="flex flex-wrap gap-2">
                            {metodePembayaran.map((m) => {
                                if (m === 'VISA') {
                                    return (
                                        <div key={m} className="flex h-9 w-16 items-center justify-center rounded-md bg-white shadow-xs">
                                            <span className="text-sm font-black tracking-tighter text-[#1A1F71] italic">VISA</span>
                                        </div>
                                    );
                                }
                                if (m === 'Mastercard') {
                                    return (
                                        <div key={m} className="flex h-9 w-16 items-center justify-center rounded-md bg-white shadow-xs">
                                            <span className="h-4 w-4 rounded-full bg-[#EB001B]" />
                                            <span className="-ml-1.5 h-4 w-4 rounded-full bg-[#F79E1B]/90" />
                                        </div>
                                    );
                                }
                                if (m === 'BCA') {
                                    return (
                                        <div key={m} className="flex h-9 w-16 items-center justify-center rounded-md bg-white shadow-xs">
                                            <span className="text-xs font-black tracking-tight text-[#0060AF] italic">BCA</span>
                                        </div>
                                    );
                                }
                                return (
                                    <div key={m} className="flex h-9 w-16 items-center justify-center gap-0.5 rounded-md bg-white px-1 shadow-xs">
                                        <span className="rounded-xs bg-[#00529C] px-1 py-0.2 text-[9px] font-black text-white">KB</span>
                                        <span className="text-xs font-extrabold text-[#00529C]">BRI</span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
                    <p>&copy; 2025 LenteraBuku. Semua hak dilindungi.</p>
                    <button
                        type="button"
                        onClick={handleScrollTop}
                        aria-label="Kembali ke atas"
                        className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-orange-500"
                    >
                        <ArrowUp className="h-4 w-4" />
                    </button>
                </div>
            </div>
        </footer>
    );
}