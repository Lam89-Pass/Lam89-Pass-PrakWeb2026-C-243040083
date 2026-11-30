'use client';

import { useState } from 'react';
import { Mail, CheckCircle2 } from 'lucide-react';

export default function NewsletterBanner() {
    const [email, setEmail] = useState('');
    const [subscribed, setSubscribed] = useState(false);

    function handleSubscribe(e) {
        e.preventDefault();
        if (!email.trim()) return;
        setSubscribed(true);
        setEmail('');
        setTimeout(() => setSubscribed(false), 3500);
    }

    return (
        <section className="relative overflow-hidden rounded-[26px] bg-gradient-to-r from-[#FDEFE0] to-[#FBE1C7] px-7 py-9 sm:px-10">
            <div className="grid items-center gap-6 lg:grid-cols-12">
                <div className="space-y-3 lg:col-span-8">
                    <h2 className="text-xl leading-snug font-extrabold text-slate-900 sm:text-2xl">
                        Dapatkan Informasi Menarik
                        <br />
                        Seputar Buku &amp; Promo Terbaru!
                    </h2>
                    <p className="text-xs text-slate-600 sm:text-sm">Langsung melalui email kamu.</p>

                    <form
                        onSubmit={handleSubscribe}
                        className="flex max-w-md items-center gap-2 rounded-full bg-white p-1.5 pl-4 shadow-sm"
                    >
                        <Mail className="h-4 w-4 shrink-0 text-slate-400" />
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Masukkan email kamu..."
                            className="w-full bg-transparent px-1 py-1.5 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none"
                        />
                        <button
                            type="submit"
                            className="shrink-0 cursor-pointer rounded-full bg-[#FF6B00] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-orange-600"
                        >
                            Berlangganan
                        </button>
                    </form>

                    {subscribed && (
                        <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
                            <CheckCircle2 className="h-4 w-4" />
                            <span>Email berhasil didaftarkan!</span>
                        </p>
                    )}
                </div>

                <div className="hidden justify-end lg:col-span-4 lg:flex">
                    <svg viewBox="0 0 320 115" className="h-28 w-80" fill="none">
                        <ellipse cx="205" cy="70" rx="92" ry="42" fill="url(#newsletterBookLight)" />
                        <rect x="22" y="42" width="84" height="13" rx="3" fill="#F97316" />
                        <rect x="27" y="45" width="74" height="7" rx="2" fill="#FFEDD5" />
                        <rect x="16" y="56" width="92" height="14" rx="3" fill="#EA580C" />
                        <rect x="21" y="59" width="82" height="8" rx="2" fill="#FFE4C4" />
                        <rect x="24" y="71" width="88" height="13" rx="3" fill="#D97706" />
                        <rect x="29" y="74" width="78" height="7" rx="2" fill="#FEF3C7" />
                        <rect x="14" y="85" width="96" height="15" rx="3" fill="#FB923C" />
                        <rect x="19" y="88" width="86" height="9" rx="2" fill="#FFEDD5" />

                        <path d="M130 92 C155 82, 182 85, 205 95 C228 85, 255 82, 280 92 L273 102 C250 94, 227 97, 205 106 C183 97, 160 94, 137 102 Z" fill="#F97316" />
                        <path d="M138 89 C160 79, 183 82, 205 93 V76 C183 66, 160 65, 143 74 Z" fill="#FFFBEB" />
                        <path d="M272 89 C250 79, 227 82, 205 93 V76 C227 66, 250 65, 267 74 Z" fill="#FEF3C7" />

                        <path d="M176 42 L178 47 L183 49 L178 51 L176 56 L174 51 L169 49 L174 47Z" fill="#FEF08A" />
                        <path d="M236 30 L237.5 34 L241.5 35.5 L237.5 37 L236 41 L234.5 37 L230.5 35.5 L234.5 34Z" fill="#FBBF24" />
                        <defs>
                            <radialGradient id="newsletterBookLight" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(205 70) scale(92 42)">
                                <stop stopColor="#FEF08A" stopOpacity="0.9" />
                                <stop offset="0.55" stopColor="#F59E0B" stopOpacity="0.25" />
                                <stop offset="1" stopColor="#F97316" stopOpacity="0" />
                            </radialGradient>
                        </defs>
                    </svg>
                </div>
            </div>
        </section>
    );
}