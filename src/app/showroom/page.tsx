'use client';

import { useState } from 'react';
import { cinzel } from '@/lib/font';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { products, lingerieProducts, toyProducts } from '@/lib/data';
import { useT } from '@/lib/i18n/language-provider';

type FilterKey = 'all' | 'silicone-dolls' | 'tpe-dolls' | 'lingerie' | 'adult-toys';

export default function ShowroomPage() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000]);
  const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'price-desc'>('default');
  const { t } = useT();

  const allProducts = [...products, ...lingerieProducts, ...toyProducts];

  const filtered = allProducts.filter((p: any) => {
    if (activeFilter !== 'all' && p.category !== activeFilter) return false;
    const price = p.price || 0;
    if (price < priceRange[0] || price > priceRange[1]) return false;
    return true;
  });

  const sorted = [...filtered].sort((a: any, b: any) => {
    if (sortBy === 'price-asc') return (a.price || 0) - (b.price || 0);
    if (sortBy === 'price-desc') return (b.price || 0) - (a.price || 0);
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
                {filters.map((f) => (
                  <button
                    key={f.key}
                    onClick={() => setActiveFilter(f.key)}
                    className={`px-4 py-1.5 text-[10px] tracking-[0.2em] uppercase transition-all duration-300 ${
                      activeFilter === f.key
                        ? 'border border-gold/40 text-gold-light bg-gold/5'
                        : 'border border-white/10 text-zinc-500 hover:text-zinc-300'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              <div className="w-px h-6 bg-white/10 hidden md:block" />

              <div className="flex flex-wrap gap-2">
                {quickPrices.map((p) => (
                  <button
                    key={p.label}
                    onClick={() => setPriceRange(p.range)}
                    className={`px-3 py-1.5 text-[10px] tracking-[0.15em] transition-all duration-300 ${
                      priceRange[0] === p.range[0] && priceRange[1] === p.range[1]
                        ? 'border border-cyan/40 text-cyan bg-cyan/5'
                        : 'border border-white/5 text-zinc-600 hover:text-zinc-400'
                    }`}
                  >
                    {p.label}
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
              {sorted.map((p: any) => <ProductCard key={p.slug} {...p} />)}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
