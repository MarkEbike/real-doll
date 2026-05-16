import { Metadata } from 'next';
import { supabase } from '@/lib/supabase';
import { getStaticCatalogProducts, getStaticCategory, mapProductRecord } from '@/lib/catalog';
import CategoryClient from './CategoryClient';

export async function generateStaticParams() {
  return [
    { slug: 'silicone-dolls' },
    { slug: 'tpe-dolls' },
    { slug: 'lingerie' },
    { slug: 'adult-toys' },
  ];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const cat = getStaticCategory(slug);
  if (!cat) return {};
  return {
    title: `${cat.name} - REAL-DOLL`,
    description: cat.description,
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const staticCategory = getStaticCategory(slug);
  if (!staticCategory) return <div className="text-white p-20 text-center">Category not found</div>;
  let category = staticCategory;
  let items = getStaticCatalogProducts().filter((product) => product.category === slug);

  try {
    const [{ data: liveCategory }, { data: products, error: productsError }] = await Promise.all([
      supabase.from('rd_categories').select('*').eq('slug', slug).maybeSingle(),
      supabase.from('rd_products').select('*').eq('category', slug).order('price', { ascending: true }),
    ]);

    if (!productsError && products && products.length > 0) {
      category = liveCategory || staticCategory;
      items = products.map(mapProductRecord);
    }
  } catch (_) {
    // Fall back to static catalog while the live catalog is still being migrated.
  }

  return <CategoryClient cat={category} items={items} />;
}
