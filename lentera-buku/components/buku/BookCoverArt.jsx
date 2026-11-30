'use client';

import { useState, useEffect } from 'react';
import { BookOpen } from 'lucide-react';

const COVER_INTERNET_MAP = {
    'atomic-habits': 'https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg',
    'laut-bercerita':
        'https://books.google.com/books/content?id=e-ZDDwAAQBAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api',
    'deep-work': 'https://covers.openlibrary.org/b/isbn/9781455586691-L.jpg',
    'filosofi-teras': 'https://covers.openlibrary.org/b/isbn/9786024125189-L.jpg',
    'psychology-of-money':
        'https://books.google.com/books/content?id=P_xcEAAAQBAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api',
    'the-psychology-of-money':
        'https://books.google.com/books/content?id=P_xcEAAAQBAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api',
    'clean-code': 'https://covers.openlibrary.org/b/isbn/9780132350884-L.jpg',
    sapiens: 'https://covers.openlibrary.org/b/isbn/9780062316097-L.jpg',
    'rich-dad-poor-dad': 'https://covers.openlibrary.org/b/isbn/9781612680194-L.jpg',
    'laskar-pelangi': 'https://covers.openlibrary.org/b/isbn/9789793062792-L.jpg',
    bulan:
        'https://books.google.com/books/content?id=BMU8DwAAQBAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api',
};

function cariUrlAwal(buku) {
    if (!buku) return null;
    if (buku.coverUrl) return buku.coverUrl;
    if (buku.gambar) return buku.gambar;

    if (buku.id && COVER_INTERNET_MAP[buku.id]) {
        return COVER_INTERNET_MAP[buku.id];
    }

    const slugJudul = (buku.judul || '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');

    for (const [key, url] of Object.entries(COVER_INTERNET_MAP)) {
        if (slugJudul.includes(key)) return url;
    }

    if (buku.isbn) {
        const cleanIsbn = String(buku.isbn).replace(/[^0-9X]/gi, '');
        if (cleanIsbn.length >= 10) {
            return `https://covers.openlibrary.org/b/isbn/${cleanIsbn}-L.jpg?default=false`;
        }
    }

    return null;
}

export default function BookCoverArt({ buku, size = 'md' }) {
    const [imgSrc, setImgSrc] = useState(() => cariUrlAwal(buku));
    const [sudahCariApi, setSudahCariApi] = useState(false);

    const dimensi =
        size === 'lg'
            ? 'h-72 w-48'
            : size === 'sm'
                ? 'h-32 w-22'
                : 'h-36 w-26';

    useEffect(() => {
        const urlAwal = cariUrlAwal(buku);
        if (urlAwal) {
            setImgSrc(urlAwal);
            return;
        }

        if (!buku?.judul || sudahCariApi) return;

        let aktif = true;
        const query = `${buku.judul} ${buku.penulis || ''}`.trim();

        fetch(
            `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(
                query
            )}&maxResults=1`
        )
            .then((res) => res.json())
            .then((data) => {
                if (!aktif) return;
                setSudahCariApi(true);
                const thumb = data?.items?.[0]?.volumeInfo?.imageLinks?.thumbnail;
                if (thumb) {
                    setImgSrc(thumb.replace('http://', 'https://'));
                }
            })
            .catch(() => {
                if (aktif) setSudahCariApi(true);
            });

        return () => {
            aktif = false;
        };
    }, [buku, sudahCariApi]);

    function handleImageError() {
        if (!sudahCariApi && buku?.judul) {
            setSudahCariApi(true);
            const query = `${buku.judul} ${buku.penulis || ''}`.trim();
            fetch(
                `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(
                    query
                )}&maxResults=1`
            )
                .then((res) => res.json())
                .then((data) => {
                    const thumb = data?.items?.[0]?.volumeInfo?.imageLinks?.thumbnail;
                    if (thumb) {
                        setImgSrc(thumb.replace('http://', 'https://'));
                    } else {
                        setImgSrc(null);
                    }
                })
                .catch(() => setImgSrc(null));
        } else {
            setImgSrc(null);
        }
    }

    return (
        <div
            className={`relative ${dimensi} overflow-hidden rounded-r-lg rounded-l-xs bg-slate-200 shadow-[4px_8px_16px_rgba(15,23,42,0.18)]`}
        >
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-2 bg-gradient-to-r from-black/25 via-white/25 to-transparent" />

            {imgSrc ? (
                <img
                    src={imgSrc}
                    alt={`Cover buku ${buku?.judul || 'LenteraBuku'}`}
                    onError={handleImageError}
                    loading="lazy"
                    className="h-full w-full object-cover"
                />
            ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-700 to-slate-900 p-2 text-center text-white">
                    <BookOpen className="h-5 w-5 text-orange-400" />
                    <p className="mt-1.5 line-clamp-3 text-[10px] leading-tight font-bold">
                        {buku?.judul}
                    </p>
                </div>
            )}
        </div>
    );
}