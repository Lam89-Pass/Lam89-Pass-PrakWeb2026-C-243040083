import { daftarBuku } from '@/data/buku';

const VALID_SLUG = /^[a-z0-9-]+$/;

export function debugLog(event, detail) {
    if (process.env.NODE_ENV === 'development') {
        console.info(`[LenteraBuku][${event}]`, detail);
    }
}

export function formatRupiah(nominal) {
    return 'Rp' + new Intl.NumberFormat('id-ID', {
        maximumFractionDigits: 0,
    }).format(nominal);
}

export function getAllBooks() {
    return daftarBuku;
}

export function getFlashSaleBooks() {
    return daftarBuku.filter((buku) => buku.flashSale);
}

const ID_BUKU_TERLARIS = [
    'atomic-habits',
    'the-psychology-of-money',
    'laut-bercerita',
    'filosofi-teras',
    'sapiens',
];

export function getBestsellerBooks(limit = 5) {
    const pilihan = ID_BUKU_TERLARIS
        .map((id) => daftarBuku.find((buku) => buku.id === id))
        .filter(Boolean);

    if (pilihan.length >= limit) return pilihan.slice(0, limit);

    const tambahan = [...daftarBuku]
        .filter((buku) => buku.bestseller && !pilihan.includes(buku))
        .sort((a, b) => b.terjual - a.terjual);

    return [...pilihan, ...tambahan].slice(0, limit);
}

export function getBookById(rawId) {
    if (typeof rawId !== 'string' || !VALID_SLUG.test(rawId)) {
        debugLog('SECURITY_BLOCK_INVALID_SLUG', { rawId });
        return null;
    }

    const found = daftarBuku.find((item) => item.id === rawId) || null;
    debugLog('FETCH_BOOK_DETAIL', { id: rawId, found: Boolean(found) });
    return found;
}

const FOTO_SAMPUL_INTERNET = {
    'atomic-habits': 'https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg',
    'the-psychology-of-money':
        'https://books.google.com/books/content?id=P_xcEAAAQBAJ&printsec=frontcover&img=1&zoom=3&source=gbs_api',
    'laut-bercerita':
        'https://books.google.com/books/content?id=e-ZDDwAAQBAJ&printsec=frontcover&img=1&zoom=3&source=gbs_api',
    'filosofi-teras': 'https://covers.openlibrary.org/b/isbn/9786024125189-L.jpg',
    sapiens: 'https://covers.openlibrary.org/b/isbn/9780062316097-L.jpg',
    'laskar-pelangi': 'https://covers.openlibrary.org/b/isbn/9789793062792-L.jpg',
    'rich-dad-poor-dad': 'https://covers.openlibrary.org/b/isbn/9781612680194-L.jpg',
};

export function getFotoSampul(buku) {
    if (!buku) return null;
    return FOTO_SAMPUL_INTERNET[buku.id] || null;
}