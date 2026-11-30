'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const slides = [
    {
        judulBaris1: 'Buku Baik,',
        judulBaris2: 'Untuk Hari yang',
        judulSorot: 'Lebih Baik',
        deskripsi: 'Temukan buku favoritmu di LenteraBuku dan mulai perjalanan baru hari ini.',
        ctaUtama: 'Belanja Sekarang',
        hrefUtama: '/buku',
    },
    {
        judulBaris1: 'Diskon Hingga 35%,',
        judulBaris2: 'Koleksi Buku',
        judulSorot: 'Best Seller',
        deskripsi: 'Temukan buku pengembangan diri, fiksi populer, hingga referensi terbaru.',
        ctaUtama: 'Cek Flash Sale',
        hrefUtama: '/buku?filter=flash-sale',
    },
    {
        judulBaris1: 'Bangun Kebiasaan',
        judulBaris2: 'Membaca Bersama',
        judulSorot: 'LenteraBuku',
        deskripsi: '100% buku original dengan pengiriman cepat ke seluruh Indonesia.',
        ctaUtama: 'Jelajahi Katalog',
        hrefUtama: '/buku',
    },
];

export default function HeroCarousel() {
    const [indexSlide, setIndexSlide] = useState(0);
    const slide = slides[indexSlide];

    useEffect(() => {
        const timer = setInterval(() => {
            setIndexSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
        }, 6000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section className="relative overflow-hidden rounded-[26px] bg-gradient-to-r from-[#FCEEDD] via-[#FBE7D2] to-[#F9DDC0] px-7 py-10 sm:px-12 sm:py-12">
            <div className="grid items-center gap-8 lg:grid-cols-12">
                <div className="space-y-5 pb-6 lg:col-span-6">
                    <h1 className="text-3xl leading-[1.15] font-extrabold tracking-tight text-slate-900 sm:text-[42px]">
                        {slide.judulBaris1}
                        <br />
                        {slide.judulBaris2}
                        <br />
                        <span className="text-[#FF6B00]">{slide.judulSorot}</span>
                    </h1>

                    <p className="max-w-sm text-sm leading-relaxed text-slate-600">
                        {slide.deskripsi}
                    </p>

                    <div className="pt-1">
                        <Link
                            href={slide.hrefUtama}
                            className="inline-flex items-center gap-2 rounded-full bg-[#FF6B00] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-orange-600"
                        >
                            <span>{slide.ctaUtama}</span>
                            <ArrowRight className="h-4 w-4" />
                        </Link>
                    </div>
                </div>

                <div className="lg:col-span-6">
                    <div className="relative mx-auto aspect-[4/3] w-full max-w-[560px] overflow-hidden rounded-[22px] shadow-xl sm:aspect-[16/10]">
                        <img
                            src="https://images.unsplash.com/photo-1683469225111-d2c44b48583d?q=80&w=1200&auto=format&fit=crop"
                            alt="Tumpukan buku di meja kerja"
                            className="h-full w-full object-cover"
                        />
                    </div>
                </div>
            </div>

            <div className="mt-2 flex items-center gap-1.5 sm:absolute sm:bottom-7 sm:left-12 sm:mt-0">
                {slides.map((_, idx) => (
                    <button
                        key={idx}
                        type="button"
                        onClick={() => setIndexSlide(idx)}
                        aria-label={`Slide ${idx + 1}`}
                        className={`h-1.5 cursor-pointer rounded-full transition-all ${indexSlide === idx ? 'w-6 bg-[#FF6B00]' : 'w-1.5 bg-orange-300/60'
                            }`}
                    />
                ))}
            </div>
        </section>
    );
}