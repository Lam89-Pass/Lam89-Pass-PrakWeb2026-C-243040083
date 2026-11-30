'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
    Sparkles,
    ArrowRight,
    PlayCircle,
    ChevronLeft,
    ChevronRight,
} from 'lucide-react';

const slides = [
    {
        badge: 'LenteraBuku - Teman Setia Pecinta Buku',
        judulBaris1: 'Temukan Buku',
        judulBaris2: 'Pilihanmu di',
        judulSorot: 'LenteraBuku',
        deskripsi:
            'Koleksi lengkap, buku original, harga terbaik, dan pengalaman belanja yang menyenangkan.',
        ctaUtama: 'Belanja Sekarang',
        hrefUtama: '/buku',
    },
    {
        badge: 'Promo Spesial Akhir Bulan 2026',
        judulBaris1: 'Diskon Hingga 35%',
        judulBaris2: 'Koleksi Buku',
        judulSorot: 'Best Seller',
        deskripsi:
            'Temukan buku pengembangan diri, fiksi populer, hingga referensi teknologi terbaru.',
        ctaUtama: 'Cek Flash Sale',
        hrefUtama: '/buku?filter=flash-sale',
    },
    {
        badge: 'Gratis Ongkir ke Seluruh Indonesia',
        judulBaris1: 'Bangun Kebiasaan',
        judulBaris2: 'Membaca Bersama',
        judulSorot: 'LenteraBuku',
        deskripsi:
            '100% buku original bersegel penerbit dengan pengiriman cepat dan garansi tukar baru.',
        ctaUtama: 'Jelajahi Katalog',
        hrefUtama: '/buku',
    },
];

export default function HeroCarousel() {
    const [indexSlide, setIndexSlide] = useState(0);
    const slide = slides[indexSlide];

    return (
        <section className="relative overflow-hidden rounded-[26px] bg-gradient-to-r from-[#231C42] via-[#3B2B54] to-[#7B523B] px-7 py-9 text-white shadow-md sm:px-14 sm:py-11">
            <div
                className="pointer-events-none absolute top-0 right-0 h-full w-3/5 opacity-95"
                style={{
                    background:
                        'radial-gradient(circle at 62% 52%, rgba(253, 224, 130, 0.52) 0%, rgba(245, 158, 11, 0.25) 36%, rgba(35, 28, 66, 0) 72%)',
                }}
            />

            <div className="relative z-10 grid items-center gap-6 lg:grid-cols-12">
                <div className="space-y-4 lg:col-span-6">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-medium text-amber-200 backdrop-blur-xs">
                        <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                        <span>{slide.badge}</span>
                    </span>

                    <div className="relative inline-block">
                        <h1 className="text-3xl leading-[1.15] font-extrabold tracking-tight sm:text-[42px]">
                            {slide.judulBaris1}
                            <br />
                            {slide.judulBaris2}
                            <br />
                            <span className="text-[#FF7A1A]">{slide.judulSorot}</span>
                        </h1>

                        <svg
                            viewBox="0 0 36 36"
                            className="pointer-events-none absolute -top-2 -right-8 h-8 w-8 text-amber-400"
                            fill="none"
                        >
                            <path d="M6 12L14 4" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                            <path d="M12 18L24 12" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                            <path d="M14 25L25 23" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                        </svg>
                    </div>

                    <p className="max-w-md text-xs leading-relaxed text-slate-200/95 sm:text-sm">
                        {slide.deskripsi}
                    </p>

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                        <Link
                            href={slide.hrefUtama}
                            className="inline-flex items-center gap-2 rounded-full bg-[#FF6B00] px-6 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-orange-600 sm:text-sm"
                        >
                            <span>{slide.ctaUtama}</span>
                            <ArrowRight className="h-4 w-4" />
                        </Link>

                        <Link
                            href="/buku"
                            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-xs font-semibold text-white backdrop-blur-xs transition hover:bg-white/20 sm:text-sm"
                        >
                            <PlayCircle className="h-4 w-4 text-orange-300" />
                            <span>Lihat Katalog</span>
                        </Link>
                    </div>
                </div>

                <div className="relative hidden lg:col-span-6 lg:flex lg:justify-center">
                    <svg
                        viewBox="0 0 540 280"
                        className="h-[260px] w-full max-w-[540px] drop-shadow-xl"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <g opacity="0.92">
                            <path d="M295 0 C310 35, 335 45, 355 25 C340 8, 315 2, 295 0 Z" fill="#4D7C0F" />
                            <path d="M335 0 C340 52, 372 72, 398 48 C382 22, 355 8, 335 0 Z" fill="#65A30D" />
                            <path d="M380 0 C375 65, 412 95, 445 68 C430 35, 405 12, 380 0 Z" fill="#3F6212" />
                            <path d="M425 0 C425 58, 465 82, 495 52 C475 24, 450 8, 425 0 Z" fill="#4D7C0F" />
                            <path d="M352 42 C365 78, 392 92, 412 72" stroke="#84CC16" strokeWidth="2" strokeLinecap="round" />
                        </g>

                        <path d="M25 248 Q270 238 515 248 L515 275 L25 275 Z" fill="url(#tableGrad)" />

                        <g transform="translate(88, 52)">
                            <circle cx="64" cy="112" r="78" fill="url(#lanternHalo)" />
                            <circle cx="64" cy="10" r="8" stroke="#334155" strokeWidth="3.5" />
                            <path d="M44 26 C44 18, 84 18, 84 26 L92 38 L36 38 Z" fill="#1E293B" />
                            <rect x="30" y="38" width="68" height="7" rx="3.5" fill="#334155" />
                            <path d="M38 45 L90 45 L84 162 L44 162 Z" fill="url(#lanternGlass)" stroke="#1E293B" strokeWidth="3" />
                            <ellipse cx="64" cy="108" rx="20" ry="34" fill="#FFFBEB" />
                            <ellipse cx="64" cy="112" rx="11" ry="20" fill="#FDE047" />
                            <line x1="51" y1="45" x2="53" y2="162" stroke="#1E293B" strokeWidth="2.5" />
                            <line x1="77" y1="45" x2="75" y2="162" stroke="#1E293B" strokeWidth="2.5" />
                            <rect x="34" y="162" width="60" height="8" rx="3.5" fill="#334155" />
                            <path d="M28 170 L100 170 L106 186 L22 186 Z" fill="#1E293B" />
                        </g>

                        <g transform="translate(222, 68)">
                            <g transform="translate(18, 0)">
                                <rect x="0" y="0" width="215" height="27" rx="5" fill="#B85332" />
                                <rect x="6" y="4" width="203" height="19" rx="3" fill="#D46A46" />
                                <rect x="14" y="0" width="6" height="27" fill="#8C3B20" />
                                <rect x="195" y="0" width="6" height="27" fill="#8C3B20" />
                                <text x="108" y="17" textAnchor="middle" fill="#FFF7ED" fontSize="11" fontWeight="800" letterSpacing="1.2">
                                    FIKSI
                                </text>
                            </g>

                            <g transform="translate(4, 28)">
                                <rect x="0" y="0" width="242" height="28" rx="5" fill="#D97724" />
                                <rect x="6" y="4" width="230" height="20" rx="3" fill="#F39237" />
                                <rect x="16" y="0" width="6" height="28" fill="#B45309" />
                                <rect x="220" y="0" width="6" height="28" fill="#B45309" />
                                <text x="121" y="18" textAnchor="middle" fill="#1E1B2E" fontSize="10.5" fontWeight="800" letterSpacing="0.8">
                                    PENGEMBANGAN DIRI
                                </text>
                            </g>

                            <g transform="translate(12, 57)">
                                <rect x="0" y="0" width="228" height="28" rx="5" fill="#1E3A5F" />
                                <rect x="6" y="4" width="216" height="20" rx="3" fill="#2B507E" />
                                <rect x="15" y="0" width="6" height="28" fill="#152842" />
                                <rect x="207" y="0" width="6" height="28" fill="#152842" />
                                <text x="114" y="18" textAnchor="middle" fill="#F8FAFC" fontSize="11" fontWeight="800" letterSpacing="1">
                                    TEKNOLOGI &amp; IT
                                </text>
                            </g>

                            <g transform="translate(0, 86)">
                                <rect x="0" y="0" width="248" height="29" rx="5" fill="#D99B26" />
                                <rect x="6" y="4" width="236" height="21" rx="3" fill="#F2B844" />
                                <rect x="16" y="0" width="6" height="29" fill="#B47B12" />
                                <rect x="226" y="0" width="6" height="29" fill="#B47B12" />
                                <text x="124" y="18" textAnchor="middle" fill="#1E1B2E" fontSize="11.5" fontWeight="800" letterSpacing="1.2">
                                    BISNIS
                                </text>
                            </g>

                            <g transform="translate(14, 116)">
                                <rect x="0" y="0" width="222" height="27" rx="5" fill="#645378" />
                                <rect x="6" y="4" width="210" height="19" rx="3" fill="#7D6B94" />
                                <rect x="15" y="0" width="6" height="27" fill="#4A3C5B" />
                                <rect x="201" y="0" width="6" height="27" fill="#4A3C5B" />
                                <text x="111" y="17" textAnchor="middle" fill="#F8FAFC" fontSize="11" fontWeight="800" letterSpacing="1">
                                    PENDIDIKAN
                                </text>
                            </g>

                            <g transform="translate(2, 144)">
                                <rect x="0" y="0" width="246" height="28" rx="5" fill="#453A59" />
                                <rect x="6" y="4" width="234" height="20" rx="3" fill="#5A4D73" />
                                <rect x="16" y="0" width="6" height="28" fill="#312842" />
                                <rect x="224" y="0" width="6" height="28" fill="#312842" />
                                <text x="123" y="18" textAnchor="middle" fill="#F1F5F9" fontSize="10.5" fontWeight="800" letterSpacing="1">
                                    DAN LAINNYA
                                </text>
                            </g>
                        </g>

                        <defs>
                            <radialGradient id="lanternHalo" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(64 112) scale(78)">
                                <stop stopColor="#FEF08A" stopOpacity="0.95" />
                                <stop offset="0.55" stopColor="#F59E0B" stopOpacity="0.4" />
                                <stop offset="1" stopColor="#F59E0B" stopOpacity="0" />
                            </radialGradient>
                            <linearGradient id="lanternGlass" x1="64" y1="45" x2="64" y2="162" gradientUnits="userSpaceOnUse">
                                <stop stopColor="#FEF9C3" stopOpacity="0.95" />
                                <stop offset="1" stopColor="#FBBF24" stopOpacity="0.85" />
                            </linearGradient>
                            <linearGradient id="tableGrad" x1="25" y1="248" x2="515" y2="248" gradientUnits="userSpaceOnUse">
                                <stop stopColor="#3B2322" />
                                <stop offset="0.35" stopColor="#7C4A2D" />
                                <stop offset="1" stopColor="#3B2322" />
                            </linearGradient>
                        </defs>
                    </svg>
                </div>
            </div>

            <button
                type="button"
                onClick={() => setIndexSlide((p) => (p === 0 ? slides.length - 1 : p - 1))}
                aria-label="Slide sebelumnya"
                className="absolute top-1/2 left-3.5 z-20 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-xs transition hover:bg-white/30"
            >
                <ChevronLeft className="h-4 w-4" />
            </button>

            <button
                type="button"
                onClick={() => setIndexSlide((p) => (p === slides.length - 1 ? 0 : p + 1))}
                aria-label="Slide berikutnya"
                className="absolute top-1/2 right-3.5 z-20 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-xs transition hover:bg-white/30"
            >
                <ChevronRight className="h-4 w-4" />
            </button>

            <div className="mt-4 flex justify-center gap-1.5">
                {slides.map((_, idx) => (
                    <button
                        key={idx}
                        type="button"
                        onClick={() => setIndexSlide(idx)}
                        aria-label={`Slide ${idx + 1}`}
                        className={`h-1.5 cursor-pointer rounded-full transition-all ${indexSlide === idx ? 'w-6 bg-[#FF6B00]' : 'w-1.5 bg-white/45'
                            }`}
                    />
                ))}
            </div>
        </section>
    );
}