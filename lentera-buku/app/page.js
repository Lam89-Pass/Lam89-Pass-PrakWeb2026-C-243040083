import Link from 'next/link';
import {
  ShieldCheck,
  Truck,
  Headphones,
  RefreshCw,
  ArrowRight,
  BookOpen,
  GraduationCap,
  Briefcase,
  HeartPulse,
  Laptop,
  Palette,
} from 'lucide-react';
import { getFlashSaleBooks, getBestsellerBooks, getFotoSampul } from '@/lib/bookService';
import HeroCarousel from '@/components/home/HeroCarousel';
import FlashSaleSection from '@/components/home/FlashSaleSection';
import NewsletterBanner from '@/components/home/NewsletterBanner';

const kategoriCepat = [
  { label: 'Fiksi', icon: BookOpen, href: '/buku?kategori=fiksi' },
  { label: 'Pendidikan', icon: GraduationCap, href: '/buku?kategori=pendidikan' },
  { label: 'Bisnis', icon: Briefcase, href: '/buku?kategori=bisnis' },
  { label: 'Kesehatan', icon: HeartPulse, href: '/buku' },
  { label: 'Teknologi', icon: Laptop, href: '/buku?kategori=teknologi-it' },
  { label: 'Self-Improvement', icon: Palette, href: '/buku?kategori=pengembangan-diri' },
];

const keunggulanToko = [
  { judul: 'Pengiriman Cepat', deskripsi: 'Seluruh Indonesia', icon: Truck },
  { judul: 'Transaksi Aman', deskripsi: '& Terpercaya', icon: ShieldCheck },
  { judul: 'Customer Service', deskripsi: '24/7', icon: Headphones },
  { judul: 'Mudah Dikembalikan', deskripsi: 'Jika Ada Kendala', icon: RefreshCw },
];

export default function HomePage() {
  const bukuTerlaris = getBestsellerBooks(5);
  const bukuFlashSale = getFlashSaleBooks();

  const bukuPromo1 = bukuTerlaris[0];
  const bukuPromo2 = bukuTerlaris[1];
  const bukuPaket = bukuTerlaris[2];

  return (
    <div className="space-y-10">
      <HeroCarousel />

      <section className="grid grid-cols-3 gap-3 sm:grid-cols-6">
        {kategoriCepat.map((kat) => {
          const IconComp = kat.icon;
          return (
            <Link
              key={kat.label}
              href={kat.href}
              className="group flex flex-col items-center gap-2.5 rounded-2xl bg-[#F3F1EF] py-5 text-center transition hover:bg-orange-50"
            >
              <IconComp className="h-6 w-6 text-slate-700 group-hover:text-orange-600" />
              <span className="text-[11px] leading-tight font-semibold text-slate-800">
                {kat.label}
              </span>
            </Link>
          );
        })}
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        <div className="relative flex items-center justify-between overflow-hidden rounded-[22px] bg-gradient-to-br from-[#FFB672] to-[#FF8A3D] p-6 sm:p-7">
          <div className="relative z-10 max-w-[220px] space-y-2">
            <h3 className="text-xl leading-snug font-extrabold text-slate-900 sm:text-2xl">
              Diskon Spesial
              <br />
              Buku Pilihan
            </h3>
            <p className="text-xs font-semibold text-slate-800 sm:text-sm">
              hingga <span className="text-2xl font-black text-white">50%</span>
            </p>
            <Link
              href="/buku?filter=flash-sale"
              className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-slate-900 shadow-xs transition hover:bg-slate-50"
            >
              <span>Lihat Promo</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="relative hidden h-32 w-40 shrink-0 sm:block">
            {bukuPromo2 && (
              <img
                src={getFotoSampul(bukuPromo2)}
                alt={bukuPromo2.judul}
                className="absolute top-1 right-0 h-28 w-20 rotate-[10deg] rounded-md object-cover shadow-xl ring-1 ring-black/5"
              />
            )}
            {bukuPromo1 && (
              <img
                src={getFotoSampul(bukuPromo1)}
                alt={bukuPromo1.judul}
                className="absolute top-5 left-0 h-32 w-22 -rotate-[8deg] rounded-md object-cover shadow-2xl ring-1 ring-black/5"
              />
            )}
          </div>
        </div>

        <div className="relative flex items-center justify-between overflow-hidden rounded-[22px] bg-gradient-to-br from-[#CFD3F3] to-[#B9BEEE] p-6 sm:p-7">
          <div className="relative z-10 max-w-[220px] space-y-2">
            <h3 className="text-xl leading-snug font-extrabold text-slate-900 sm:text-2xl">
              Paket Buku
              <br />
              Lebih Hemat
            </h3>
            <p className="text-xs font-semibold text-slate-700 sm:text-sm">
              Mulai dari
              <br />
              <span className="text-xl font-black text-[#FF6B00]">Rp 99.000</span>
            </p>
            <Link
              href="/buku"
              className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-slate-900 shadow-xs transition hover:bg-slate-50"
            >
              <span>Lihat Paket</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {bukuPaket && (
            <img
              src={getFotoSampul(bukuPaket)}
              alt={bukuPaket.judul}
              className="hidden h-36 w-24 shrink-0 -rotate-[6deg] rounded-md object-cover shadow-2xl ring-1 ring-black/5 sm:block"
            />
          )}
        </div>
      </section>

      <FlashSaleSection bukuFlashSale={bukuTerlaris} />

      <section className="flex flex-col gap-5 rounded-2xl bg-[#F6F4F1] px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
        {keunggulanToko.map((item) => {
          const IconComp = item.icon;
          return (
            <div key={item.judul} className="flex items-center gap-3">
              <IconComp className="h-7 w-7 shrink-0 stroke-[1.6] text-slate-800" />
              <div className="text-xs leading-tight">
                <p className="font-bold text-slate-900">{item.judul}</p>
                <p className="text-slate-500">{item.deskripsi}</p>
              </div>
            </div>
          );
        })}
      </section>

      <NewsletterBanner />
    </div>
  );
}