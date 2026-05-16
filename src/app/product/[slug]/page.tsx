import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { allProducts } from '@/lib/data'
import { mapProductRecord, mapStaticProductRecord } from '@/lib/catalog'
import ProductDetailClient from './ProductDetailClient'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return allProducts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const product = allProducts.find((p) => p.slug === slug)
  if (!product) return {}
  return {
    title: `${product.name} - ${product.material} | REAL-DOLL`,
    description: product.description,
    openGraph: {
      title: `${product.name} - REAL-DOLL`,
      description: product.description,
      images: [{ url: `https://real-doll.net/products/${product.slug}.jpg` }],
    },
  }
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params
  let liveProduct = null

  // Try Supabase first
  try {
    const { data: product, error } = await supabase
      .from('rd_products')
      .select('*')
      .eq('slug', slug)
      .single()

    if (!error && product) {
      // Fetch related data
      const [{ data: specs }, { data: tiers }] = await Promise.all([
        supabase.from('rd_product_specs').select('*').eq('product_slug', slug).order('sort_order'),
        supabase.from('rd_price_tiers').select('*').eq('product_slug', slug),
      ])

      liveProduct = mapProductRecord({
        ...product,
        specs: specs || [],
        price_tiers: tiers || [],
      })
    }
  } catch (_) {
    // Fall through to static data
  }

  if (liveProduct) {
    return <ProductDetailClient product={liveProduct} />
  }

  // Fallback to static data
  const product = allProducts.find((p) => p.slug === slug)
  if (!product) notFound()

  return <ProductDetailClient product={mapStaticProductRecord(product)} />
}
