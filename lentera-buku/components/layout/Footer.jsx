'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
    ChevronRight,
    BookOpen,
    Headphones,
    Mail,
    ArrowRight,
    ShieldCheck,
    Truck,
    Award,
    ArrowUp,
    CheckCircle2,
    Sparkles,
} from 'lucide-react';

const belanjaMudahLinks = [
    { label: 'Katalog Buku', href: '/buku' },
    { label: 'Promo & Diskon', href: '/buku?filter=flash-sale' },
    { label: 'Best Seller', href: '/buku?sort=terlaris' },
    { label: 'Terlaris', href: '/buku?sort=terlaris' },
    { label: 'Rekomendasi Buku', href: '/buku' },
];

const bantuanLinks = [
    { label: 'Pusat Bantuan', href: '/kontak' },
    { label: 'Cara Belanja', href: '/tentang' },
    { label: 'Pengiriman', href: '/tentang' },
    { label: 'Pengembalian', href: '/kontak' },
    { label: 'Syarat & Ketentuan', href: '/tentang' },
    { label: 'Kebijakan Privasi', href: '/tentang' },
];

export default function Footer() {
    const [email, setEmail] = useState('');
    const [subscribed, setSubscribed] = useState(false);

    function handleSubscribe(e) {
        e.preventDefault();
        if (!email.trim()) return;
        setSubscribed(true);
        setEmail('');
        setTimeout(() => setSubscribed(false), 3500);
    }

    function handleScrollTop() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    return (
        <footer className="relative mt-16 overflow-hidden bg-[#17152B] text-white">
            <div className="pointer-events-none w-full overflow-hidden bg-[#F6F7FB] leading-none">
                <svg
                    viewBox="0 0 1440 76"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-12 w-full sm:h-16"
                    preserveAspectRatio="none"
                >
                    <path
                        d="M0,36 C320,2 560,54 900,36 C1160,22 1320,6 1440,20 L1440,76 L0,76 Z"
                        fill="url(#footerTopRim)"
                    />
                    <path
                        d="M0,45 C320,12 560,62 900,44 C1160,30 1320,14 1440,28 L1440,76 L0,76 Z"
                        fill="#17152B"
                    />
                    <defs>
                        <linearGradient id="footerTopRim" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stopColor="#F97316" />
                            <stop offset="50%" stopColor="#FB923C" />
                            <stop offset="100%" stopColor="#F59E0B" />
                        </linearGradient>
                    </defs>
                </svg>
            </div>

            <div className="pointer-events-none absolute -top-12 right-0 h-80 w-96 rounded-full bg-orange-500/20 blur-3xl" />
            <div className="pointer-events-none absolute bottom-20 left-8 h-72 w-80 rounded-full bg-amber-400/20 blur-3xl" />

            <div className="container-toko relative z-10 pt-6 pb-14">
                <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
                    <div className="space-y-4 lg:col-span-4">
                        <Link href="/" className="inline-flex items-center gap-3">
                            <svg viewBox="0 0 48 48" className="h-11 w-11 shrink-0" fill="none">
                                <path d="M24 4L25.5 8.5L30 10L25.5 11.5L24 16L22.5 11.5L18 10L22.5 8.5L24 4Z" fill="#FBBF24" />
                                <circle cx="15" cy="12" r="1.5" fill="#FDBA74" />
                                <circle cx="33" cy="12" r="1.5" fill="#FDBA74" />
                                <path d="M6 17C12 16 19 18 24 22V40C19 36 12 34 6 35V17Z" fill="#FF6B00" />
                                <path d="M42 17C36 16 29 18 24 22V40C29 36 36 34 42 35V17Z" fill="#EA580C" />
                                <path d="M9 19C14 18.5 19.5 20 24 23.5V37.5C19.5 34 14 32.5 9 33V19Z" fill="#FFF7ED" />
                                <path d="M39 19C34 18.5 28.5 20 24 23.5V37.5C28.5 34 34 32.5 39 33V19Z" fill="#FFEDD5" />
                            </svg>
                            <span className="text-2xl font-extrabold tracking-tight">
                                <span className="text-white">Lentera</span>
                                <span className="text-[#FF6B00]">Buku</span>
                            </span>
                        </Link>

                        <p className="flex items-center gap-1.5 text-sm font-semibold text-amber-300">
                            <span>Buku hari ini, inspirasi esok nanti</span>
                            <Sparkles className="h-4 w-4 text-amber-400" />
                        </p>

                        <p className="max-w-sm text-xs leading-relaxed text-slate-300/90 sm:text-sm">
                            LenteraBuku adalah toko buku online yang hadir untuk menemani setiap langkahmu
                            menuju pengetahuan, imajinasi, dan masa depan yang lebih baik.
                        </p>

                        <div className="flex items-center gap-3 pt-1">
                            {[
                                { label: 'Instagram', path: 'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm5.5-.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2z' },
                                { label: 'YouTube', path: 'M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8ZM10 15V9l5.2 3-5.2 3Z' },
                                { label: 'TikTok', path: 'M16.6 5.8A4.3 4.3 0 0 1 15.3 3h-3v12.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.8a5.6 5.6 0 1 0 4.8 5.6V9.2a7.2 7.2 0 0 0 4.2 1.3V7.5a4.3 4.3 0 0 1-2.9-1.7Z' },
                                { label: 'X', path: 'M18.2 3h2.9l-6.3 7.2L22 21h-5.8l-4.5-6-5.2 6H3.6l6.7-7.7L3 3h6l4.1 5.4L18.2 3Zm-1 16.2h1.6L8.2 4.7H6.5l10.7 14.5Z' },
                                { label: 'Facebook', path: 'M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.6c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.4H7.5v3.2h2.7V21h3.3Z' },
                            ].map((soc) => (
                                <a
                                    key={soc.label}
                                    href={`#${soc.label.toLowerCase()}`}
                                    aria-label={soc.label}
                                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-slate-200 transition hover:border-orange-400 hover:bg-[#FF6B00] hover:text-white"
                                >
                                    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                                        <path d={soc.path} />
                                    </svg>
                                </a>
                            ))}
                        </div>

                        <div className="pt-2">
                            <svg viewBox="0 0 320 115" className="h-28 w-80" fill="none">
                                <ellipse cx="205" cy="70" rx="92" ry="42" fill="url(#footerBookLight)" />
                                <rect x="22" y="42" width="84" height="13" rx="3" fill="#4338CA" />
                                <rect x="27" y="45" width="74" height="7" rx="2" fill="#E0E7FF" />
                                <rect x="16" y="56" width="92" height="14" rx="3" fill="#6D28D9" />
                                <rect x="21" y="59" width="82" height="8" rx="2" fill="#F3E8FF" />
                                <rect x="24" y="71" width="88" height="13" rx="3" fill="#D97706" />
                                <rect x="29" y="74" width="78" height="7" rx="2" fill="#FEF3C7" />
                                <rect x="14" y="85" width="96" height="15" rx="3" fill="#EA580C" />
                                <rect x="19" y="88" width="86" height="9" rx="2" fill="#FFEDD5" />

                                <path d="M130 92 C155 82, 182 85, 205 95 C228 85, 255 82, 280 92 L273 102 C250 94, 227 97, 205 106 C183 97, 160 94, 137 102 Z" fill="#F97316" />
                                <path d="M138 89 C160 79, 183 82, 205 93 V76 C183 66, 160 65, 143 74 Z" fill="#FFFBEB" />
                                <path d="M272 89 C250 79, 227 82, 205 93 V76 C227 66, 250 65, 267 74 Z" fill="#FEF3C7" />

                                <path d="M176 42 L178 47 L183 49 L178 51 L176 56 L174 51 L169 49 L174 47 Z" fill="#FEF08A" />
                                <path d="M236 30 L237.5 34 L241.5 35.5 L237.5 37 L236 41 L234.5 37 L230.5 35.5 L234.5 34 Z" fill="#FBBF24" />
                                <circle cx="205" cy="28" r="2" fill="#FDE68A" />
                                <defs>
                                    <radialGradient id="footerBookLight" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(205 70) scale(92 42)">
                                        <stop stopColor="#FEF08A" stopOpacity="0.8" />
                                        <stop offset="0.55" stopColor="#F59E0B" stopOpacity="0.3" />
                                        <stop offset="1" stopColor="#F97316" stopOpacity="0" />
                                    </radialGradient>
                                </defs>
                            </svg>
                        </div>
                    </div>

                    <div className="space-y-4 lg:col-span-2">
                        <h3 className="flex items-center gap-2 text-base font-extrabold text-white">
                            <BookOpen className="h-4 w-4 text-[#FF6B00]" />
                            <span>Belanja Mudah</span>
                        </h3>
                        <ul className="space-y-3 text-xs text-slate-300 sm:text-sm">
                            {belanjaMudahLinks.map((item) => (
                                <li key={item.label}>
                                    <Link
                                        href={item.href}
                                        className="group inline-flex items-center gap-1.5 transition hover:text-orange-400"
                                    >
                                        <span>{item.label}</span>
                                        <ChevronRight className="h-3.5 w-3.5 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:text-orange-400" />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="space-y-4 lg:col-span-2">
                        <h3 className="flex items-center gap-2 text-base font-extrabold text-white">
                            <Headphones className="h-4 w-4 text-[#FF6B00]" />
                            <span>Bantuan</span>
                        </h3>
                        <ul className="space-y-3 text-xs text-slate-300 sm:text-sm">
                            {bantuanLinks.map((item) => (
                                <li key={item.label}>
                                    <Link
                                        href={item.href}
                                        className="group inline-flex items-center gap-1.5 transition hover:text-orange-400"
                                    >
                                        <span>{item.label}</span>
                                        <ChevronRight className="h-3.5 w-3.5 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:text-orange-400" />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="space-y-4 lg:col-span-4">
                        <h3 className="flex items-center gap-2 text-base font-extrabold text-white">
                            <Mail className="h-4 w-4 text-[#FF6B00]" />
                            <span>Newsletter</span>
                        </h3>

                        <p className="text-xs leading-relaxed text-slate-300/90 sm:text-sm">
                            Dapatkan informasi promo terbaru, rekomendasi buku, dan tips literasi
                            langsung di email Anda.
                        </p>

                        <form
                            onSubmit={handleSubscribe}
                            className="flex items-center rounded-full bg-white p-1.5 pl-4 shadow-md"
                        >
                            <Mail className="h-4 w-4 shrink-0 text-slate-400" />
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Masukkan email Anda"
                                className="w-full bg-transparent px-2.5 py-1 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none sm:text-sm"
                            />
                            <button
                                type="submit"
                                className="shrink-0 cursor-pointer rounded-full bg-gradient-to-r from-[#FF6B00] to-amber-500 px-5 py-2 text-xs font-bold text-white shadow-xs transition hover:from-orange-600 hover:to-amber-600"
                            >
                                Berlangganan
                            </button>
                        </form>

                        {subscribed && (
                            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                                <CheckCircle2 className="h-4 w-4" />
                                <span>Email berhasil didaftarkan!</span>
                            </p>
                        )}

                        <Link
                            href="/buku?filter=flash-sale"
                            className="group flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.07] p-4 backdrop-blur-xs transition hover:border-orange-400/50 hover:bg-white/[0.11]"
                        >
                            <div className="flex items-center gap-3.5">
                                <svg viewBox="0 0 44 44" className="h-12 w-12 shrink-0" fill="none">
                                    <rect x="6" y="18" width="32" height="22" rx="3" fill="#F8FAFC" />
                                    <rect x="4" y="13" width="36" height="6" rx="2" fill="#E2E8F0" />
                                    <rect x="19" y="13" width="6" height="27" fill="#FF6B00" />
                                    <path d="M22 13C17 13 13 10 14.5 7C16 4 20.5 7.5 22 13Z" fill="#FB923C" />
                                    <path d="M22 13C27 13 31 10 29.5 7C28 4 23.5 7.5 22 13Z" fill="#EA580C" />
                                </svg>
                                <p className="text-xs leading-snug font-medium text-slate-200 sm:text-sm">
                                    Nikmati promo spesial
                                    <br />
                                    untuk pelanggan setia!
                                </p>
                            </div>
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FF6B00] text-white transition-transform group-hover:translate-x-0.5">
                                <ArrowRight className="h-4 w-4" />
                            </span>
                        </Link>
                    </div>
                </div>

                <div className="mt-8 flex flex-col justify-between gap-6 border-y border-white/10 py-6 lg:flex-row lg:items-center">
                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-8">
                        <div className="flex items-center gap-3">
                            <ShieldCheck className="h-8 w-8 shrink-0 text-white stroke-[1.75]" />
                            <div className="text-xs leading-tight">
                                <p className="font-bold text-white">Transaksi Aman</p>
                                <p className="text-slate-300">&amp; Terpercaya</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <Truck className="h-8 w-8 shrink-0 text-white stroke-[1.75]" />
                            <div className="text-xs leading-tight">
                                <p className="font-bold text-white">Pengiriman Cepat</p>
                                <p className="text-slate-300">Seluruh Indonesia</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <Headphones className="h-8 w-8 shrink-0 text-white stroke-[1.75]" />
                            <div className="text-xs leading-tight">
                                <p className="font-bold text-white">Customer Service</p>
                                <p className="text-slate-300">24/7</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <Award className="h-8 w-8 shrink-0 text-white stroke-[1.75]" />
                            <div className="text-xs leading-tight">
                                <p className="font-bold text-white">100% Buku Original</p>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                        <div className="flex h-9 w-16 items-center justify-center rounded-md bg-white px-2 shadow-xs">
                            <span className="text-sm font-black tracking-tighter text-[#1A1F71] italic">VISA</span>
                        </div>
                        <div className="flex h-9 w-16 items-center justify-center rounded-md bg-white px-2 shadow-xs">
                            <span className="h-4 w-4 rounded-full bg-[#EB001B]" />
                            <span className="-ml-1.5 h-4 w-4 rounded-full bg-[#F79E1B]/90" />
                        </div>
                        <div className="flex h-9 w-16 items-center justify-center gap-0.5 rounded-md bg-white px-1.5 shadow-xs">
                            <span className="rounded-xs bg-[#00529C] px-1 py-0.2 text-[9px] font-black text-white">B</span>
                            <span className="text-xs font-extrabold text-[#00529C]">BRI</span>
                        </div>
                        <div className="flex h-9 w-16 items-center justify-center rounded-md bg-white px-1.5 shadow-xs">
                            <span className="text-xs font-black tracking-tight text-[#0060AF] italic">BCA</span>
                        </div>
                        <div className="flex h-9 w-16 flex-col items-center justify-center rounded-md bg-white px-1.5 shadow-xs">
                            <span className="h-2.5 w-3.5 rounded-xs bg-[#00AED6]" />
                            <span className="mt-0.5 text-[9px] leading-none font-extrabold text-slate-800">GoPay</span>
                        </div>
                    </div>
                </div>

                <div className="mt-6 flex flex-col items-center justify-between gap-4 text-xs text-slate-300 sm:flex-row">
                    <p>&copy; 2025 LenteraBuku. All rights reserved.</p>

                    <div className="flex flex-wrap items-center gap-4">
                        <div className="flex items-center gap-3">
                            <Link href="/tentang" className="hover:text-orange-400">Tentang Kami</Link>
                            <span className="text-slate-600">|</span>
                            <Link href="/tentang" className="hover:text-orange-400">Karir</Link>
                            <span className="text-slate-600">|</span>
                            <Link href="/buku" className="hover:text-orange-400">Blog</Link>
                            <span className="text-slate-600">|</span>
                            <Link href="/kontak" className="hover:text-orange-400">Kontak Kami</Link>
                        </div>

                        <button
                            type="button"
                            onClick={handleScrollTop}
                            aria-label="Kembali ke atas"
                            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-gradient-to-b from-amber-400 to-[#FF6B00] text-white shadow-lg transition hover:scale-105"
                        >
                            <ArrowUp className="h-4 w-4 stroke-[2.5]" />
                        </button>
                    </div>
                </div>
            </div>

            <div className="pointer-events-none absolute right-0 bottom-0 left-0 w-full overflow-hidden leading-none">
                <svg
                    viewBox="0 0 1440 68"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-11 w-full sm:h-14"
                    preserveAspectRatio="none"
                >
                    <path
                        d="M0,38 C260,6 520,58 880,26 C1150,2 1320,28 1440,36 L1440,68 L0,68 Z"
                        fill="url(#footerSweepingOrange)"
                    />
                    <path
                        d="M0,48 C340,18 680,64 1060,30 C1260,12 1370,34 1440,44 L1440,68 L0,68 Z"
                        fill="#2B2452"
                    />
                    <defs>
                        <linearGradient id="footerSweepingOrange" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stopColor="#EA580C" />
                            <stop offset="50%" stopColor="#F97316" />
                            <stop offset="100%" stopColor="#FBBF24" />
                        </linearGradient>
                    </defs>
                </svg>
            </div>
        </footer>
    );
}