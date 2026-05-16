'use client';

import { useState } from 'react';
import { cinzel } from '@/lib/font';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { productImages, productGalleries, productSpecs, productPriceTiers } from '@/lib/data';
import type { SpecItem, PriceTier } from '@/lib/data';
import { useCart, useWishlist } from '@/lib/cart-context';
import Link from 'next/link';
import type { CatalogProduct } from '@/lib/catalog';


type ProductDetail = CatalogProduct & {
  size?: string;
  specs?: SpecItem[];
  priceTiers?: PriceTier[];
};

export default function ProductDetailClient({ product }: { product: ProductDetail }) {
  const { addItem, isInCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const isLingerie = product.category === 'lingerie';
  const isToy = product.category === 'adult-toys';

  // ─── Gallery state ────────────────────────────────────
  const galleries = product.gallery?.length
    ? product.gallery
    : productGalleries[product.slug] || [productImages[product.slug] || ''];
  const [activeImage, setActiveImage] = useState(0);

  // ─── Price tier state ─────────────────────────────────
  const tiers = (product.priceTiers as PriceTier[] | undefined)?.length
    ? (product.priceTiers as PriceTier[])
    : productPriceTiers[product.slug] || [];
  const [activeTier, setActiveTier] = useState<number>(
    tiers.findIndex((t) => t.popular) >= 0 ? tiers.findIndex((t) => t.popular) : 0
  );
  const currentTier = tiers[activeTier] || null;
  const displayPrice = currentTier?.price || product.price;

  // ─── Spec categories ──────────────────────────────────
  const specs = (product.specs as SpecItem[] | undefined)?.length
    ? (product.specs as SpecItem[])
    : productSpecs[product.slug] || [];
  const materialSpecs = specs.filter((s) => s.category === 'material');
  const measurementSpecs = specs.filter((s) => s.category === 'measurements');
  const featureSpecs = specs.filter((s) => s.category === 'features');
  const optionSpecs = specs.filter((s) => s.category === 'options');

  const handleAddToCart = () => {
    addItem({
      slug: product.slug,
      name: currentTier ? `${product.name} (${currentTier.label})` : product.name,
      price: displayPrice,
      image: product.image || productImages[product.slug],
      category: product.category,
      material: product.material,
      height: product.height,
      sizing: product.sizing || product.size,
    });
  };

  return (
    <>
      <Header />
      <main className="pt-24 min-h-screen">
        <div className="max-w-7xl mx-auto px-6 py-12">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-[10px] tracking-[0.15em] text-zinc-600 mb-8">
            <Link href="/" className="hover:text-zinc-400 transition-colors">Home</Link>
            <span>/</span>
            <Link href={`/category/${product.category}`} className="hover:text-zinc-400 transition-colors">
              {product.category === 'silicone-dolls' ? 'Silicone Dolls' : product.category === 'tpe-dolls' ? 'TPE Dolls' : product.category === 'lingerie' ? 'Lingerie' : 'Adult Toys'}
            </Link>
            <span>/</span>
            <span className="text-zinc-400">{product.name}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* ── LEFT: Image Gallery ─────────────────────── */}
            <div>
              {/* Main image */}
              <div className="aspect-[3/4] bg-zinc-900/30 border border-white/5 flex items-center justify-center overflow-hidden relative mb-3">
                <img
                  src={galleries[activeImage]}
                  alt={`${product.name} - view ${activeImage + 1}`}
                  className="w-full h-full object-cover transition-opacity duration-300"
                />

                {/* Badge */}
                {product.limited && (
                  <span className="absolute top-4 left-4 px-3 py-1 text-[8px] tracking-[0.2em] bg-gold/20 border border-gold/40 text-gold-light">
                    LIMITED EDITION
                  </span>
                )}

                {/* Wishlist button */}
                <button
                  onClick={() => toggleWishlist({ slug: product.slug, name: product.name, price: displayPrice, image: product.image || productImages[product.slug], category: product.category })}
                  className={`absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                    isWishlisted(product.slug)
                      ? 'bg-gold/20 text-gold-light'
                      : 'bg-black/50 text-zinc-400 hover:text-gold-light hover:bg-black/70'
                  }`}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill={isWishlisted(product.slug) ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                </button>
              </div>

              {/* Thumbnails */}
              <div className="flex gap-2 overflow-x-auto pb-2">
                {galleries.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`w-16 h-20 flex-shrink-0 border-2 transition-all duration-200 overflow-hidden ${
                      i === activeImage
                        ? 'border-gold/60 opacity-100'
                        : 'border-white/5 opacity-60 hover:opacity-90 hover:border-white/20'
                    }`}
                  >
                    <img src={img} alt={`${product.name} thumbnail ${i + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* ── RIGHT: Details ──────────────────────────── */}
            <div>
              <p className="text-[10px] tracking-[0.3em] text-zinc-500 uppercase mb-2">
                {isLingerie ? 'Lingerie Collection' : isToy ? 'Adult Toy Collection' : product.material.includes('TPE') ? 'TPE Series' : 'Silicone Series'}
              </p>
              <h1 className={`${cinzel.className} text-4xl md:text-5xl gold-text mb-2`}>{product.name}</h1>
              <p className={`${cinzel.className} text-3xl gold-text mb-6`}>
                ${displayPrice.toLocaleString()}
                {currentTier && currentTier.price !== product.price && (
                  <span className="text-sm text-zinc-500 ml-2 line-through">${product.price.toLocaleString()}</span>
                )}
              </p>

              <p className="text-sm text-zinc-400 leading-relaxed mb-8">{product.description}</p>

              {/* ── Price Tiers ────────────────────────────── */}
              {tiers.length > 0 && (
                <div className="mb-8">
                  <h3 className={`${cinzel.className} text-xs gold-text mb-3 uppercase tracking-[0.2em]`}>Choose Configuration</h3>
                  <div className="grid grid-cols-1 gap-2">
                    {tiers.map((tier, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveTier(i)}
                        className={`relative flex items-center justify-between p-3 border text-left transition-all duration-200 ${
                          activeTier === i
                            ? 'border-gold/50 bg-gold/5'
                            : 'border-white/5 bg-black/30 hover:border-white/20'
                        }`}
                      >
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-white">{tier.label}</span>
                            {tier.popular && (
                              <span className="text-[8px] tracking-[0.2em] px-2 py-0.5 bg-gold/20 border border-gold/40 text-gold-light">
                                POPULAR
                              </span>
                            )}
                          </div>
                          <p className="text-[10px] text-zinc-500 mt-0.5">{tier.description}</p>
                        </div>
                        <p className={`${cinzel.className} text-sm gold-text ml-4 whitespace-nowrap`}>
                          ${tier.price.toLocaleString()}
                        </p>
                        {activeTier === i && (
                          <span className="absolute -left-[1px] top-1/2 -translate-y-1/2 w-0.5 h-8 bg-gold" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* ── Spec Sheet ─────────────────────────────── */}
              {specs.length > 0 && (
                <div className="mb-8">
                  <h3 className={`${cinzel.className} text-xs gold-text mb-3 uppercase tracking-[0.2em]`}>Specifications</h3>
                  <div className="glass overflow-hidden">
                    <table className="w-full text-xs">
                      <tbody>
                        {materialSpecs.map((s, i) => (
                          <tr key={i} className="border-b border-white/5">
                            <td className="py-2.5 px-4 text-zinc-400 w-1/3">{s.label}</td>
                            <td className="py-2.5 px-4 text-white">{s.value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Measurements Table */}
                  {measurementSpecs.length > 0 && (
                    <div className="mt-4">
                      <h4 className={`${cinzel.className} text-[10px] text-zinc-500 mb-2 uppercase tracking-[0.2em]`}>Measurements</h4>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {measurementSpecs.map((s, i) => (
                          <div key={i} className="bg-zinc-900/60 border border-white/5 p-3 text-center">
                            <p className="text-[10px] text-zinc-500 uppercase tracking-[0.15em]">{s.label}</p>
                            <p className={`${cinzel.className} text-sm gold-text mt-1`}>{s.value}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Features & Options */}
                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {featureSpecs.length > 0 && (
                      <div>
                        <h4 className={`${cinzel.className} text-[10px] text-zinc-500 mb-2 uppercase tracking-[0.2em]`}>Features</h4>
                        <div className="space-y-1.5">
                          {featureSpecs.map((s, i) => (
                            <div key={i} className="flex items-start gap-2 text-xs text-zinc-400">
                              <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" className="text-gold-light mt-0.5 shrink-0"><circle cx="12" cy="12" r="4"/></svg>
                              <span><strong className="text-zinc-300">{s.label}:</strong> {s.value}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    {optionSpecs.length > 0 && (
                      <div>
                        <h4 className={`${cinzel.className} text-[10px] text-zinc-500 mb-2 uppercase tracking-[0.2em]`}>Customization Options</h4>
                        <div className="space-y-1.5">
                          {optionSpecs.map((s, i) => (
                            <div key={i} className="flex items-start gap-2 text-xs text-zinc-400">
                              <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" className="text-cyan mt-0.5 shrink-0"><rect x="3" y="3" width="18" height="18" rx="2" transform="rotate(45 12 12)"/></svg>
                              <span><strong className="text-zinc-300">{s.label}:</strong> {s.value}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* ── CTAs ──────────────────────────────────── */}
              <button
                onClick={handleAddToCart}
                className={`w-full py-3.5 text-xs tracking-[0.3em] uppercase transition-all duration-300 mb-3 ${
                  isInCart(product.slug)
                    ? 'bg-green-900/30 border border-green-700/50 text-green-400 cursor-default'
                    : 'border border-gold/40 text-gold-light hover:bg-gold/10'
                }`}
              >
                {isInCart(product.slug) ? '✓ Added to Cart' : 'Add to Cart'}
              </button>

              <div className="flex gap-3">
                <Link
                  href="/architect"
                  className={`${cinzel.className} flex-1 py-3 text-[10px] tracking-[0.25em] uppercase border border-white/10 text-zinc-400 hover:text-white transition-colors text-center`}
                >
                  Customize
                </Link>
                <Link
                  href="/contact"
                  className={`${cinzel.className} flex-1 py-3 text-[10px] tracking-[0.25em] uppercase border border-white/10 text-zinc-400 hover:text-white transition-colors text-center`}
                >
                  Inquire
                </Link>
              </div>

              {/* Trust badges */}
              <div className="mt-6 flex items-center justify-center gap-6 text-[9px] tracking-[0.2em] text-zinc-500 uppercase border-t border-white/5 pt-4">
                <span className="flex items-center gap-1.5">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-zinc-500"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
                  Express Shipping
                </span>
                <span className="flex items-center gap-1.5">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-zinc-500"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                  Secure Checkout
                </span>
                <span className="flex items-center gap-1.5">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-zinc-500"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
                  Discreet Packaging
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ── SEO-friendly About Section ──────────────────── */}
        <div className="border-t border-white/5 py-12 px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className={`${cinzel.className} text-2xl gold-text mb-8 text-center`}>About {product.name}</h2>
            <div className="glass p-8">
              <p className="text-sm text-zinc-400 leading-relaxed mb-4">
                Every {product.name} is individually crafted by master artisans using {product.material}. 
                Each piece undergoes rigorous quality inspection before shipment.
              </p>
              <p className="text-sm text-zinc-400 leading-relaxed mb-4">
                All REAL-DOLL products are shipped in discreet, unmarked packaging worldwide. 
                We offer a 14-day satisfaction guarantee and lifetime support.
              </p>
              <p className="text-sm text-zinc-400 leading-relaxed">
                For custom commissions or inquiries about {product.name}, please contact our concierge team.
              </p>
            </div>
          </div>
        </div>

        {/* ── Product Schema ─────────────────────────────── */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Product',
              name: product.name,
              description: product.description,
              brand: { '@type': 'Brand', name: 'REAL-DOLL' },
              offers: tiers.length > 0 ? tiers.map((t) => ({
                '@type': 'Offer',
                name: t.label,
                price: t.price,
                priceCurrency: 'USD',
                availability: 'https://schema.org/InStock',
              })) : {
                '@type': 'Offer',
                price: product.price,
                priceCurrency: 'USD',
                availability: 'https://schema.org/InStock',
              },
            }),
          }}
        />
      </main>
      <Footer />
    </>
  );
}
 
