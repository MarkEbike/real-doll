'use client';

import Link from 'next/link';
import { cinzel } from '@/lib/font';
import { useCart, useWishlist } from '@/lib/cart-context';
import { useT } from '@/lib/i18n/language-provider';
import LanguageSwitcher from './LanguageSwitcher';

export default function Header() {
  const { itemCount } = useCart();
  const { wishlistCount } = useWishlist();
  const { t } = useT();

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 glass">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className={`${cinzel.className} text-lg tracking-[0.3em] gold-text`}>
            REAL-DOLL
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/showroom?filter=sale" className="text-xs tracking-[0.2em] text-red-400 hover:text-red-300 transition-colors uppercase font-semibold">
              {t.nav.sale}
            </Link>
            <Link href="/showroom?filter=ready" className="text-xs tracking-[0.2em] text-green-400 hover:text-green-300 transition-colors uppercase font-semibold">
              {t.nav.readyToShip}
            </Link>
            <Link href="/#collections" className="text-xs tracking-[0.2em] text-zinc-400 hover:text-gold-light transition-colors uppercase">
              {t.nav.collections}
            </Link>
            <Link href="/showroom" className="text-xs tracking-[0.2em] text-zinc-400 hover:text-gold-light transition-colors uppercase">
              {t.nav.showroom}
            </Link>
            <Link href="/architect" className="text-xs tracking-[0.2em] text-zinc-400 hover:text-gold-light transition-colors uppercase">
              {t.nav.custom}
            </Link>
            <Link href="/guides" className="text-xs tracking-[0.2em] text-zinc-400 hover:text-gold-light transition-colors uppercase">
              {t.nav.guides}
            </Link>
            <Link href="/about" className="text-xs tracking-[0.2em] text-zinc-400 hover:text-gold-light transition-colors uppercase">
              {t.nav.about}
            </Link>
          </nav>

          {/* Right side: Icons + Contact */}
          <div className="flex items-center gap-4">
            {/* Wishlist */}
            <Link
              href="/wishlist"
              className="relative text-zinc-400 hover:text-gold-light transition-colors"
              title="Wishlist"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
              {wishlistCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-gold text-black text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {wishlistCount > 9 ? '9+' : wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link
              href="/cart"
              className="relative text-zinc-400 hover:text-gold-light transition-colors"
              title="Shopping Cart"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              {itemCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-gold text-black text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {itemCount > 9 ? '9+' : itemCount}
                </span>
              )}
            </Link>

            {/* Language Switcher */}
            <LanguageSwitcher />

            {/* Contact Button */}
            <Link
              href="/contact"
              className={`
                ${cinzel.className}
                text-[10px] tracking-[0.25em] uppercase
                px-5 py-2 border border-gold/40 text-gold-light
                hover:bg-gold/10 transition-all duration-300
              `}
            >
              {t.nav.contact}
            </Link>
          </div>
        </div>
      </header>

      {/* Trust Bar */}
      <div className="fixed top-16 left-0 right-0 z-40 trust-badge-bar">
        <span className="text-gold-light">
          <span className="rating-stars">★★★★★</span>
          <span className="ml-1.5 text-zinc-300">4.8/5 by 2,000+ customers</span>
        </span>
        <span className="text-zinc-500 hidden sm:inline">|</span>
        <span className="text-zinc-400 hidden sm:inline-flex items-center gap-1">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          Free Discreet Shipping
        </span>
        <span className="text-zinc-500 hidden md:inline">|</span>
        <span className="text-zinc-400 hidden md:inline-flex items-center gap-1">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/></svg>
          US Warehouse
        </span>
      </div>
    </>
  );
}
