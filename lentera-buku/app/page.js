import Link from 'next/link';
import {
  ShieldCheck,
  Truck,
  PackageCheck,
  RefreshCw,
  ArrowRight,
  BookOpen,
  GraduationCap,
  Code2,
  BarChart3,
  User,
  HeartPulse,
  Landmark,
  Palette,
  BookMarked,
  Star,
} from 'lucide-react';
import { daftarKategori } from '@/data/buku';
import { getFlashSaleBooks } from '@/lib/bookService';
import HeroCarousel from '@/components/home/HeroCarousel';
import FlashSaleSection from '@/components/home/FlashSaleSection';

const ikonKategoriMap = {
  Fiksi: BookOpen,
  Pendidikan: GraduationCap,
  'Teknologi & IT': Code2,
  'Bisnis & Manajemen': BarChart3,
  'Pengembangan Diri': User,
  Kesehatan: HeartPulse,
  'Agama & Spiritual': Landmark,
  'Hobi & Gaya Hidup': Palette,
  'Buku Anak': BookMarked,
  'Komik & Novel Grafis': Star,
};

const keunggulanToko = [
  {
    judul: '100% Buku Original',
    deskripsi: 'Jaminan buku asli dari penerbit resmi.',
    icon: ShieldCheck,
  },
  {
    judul: 'Gratis Ongkir',
    deskripsi: 'Min. belanja Rp250.000.',
    icon: Truck,
  },
  {
    judul: 'Pengiriman Cepat',
    deskripsi: 'Proses cepat & aman sampai tujuan.',
    icon: PackageCheck,
  },
  {
    judul: 'Garansi Tukar Buku',
    deskripsi: 'Jika buku cacat/rusak saat diterima.',
    icon: RefreshCw,
  },
];

export default function HomePage() {
  const bukuFlashSale = getFlashSaleBooks();

  return (
    <div className="space-y-8">
      <HeroCarousel />

      <section className="grid grid-cols-1 gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs sm:grid-cols-2 lg:grid-cols-4">
        {keunggulanToko.map((item) => {
          const IconComp = item.icon;
          return (
            <div key={item.judul} className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-500">
                <IconComp className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-xs font-extrabold text-slate-900">{item.judul}</h2>
                <p className="mt-0.5 text-[11px] text-slate-500">{item.deskripsi}</p>
              </div>
            </div>
          );
        })}
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="h-5 w-1.5 rounded-full bg-orange-500" />
            <h2 className="text-lg font-extrabold text-slate-900">Jelajahi Kategori</h2>
          </div>

          <Link
            href="/buku"
            className="inline-flex items-center gap-1 text-xs font-bold text-orange-500 hover:text-orange-600"
          >
            <span>Lihat Semua Kategori</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5 lg:grid-cols-10">
          {daftarKategori.map((kat) => {
            const IconComp = ikonKategoriMap[kat.nama] || BookOpen;
            return (
              <Link
                key={kat.slug}
                href={`/buku?kategori=${encodeURIComponent(kat.slug)}`}
                className="group flex flex-col items-center justify-center rounded-2xl border border-slate-200/80 bg-white p-3.5 text-center shadow-xs transition hover:-translate-y-0.5 hover:border-orange-400 hover:shadow-sm"
              >
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl transition-transform group-hover:scale-110 ${kat.warna}`}
                >
                  <IconComp className="h-5 w-5" />
                </div>
                <span className="mt-2.5 line-clamp-2 text-[11px] leading-tight font-bold text-slate-700 group-hover:text-orange-600">
                  {kat.nama}
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <FlashSaleSection bukuFlashSale={bukuFlashSale} />
    </div>
  );
}