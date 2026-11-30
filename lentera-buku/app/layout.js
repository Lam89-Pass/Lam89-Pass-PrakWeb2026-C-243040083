import { Plus_Jakarta_Sans } from 'next/font/google';
import { CartProvider } from '@/context/CartContext';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import './globals.css';

const jakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
});

export const metadata = {
  title: 'LenteraBuku — Official Bookstore & Katalog Buku',
  description: 'Temukan buku pilihanmu di LenteraBuku dengan promo dan gratis ongkir.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${jakartaSans.className} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-[#F8F9FB] text-slate-900">
        <CartProvider>
          <Navbar />
          <main className="container-toko flex-1 pt-6">
            {children}
          </main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}