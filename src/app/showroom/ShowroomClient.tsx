'use client';

import { useState } from 'react';
import { cinzel } from '@/lib/font';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { useT } from '@/lib/i18n/language-provider';
import type { CatalogProduct } from '@/lib/catalog';

type FilterKey = 'all' | 'silicone-dolls' | 'tpe-dolls' | 'lingerie' | 'adult-toys';

export default function ShowroomClient({ products }: { products: CatalogProduct[] }) {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000]);
  const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'price-desc'>('default');
  const { t } = useT();

  const filtered = products.filter((product) => {
    if (activeFilter !== 'all' && product.category !== activeFilter) return false;
    return product.price >= priceRange[0] && product.price <= priceRange[1];
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    return 0;
  });

  const filters: { key: FilterKey; label: string }[] = [
    { key: 'all', label: t.showroom.all },
    { key: 'silicone-dolls', label: t.showroom.siliconeDolls },
    { key: 'tpe-dolls', label: t.showroom.tpeDolls },
    { key: 'lingerie', label: t.showroom.lingerie },
    { key: 'adult-toys', label: t.showroom.intimateToys },
  ];

  const quickPrices = [
    { label: t.showroom.allPrices, range: [0, 10000] as [number, number] },
    { label: t.showroom.under1k, range: [0, 1000] as [number, number] },
    { label: t.showroom.range1k3k, range: [1000, 3000] as [number, number] },
    { label: t.showroom.range3k5k, range: [3000, 5000] as [number, number] },
    { label: t.showroom.over5k, range: [5000, 100000] as [number, number] },
  ];

  return (
    <>
      <Header />
      <main className="pt-24 min-h-screen">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="text-center mb-8">
            <p className="text-[10px] tracking-[0.4em] text-zinc-500 uppercase mb-4">{t.showroom.badge}</p>
            <h1 className={`${cinzel.className} text-4xl md:text-5xl gold-text mb-4`}>{t.showroom.title}</h1>
            <p className="text-sm text-zinc-500 max-w-xl mx-auto">
              {t.showroom.desc.replace('{count}', String(filtered.length))}
            </p>
          </div>

          <div className="glass p-5 mb-10">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex flex-wrap gap-2">
                {filters.map((filter) => (
                  <button
                    key={filter.key}
                    onClick={() => setActiveFilter(filter.key)}
                    className={`px-4 py-1.5 text-[10px] tracking-[0.2em] uppercase transition-all duration-300 ${
                      activeFilter === filter.key
                        ? 'border border-gold/40 text-gold-light bg-gold/5'
                        : 'border border-white/10 text-zinc-500 hover:text-zinc-300'
                    }`}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>

              <div className="w-px h-6 bg-white/10 hidden md:block" />

              <div className="flex flex-wrap gap-2">
                {quickPrices.map((price) => (
                  <button
                    key={price.label}
                    onClick={() => setPriceRange(price.range)}
                    className={`px-3 py-1.5 text-[10px] tracking-[0.15em] transition-all duration-300 ${
                      priceRange[0] === price.range[0] && priceRange[1] === price.range[1]
                        ? 'border border-cyan/40 text-cyan bg-cyan/5'
                        : 'border border-white/5 text-zinc-600 hover:text-zinc-400'
                    }`}
                  >
                    {price.label}
                  </button>
                ))}
              </div>

              <div className="w-px h-6 bg-white/10 hidden md:block" />

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="bg-black border border-white/10 text-[10px] tracking-[0.15em] text-zinc-400 px-3 py-1.5 uppercase focus:border-gold/40 outline-none"
              >
                <option value="default">{t.common.sortDefault}</option>
                <option value="price-asc">{t.common.sortPriceAsc}</option>
                <option value="price-desc">{t.common.sortPriceDesc}</option>
              </select>
            </div>
          </div>

          {sorted.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-sm text-zinc-500">{t.showroom.noResults}</p>
              <button onClick={() => { setActiveFilter('all'); setPriceRange([0, 10000]); }} className="text-xs text-gold-light mt-2 hover:underline">
                {t.common.clearFilters}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {sorted.map((product) => <ProductCard key={product.slug} {...product} />)}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
