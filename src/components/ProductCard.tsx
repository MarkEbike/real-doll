'use client';

import { allProducts, productImages } from '@/lib/data';
import Link from 'next/link';
import { cinzel } from '@/lib/font';
import { useCart, useWishlist } from '@/lib/cart-context';
import { useT } from '@/lib/i18n/language-provider';
import type { CatalogProduct } from '@/lib/catalog';


interface ProductCardProps {
  name: string;
  slug: string;
  price: number;
  category: string;
  material: string;
  height?: string;
  sizing?: string;
  image?: string;
  gallery?: string[];
  limited?: boolean;
  hot?: boolean;
  bestseller?: boolean;
  premium?: boolean;
  isNew?: boolean;
  rating?: number;
  reviewCount?: number;
  stockStatus?: 'in_stock' | 'ready_to_ship' | 'made_to_order';
  originalPrice?: number;
}

const stockLabel: Record<string, string> = {
  ready_to_ship: 'Ready to Ship',
  in_stock: 'In Stock',
  made_to_order: 'Made to Order',
};

function renderStars(rating: number) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  const empty = 5 - full - (half ? 1 : 0);
  return (
    <span className="rating-stars">
      {'★'.repeat(full)}
      {half ? '½' : ''}
      {'☆'.repeat(empty)}
    </span>
  );
}

export default function ProductCard({
  name, slug, price, category, material, height, sizing, limited, hot, bestseller, premium, isNew,
  rating, reviewCount, stockStatus, originalPrice, image, gallery,
}: ProductCardProps) {
  const { addItem, isInCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { t } = useT();
  const product = allProducts.find((p) => p.slug === slug) as Partial<CatalogProduct> | undefined;

  // Use data from the product object if not provided directly
  const resolvedRating = rating ?? product?.rating ?? 0;
  const resolvedReviewCount = reviewCount ?? product?.reviewCount ?? 0;
  const resolvedStockStatus = stockStatus ?? product?.stockStatus;
  const resolvedOriginalPrice = originalPrice ?? product?.originalPrice;
  const resolvedImage = image || gallery?.[0] || productImages[slug] || '';

  const hasSale = !!resolvedOriginalPrice;
  const badge = hasSale ? 'SALE' : limited ? 'LIMITED' : hot ? 'HOT' : bestseller ? 'BESTSELLER' : premium ? 'PREMIUM' : isNew ? 'NEW' : null;
  const catLabel = category === 'silicone-dolls' ? 'Silicone Series'
    : category === 'tpe-dolls' ? 'TPE Series'
    : category === 'lingerie' ? 'Lingerie Collection'
    : 'Adult Toy Collection';

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({ slug, name, price, image: resolvedImage, category, material, height, sizing });
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist({ slug, name, price, image: resolvedImage, category });
  };

  return (
    <div className="group relative">
      <Link href={`/product/${slug}`} className="block">
        <div className="product-card bg-zinc-900/40 border border-white/5 overflow-hidden">
          {/* Image area */}
          <div className="aspect-[3/4] bg-zinc-800/30 relative overflow-hidden flex items-center justify-center">
            <img
              src={resolvedImage}
              alt={name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              loading="lazy"
            />

            {/* Badge - Sale gets priority with special styling */}
            {badge && (
              <span className={`absolute top-3 left-3 px-2.5 py-1 text-[8px] tracking-[0.2em] uppercase ${
                hasSale
                  ? 'sale-badge'
                  : 'bg-gold/20 border border-gold/40 text-gold-light'
              }`}>
                {badge}
              </span>
            )}

            {/* Wishlist button */}
            <button
              onClick={handleToggleWishlist}
              className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                isWishlisted(slug)
                  ? 'bg-gold/20 text-gold-light'
                  : 'bg-black/40 text-zinc-400 hover:text-gold-light hover:bg-black/60'
              }`}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill={isWishlisted(slug) ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            </button>
          </div>

          {/* Info */}
          <div className="p-4">
            <h3 className={`${cinzel.className} text-base tracking-[0.15em] text-white mb-0.5`}>
              {name}
            </h3>
            <p className="text-[10px] tracking-[0.2em] text-zinc-500 uppercase mb-2">{catLabel}</p>

            {/* Rating Stars */}
            {resolvedRating > 0 && (
              <div className="flex items-center gap-2 mb-2">
                {renderStars(resolvedRating)}
                <span className="text-[10px] text-zinc-400">
                  {resolvedRating.toFixed(1)}
                </span>
                {resolvedReviewCount > 0 && (
                  <span className="text-[10px] text-zinc-500">
                    ({resolvedReviewCount.toLocaleString()} {t.product.rating})
                  </span>
                )}
              </div>
            )}

            <div className="flex items-center gap-2 text-[10px] text-zinc-500 mb-3 flex-wrap">
              {height && <span>{height}</span>}
              {sizing && <span>{sizing}</span>}
              {height && <span>·</span>}
              <span>{material}</span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-2 mb-2">
              {hasSale && resolvedOriginalPrice && (
                <span className="text-[11px] text-zinc-500 line-through">
                  ${resolvedOriginalPrice.toLocaleString()}
                </span>
              )}
              <p className={`${cinzel.className} text-lg ${hasSale ? 'text-red-400' : 'gold-text'} mb-0`}>
                ${price.toLocaleString()}
              </p>
            </div>

            {/* Stock Status */}
            {resolvedStockStatus && (
              <div className={`stock-badge stock-badge--${resolvedStockStatus} text-zinc-400 mb-3`}>
                {stockLabel[resolvedStockStatus] || resolvedStockStatus}
              </div>
            )}

            {/* Add to Cart button */}
            <button
              onClick={handleAddToCart}
              className={`w-full py-2 text-[10px] tracking-[0.25em] uppercase transition-all duration-300 ${
                isInCart(slug)
                  ? 'bg-green-900/30 border border-green-700/50 text-green-400'
                  : 'border border-white/10 text-zinc-400 hover:border-gold/40 hover:text-gold-light hover:bg-gold/5'
              }`}
            >
              {isInCart(slug) ? `${t.product.inCart}` : t.product.addToCart}
            </button>
          </div>
        </div>
      </Link>
    </div>
  );
}
