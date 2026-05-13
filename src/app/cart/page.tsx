'use client';

import { cinzel } from '@/lib/font';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useCart } from '@/lib/cart-context';
import { productImages } from '@/lib/data';
import Link from 'next/link';
import { useT } from '@/lib/i18n/language-provider';

export default function CartPage() {
  const { items, itemCount, subtotal, removeItem, updateQuantity, clearCart } = useCart();
  const { t } = useT();

  return (
    <>
      <Header />
      <main className="pt-24 min-h-screen">
        <div className="max-w-4xl mx-auto px-6 py-12">
          <div className="text-center mb-12">
            <p className="text-[10px] tracking-[0.4em] text-zinc-500 uppercase mb-4">{t.cart.title}</p>
            <h1 className={`${cinzel.className} text-4xl md:text-5xl gold-text mb-2`}>{t.cart.title}</h1>
            <p className="text-sm text-zinc-500">
              {itemCount} {itemCount !== 1 ? 'items' : 'item'}
            </p>
          </div>

          {items.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-16 h-16 rounded-full bg-zinc-900/50 border border-white/5 flex items-center justify-center mx-auto mb-4">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-zinc-600">
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                  <line x1="3" y1="6" x2="21" y2="6"/>
                  <path d="M16 10a4 4 0 0 1-8 0"/>
                </svg>
              </div>
              <p className="text-zinc-400 mb-2">{t.cart.empty}</p>
              <p className="text-xs text-zinc-600 mb-6">{t.cart.emptyDesc}</p>
              <Link
                href="/showroom"
                className={`${cinzel.className} inline-block px-8 py-3 text-xs tracking-[0.3em] uppercase border border-gold/40 text-gold-light hover:bg-gold/10 transition-all`}
              >
                {t.cart.browseShowroom}
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.slug}
                  className="glass p-4 flex items-center gap-4 group"
                >
                  <div className="w-20 h-24 bg-zinc-800/50 flex-shrink-0 overflow-hidden">
                    <img
                      src={productImages[item.slug] || item.image || ''}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <Link href={`/product/${item.slug}`} className={`${cinzel.className} text-sm gold-text hover:opacity-80 transition-opacity`}>
                      {item.name}
                    </Link>
                    <p className="text-[10px] text-zinc-500 mt-0.5">
                      {item.material}{item.height ? ` · ${item.height}` : ''}{item.sizing ? ` · ${item.sizing}` : ''}
                    </p>
                    <p className={`${cinzel.className} text-sm gold-text mt-1`}>
                      ${item.price.toLocaleString()}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(item.slug, item.quantity - 1)}
                      className="w-7 h-7 border border-white/10 text-zinc-400 hover:border-gold/40 hover:text-gold-light transition-all text-xs"
                    >
                      −
                    </button>
                    <span className="w-8 text-center text-sm text-white">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.slug, item.quantity + 1)}
                      className="w-7 h-7 border border-white/10 text-zinc-400 hover:border-gold/40 hover:text-gold-light transition-all text-xs"
                    >
                      +
                    </button>
                  </div>

                  <p className={`${cinzel.className} text-base gold-text w-28 text-right`}>
                    ${(item.price * item.quantity).toLocaleString()}
                  </p>

                  <button
                    onClick={() => removeItem(item.slug)}
                    className="text-zinc-600 hover:text-red-400 transition-colors text-sm px-2"
                  >
                    ✕
                  </button>
                </div>
              ))}

              <div className="glass p-6 mt-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-zinc-400">{t.cart.subtotal} ({itemCount} items)</span>
                  <p className={`${cinzel.className} text-2xl gold-text`}>${subtotal.toLocaleString()}</p>
                </div>
                <p className="text-[10px] text-zinc-600 mb-6">
                  {t.cart.shippingNote}
                </p>

                <div className="flex items-center justify-center gap-6 mb-6 text-[10px] text-zinc-600">
                  <span className="flex items-center gap-1.5">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                    {t.cart.ssl}
                  </span>
                  <span>Visa</span>
                  <span>MC</span>
                  <span>PayPal</span>
                  <span>BTC/ETH</span>
                </div>

                <div className="flex gap-3">
                  <Link
                    href="/checkout"
                    className={`${cinzel.className} flex-1 py-3.5 text-xs tracking-[0.3em] uppercase border border-gold/40 text-gold-light hover:bg-gold/10 transition-all text-center`}
                  >
                    {t.cart.checkout}
                  </Link>
                  <button
                    onClick={clearCart}
                    className="px-6 py-3.5 text-[10px] tracking-[0.25em] uppercase text-zinc-500 hover:text-red-400 transition-colors border border-white/5"
                  >
                    {t.cart.clearAll}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
