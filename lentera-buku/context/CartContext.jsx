'use client';

import { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext(null);
const CART_KEY = 'lenterabuku_cart_v2';
const WISHLIST_KEY = 'lenterabuku_wishlist_v2';

export function CartProvider({ children }) {
    const [items, setItems] = useState([]);
    const [wishlist, setWishlist] = useState([]);
    const [hydrated, setHydrated] = useState(false);

    useEffect(() => {
        try {
            const savedCart = window.localStorage.getItem(CART_KEY);
            const savedWish = window.localStorage.getItem(WISHLIST_KEY);
            if (savedCart) {
                const parsedCart = JSON.parse(savedCart);
                if (Array.isArray(parsedCart)) setItems(parsedCart);
            }
            if (savedWish) {
                const parsedWish = JSON.parse(savedWish);
                if (Array.isArray(parsedWish)) setWishlist(parsedWish);
            }
        } catch {
            window.localStorage.removeItem(CART_KEY);
            window.localStorage.removeItem(WISHLIST_KEY);
        } finally {
            setHydrated(true);
        }
    }, []);

    useEffect(() => {
        if (hydrated) {
            window.localStorage.setItem(CART_KEY, JSON.stringify(items));
            window.localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
        }
    }, [items, wishlist, hydrated]);

    function tambahKeKeranjang(buku, qty = 1) {
        if (!buku || buku.stok <= 0) return;

        setItems((prev) => {
            const existing = prev.find((item) => item.id === buku.id);
            if (existing) {
                const nextQty = Math.min(existing.qty + qty, buku.stok);
                return prev.map((item) =>
                    item.id === buku.id ? { ...item, qty: nextQty } : item
                );
            }
            return [
                ...prev,
                {
                    id: buku.id,
                    judul: buku.judul,
                    penulis: buku.penulis,
                    harga: buku.harga,
                    hargaCoret: buku.hargaCoret,
                    stok: buku.stok,
                    coverStyle: buku.coverStyle,
                    qty: Math.min(qty, buku.stok),
                },
            ];
        });
    }

    function ubahQty(id, delta) {
        setItems((prev) =>
            prev
                .map((item) => {
                    if (item.id !== id) return item;
                    const nextQty = item.qty + delta;
                    if (nextQty <= 0) return null;
                    return { ...item, qty: Math.min(nextQty, item.stok) };
                })
                .filter(Boolean)
        );
    }

    function hapusItem(id) {
        setItems((prev) => prev.filter((item) => item.id !== id));
    }

    function kosongkanKeranjang() {
        setItems([]);
    }

    function toggleWishlist(idBuku) {
        setWishlist((prev) =>
            prev.includes(idBuku)
                ? prev.filter((id) => id !== idBuku)
                : [...prev, idBuku]
        );
    }

    const totalItem = items.reduce((acc, item) => acc + item.qty, 0);
    const totalHarga = items.reduce((acc, item) => acc + item.harga * item.qty, 0);

    return (
        <CartContext.Provider
            value={{
                items,
                wishlist,
                totalItem,
                totalHarga,
                tambahKeKeranjang,
                ubahQty,
                hapusItem,
                kosongkanKeranjang,
                toggleWishlist,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const ctx = useContext(CartContext);
    if (!ctx) throw new Error('useCart harus digunakan di dalam CartProvider');
    return ctx;
}