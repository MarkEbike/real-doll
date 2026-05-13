import { Metadata } from 'next';
import { productCategories, products, lingerieProducts, toyProducts } from '@/lib/data';
import CategoryClient from './CategoryClient';

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  return productCategories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const cat = productCategories.find((c) => c.slug === params.slug);
  if (!cat) return {};
  return {
    title: `${cat.name} - REAL-DOLL`,
    description: cat.description,
  };
}

export default function CategoryPage({ params }: Props) {
  const cat = productCategories.find((c) => c.slug === params.slug);
  if (!cat) return <div className="text-white p-20 text-center">Category not found</div>;

  let items: any[] = [];
  if (params.slug === 'silicone-dolls') items = products.filter(p => p.category === 'silicone-dolls');
  else if (params.slug === 'tpe-dolls') items = products.filter(p => p.category === 'tpe-dolls');
  else if (params.slug === 'lingerie') items = lingerieProducts;
  else if (params.slug === 'adult-toys') items = toyProducts;

  return <CategoryClient cat={cat} items={items} />;
}
