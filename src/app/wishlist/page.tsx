'use client';

import { cinzel } from '@/lib/font';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useWishlist, useCart } from '@/lib/cart-context';
import { productImages } from '@/lib/data';
import Link from 'next/link';


export default function WishlistPage() {
  const { items, removeFromWishlist, wishlistCount } = useWishlist();
  const { addItem, isInCart } = useCart();

  return (
    <>
      <Header />
      <main className="pt-24 min-h-screen">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="text-center mb-12">
            <p className="text-[10px] tracking-[0.4em] text-zinc-500 uppercase mb-4">Saved Items</p>
            <h1 className={`${cinzel.className} text-4xl md:text-5xl gold-text mb-2`}>Your Wishlist</h1>
            <p className="text-sm text-zinc-500">{wishlistCount} item{wishlistCount !== 1 ? 's' : ''}</p>
          </div>

          {items.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-4xl mb-4 text-zinc-600">♡</div>
              <p className="text-zinc-400 mb-2">Your wishlist is empty</p>
              <p className="text-xs text-zinc-600 mb-6">Save items you love by clicking the heart icon</p>
              <Link
                href="/showroom"
                className={`${cinzel.className} inline-block px-8 py-3 text-xs tracking-[0.3em] uppercase border border-gold/40 text-gold-light hover:bg-gold/10 transition-all`}
              >
                Browse Showroom
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {items.map((item) => (
                <div key={item.slug} className="group bg-zinc-900/40 border border-white/5 overflow-hidden relative">
                  <Link href={`/product/${item.slug}`}>
                    <div className="aspect-[3/4] bg-zinc-800/30 overflow-hidden">
                      <img
                        src={productImages[item.slug] || item.image || ''}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                  </Link>

                  {/* Remove button */}
                  <button
                    onClick={() => removeFromWishlist(item.slug)}
                    className="absolute top-3 right-3 w-8 h-8 bg-black/50 rounded-full flex items-center justify-center text-zinc-400 hover:text-red-400 transition-colors"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>

                  <div className="p-4">
                    <Link href={`/product/${item.slug}`}>
                      <h3 className={`${cinzel.className} text-sm tracking-[0.15em] text-white mb-0.5`}>{item.name}</h3>
                      <p className="text-[10px] text-zinc-500 uppercase mb-2">
                        {item.category === 'silicone-dolls' ? 'Silicone Series' : item.category === 'tpe-dolls' ? 'TPE Series' : item.category === 'lingerie' ? 'Lingerie' : 'Adult Toys'}
                      </p>
                    </Link>
                    <p className={`${cinzel.className} text-base gold-text mb-3`}>${item.price.toLocaleString()}</p>

                    <button
                      onClick={() => addItem({ slug: item.slug, name: item.name, price: item.price, image: item.image, category: item.category })}
                      className={`w-full py-2 text-[10px] tracking-[0.25em] uppercase transition-all duration-300 ${
                        isInCart(item.slug)
                          ? 'bg-green-900/30 border border-green-700/50 text-green-400'
                          : 'border border-white/10 text-zinc-400 hover:border-gold/40 hover:text-gold-light hover:bg-gold/5'
                      }`}
                    >
                      {isInCart(item.slug) ? '✓ In Cart' : 'Add to Cart'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
