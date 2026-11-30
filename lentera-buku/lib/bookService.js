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

export function getBookById(rawId) {
    if (typeof rawId !== 'string' || !VALID_SLUG.test(rawId)) {
        debugLog('SECURITY_BLOCK_INVALID_SLUG', { rawId });
        return null;
    }

    const found = daftarBuku.find((item) => item.id === rawId) || null;
    debugLog('FETCH_BOOK_DETAIL', { id: rawId, found: Boolean(found) });
    return found;
}