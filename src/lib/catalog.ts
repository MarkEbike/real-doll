import {
  allProducts,
  productCategories,
  productGalleries,
  productImages,
  productPriceTiers,
  productSpecs,
} from '@/lib/data';
import type { PriceTier, SpecItem } from '@/lib/data';

export type CatalogCategory =
  | 'silicone-dolls'
  | 'tpe-dolls'
  | 'lingerie'
  | 'adult-toys';

export type CatalogProduct = {
  slug: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: CatalogCategory;
  material: string;
  height?: string;
  sizing?: string;
  description: string;
  features: string[];
  rating: number;
  reviewCount: number;
  stockStatus: 'in_stock' | 'ready_to_ship' | 'made_to_order';
  isNew: boolean;
  limited: boolean;
  image: string;
  gallery: string[];
  specs: SpecItem[];
  priceTiers: PriceTier[];
};

type ProductRecord = {
  slug: string;
  name: string;
  price: number;
  original_price?: number | null;
  originalPrice?: number;
  category: CatalogCategory;
  material?: string | null;
  height?: string | null;
  sizing?: string | null;
  description: string;
  features?: string[] | null;
  rating?: number | string | null;
  review_count?: number | null;
  reviewCount?: number;
  stock_status?: string | null;
  stockStatus?: string;
  is_new?: boolean | null;
  isNew?: boolean;
  limited?: boolean | null;
  galleries?: Array<{ image_url?: string | null }> | null;
  price_tiers?: unknown[] | null;
  specs?: unknown[] | null;
};

export function mapProductRecord(record: ProductRecord): CatalogProduct {
  const staticProduct = allProducts.find((product) => product.slug === record.slug) as
    | Partial<CatalogProduct>
    | undefined;

  const galleryFromApi = (record.galleries || [])
    .map((item) => item.image_url || '')
    .filter(Boolean);
  const galleryFromStatic = productGalleries[record.slug] || [];
  const imageFromGallery = galleryFromApi[0] || galleryFromStatic[0] || '';
  const image = productImages[record.slug] || imageFromGallery;

  return {
    slug: record.slug,
    name: record.name,
    price: record.price,
    originalPrice: record.original_price ?? record.originalPrice ?? staticProduct?.originalPrice,
    category: record.category,
    material: record.material || staticProduct?.material || '',
    height: record.height || staticProduct?.height || '',
    sizing: record.sizing || staticProduct?.sizing || '',
    description: record.description,
    features: record.features || staticProduct?.features || [],
    rating: Number(record.rating ?? staticProduct?.rating ?? 0),
    reviewCount: record.review_count ?? record.reviewCount ?? staticProduct?.reviewCount ?? 0,
    stockStatus:
      (record.stock_status as CatalogProduct['stockStatus']) ||
      (record.stockStatus as CatalogProduct['stockStatus']) ||
      (staticProduct?.stockStatus as CatalogProduct['stockStatus']) ||
      'in_stock',
    isNew: record.is_new ?? record.isNew ?? staticProduct?.isNew ?? false,
    limited: record.limited ?? staticProduct?.limited ?? false,
    image,
    gallery: galleryFromApi.length > 0 ? galleryFromApi : galleryFromStatic.length > 0 ? galleryFromStatic : image ? [image] : [],
    specs: (record.specs as SpecItem[] | undefined) || productSpecs[record.slug] || [],
    priceTiers: (record.price_tiers as PriceTier[] | undefined) || productPriceTiers[record.slug] || [],
  };
}

export function getStaticCatalogProducts() {
  return allProducts.map((product) => mapProductRecord(product as ProductRecord));
}

export function getStaticCategory(slug: string) {
  return productCategories.find((category) => category.slug === slug);
}

export function mapStaticProductRecord(record: {
  slug: string;
  name: string;
  price: number;
  category: string;
  material?: string;
  height?: string;
  sizing?: string;
  description: string;
  features?: string[];
  rating?: number;
  reviewCount?: number;
  stockStatus?: string;
  isNew?: boolean;
  limited?: boolean;
  originalPrice?: number;
}) {
  return mapProductRecord(record as ProductRecord);
}
