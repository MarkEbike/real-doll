'use client';

import { cinzel } from '@/lib/font';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import type { CatalogProduct } from '@/lib/catalog';

type Category = {
  slug: string;
  name: string;
  description?: string | null;
};

export default function CategoryClient({ cat, items }: { cat: Category; items: CatalogProduct[] }) {
  return (
    <>
      <Header />
      <main className="pt-24 min-h-screen">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="text-center mb-16">
            <h1 className={`${cinzel.className} text-4xl md:text-5xl gold-text mb-4`}>{cat.name}</h1>
            <p className="text-sm text-zinc-500 max-w-xl mx-auto">{cat.description}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {items.map((product) => <ProductCard key={product.slug} {...product} />)}
          </div>
        </div>

        {/* Category FAQ Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'CollectionPage',
              name: cat.name,
              description: cat.description,
              url: `https://real-doll.net/category/${cat.slug}`,
            }),
          }}
        />
      </main>
      <Footer />
    </>
  );
}
