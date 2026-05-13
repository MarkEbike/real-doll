import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { allProducts } from '@/lib/data';
import ProductDetailClient from './ProductDetailClient';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return allProducts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = allProducts.find((p) => p.slug === slug);
  if (!product) return {};

  return {
    title: `${product.name} - ${product.material} | REAL-DOLL`,
    description: product.description,
    openGraph: {
      title: `${product.name} - REAL-DOLL`,
      description: product.description,
      images: [{ url: `https://real-doll.net/products/${product.slug}.jpg` }],
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = allProducts.find((p) => p.slug === slug);
  if (!product) notFound();

  return <ProductDetailClient product={product} />;
}
