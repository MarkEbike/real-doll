// Metadata configuration for GEO/SEO
export const siteConfig = {
  name: 'REAL-DOLL',
  tagline: 'Beyond Flesh. Designed by You',
  description: 'Discover the pinnacle of lifelike artistry with REAL-DOLL. Premium luxury silicone and TPE companion dolls, haute lingerie, and intimate essentials. Medical-grade materials, discreet worldwide shipping.',
  url: 'https://real-doll.net',
  ogImage: 'https://real-doll.net/og.jpg',
  links: {
    twitter: 'https://twitter.com/realdoll',
    instagram: 'https://instagram.com/realdoll',
  },
};

export const productCategories = [
  {
    slug: 'silicone-dolls',
    name: 'Silicone Dolls',
    description: 'Medical-grade platinum silicone companion dolls with articulated skeletons, offering the most lifelike texture and durability.',
  },
  {
    slug: 'tpe-dolls',
    name: 'TPE Dolls',
    description: 'Premium thermoplastic elastomer dolls known for their incredible softness and affordability without compromising quality.',
  },
  {
    slug: 'lingerie',
    name: 'Luxury Lingerie',
    description: 'Haute couture-inspired lingerie and seductive apparel crafted from French lace, silk, velvet, and premium mesh.',
  },
  {
    slug: 'adult-toys',
    name: 'Premium Intimate Toys',
    description: 'Body-safe silicone massagers, wands, and luxury intimate devices designed for ultimate pleasure and sophistication.',
  },
];

export const products = [
  {
    slug: 'aurora',
    name: 'AURORA',
    price: 3899,
    category: 'silicone-dolls',
    material: 'Medical Grade Silicone',
    height: '165cm / 5\'5"',
    description: 'AURORA embodies ethereal beauty with a celestial presence. Crafted from medical-grade silicone with an articulated skeleton for natural movement.',
    features: ['Medical Grade Silicone', 'Articulated Skeleton', 'Customizable Features', 'Lifelike Skin Texture'],
    rating: 4.8,
    reviewCount: 200,
    stockStatus: 'ready_to_ship',
    isNew: false,
  },
  {
    slug: 'celestia',
    name: 'CELESTIA',
    price: 5299,
    category: 'silicone-dolls',
    material: 'Platinum Silicone',
    height: '168cm / 5\'6"',
    description: 'CELESTIA is our limited edition masterpiece, featuring platinum silicone construction and exquisite hand-painted details.',
    features: ['Platinum Silicone', 'Limited Edition', 'Hand-Painted Details', 'Premium Articulation'],
    limited: true,
    rating: 5.0,
    reviewCount: 85,
    stockStatus: 'made_to_order',
    isNew: false,
  },
  {
    slug: 'seraphine',
    name: 'SERAPHINE',
    price: 4199,
    category: 'silicone-dolls',
    material: 'Medical Grade Silicone',
    height: '170cm / 5\'7"',
    description: 'SERAPHINE offers a statuesque presence with medical-grade silicone craftsmanship and an elegant, sophisticated aesthetic.',
    features: ['Medical Grade Silicone', 'Tall Silhouette', 'Enhanced Articulation', 'Custom Makeup Options'],
    rating: 4.7,
    reviewCount: 150,
    stockStatus: 'in_stock',
    isNew: false,
  },
  {
    slug: 'nova',
    name: 'NOVA',
    price: 2699,
    category: 'tpe-dolls',
    material: 'Premium TPE',
    height: '163cm / 5\'4"',
    description: 'NOVA delivers premium quality at an accessible price point. Made from high-grade TPE for an incredibly soft, lifelike feel.',
    features: ['Premium TPE Material', 'Soft Touch Finish', 'Lightweight Design', 'Great Value'],
    rating: 4.6,
    reviewCount: 300,
    stockStatus: 'ready_to_ship',
    originalPrice: 3299,
    isNew: false,
  },
  {
    slug: 'isabella',
    name: 'ISABELLA',
    price: 5799,
    category: 'silicone-dolls',
    material: 'Platinum Silicone Pro',
    height: '167cm / 5\'6"',
    description: 'ISABELLA represents our pinnacle of craftsmanship. Platinum Silicone Pro with enhanced durability and the most advanced articulation system.',
    features: ['Platinum Silicone Pro', 'Advanced Skeleton', 'Premium Finish', 'Limited Edition'],
    limited: true,
    rating: 4.9,
    reviewCount: 60,
    stockStatus: 'made_to_order',
    isNew: false,
  },
  {
    slug: 'luna',
    name: 'LUNA',
    price: 2899,
    category: 'tpe-dolls',
    material: 'Premium TPE',
    height: '165cm / 5\'5"',
    description: 'LUNA combines affordability with quality. Premium TPE construction with a soft, natural feel that exceeds expectations.',
    features: ['Premium TPE', 'Natural Feel', 'Customizable', 'Budget-Friendly Luxury'],
    rating: 4.5,
    reviewCount: 250,
    stockStatus: 'ready_to_ship',
    originalPrice: 3599,
    isNew: true,
  },
  {
    slug: 'anastasia',
    name: 'ANASTASIA',
    price: 4399,
    category: 'silicone-dolls',
    material: 'Medical Grade Silicone',
    height: '169cm / 5\'7"',
    description: 'ANASTASIA features a striking, regal beauty with medical-grade silicone craftsmanship and elegant proportions.',
    features: ['Medical Grade Silicone', 'Regal Silhouette', 'Premium Detailing', 'Custom Features'],
    rating: 4.8,
    reviewCount: 120,
    stockStatus: 'in_stock',
    isNew: false,
  },
  {
    slug: 'victoria',
    name: 'VICTORIA',
    price: 3099,
    category: 'tpe-dolls',
    material: 'Premium TPE Plus',
    height: '166cm / 5\'5"',
    description: 'VICTORIA offers enhanced TPE quality with our Premium TPE Plus formula for improved durability and an even softer touch.',
    features: ['Premium TPE Plus', 'Enhanced Durability', 'Ultra-Soft Feel', 'Great Value'],
    rating: 4.6,
    reviewCount: 180,
    stockStatus: 'ready_to_ship',
    originalPrice: 3799,
    isNew: false,
  },
];

export const lingerieProducts = [
  {
    slug: 'lace-dreams',
    name: 'LACE DREAMS',
    price: 89,
    category: 'lingerie',
    material: 'French Lace & Silk',
    sizing: 'One Size / S-XL',
    description: 'Exquisite French lace and silk babydoll that drapes elegantly. A timeless piece for intimate evenings.',
  },
  {
    slug: 'velvet-seduction',
    name: 'VELVET SEDUCTION',
    price: 129,
    category: 'lingerie',
    material: 'Velvet & Mesh',
    sizing: 'One Size / M-XXL',
    description: 'Luxurious velvet corset with mesh panels. Designed to accentuate curves with sumptuous texture.',
  },
  {
    slug: 'emerald-enchantment',
    name: 'EMERALD ENCHANTMENT',
    price: 149,
    category: 'lingerie',
    material: 'Satin & Crystal Details',
    sizing: 'One Size / S-L',
    description: 'Stunning emerald green satin chemise with crystal embellishments. A statement piece for special occasions.',
  },
];

export const toyProducts = [
  {
    slug: 'premium-massager',
    name: 'PREMIUM MASSAGER',
    price: 199,
    category: 'adult-toys',
    material: 'Medical Grade Silicone',
    size: '18cm / 7.1"',
    description: 'Sleek, powerful massager crafted from medical-grade silicone. Ergonomic design with multiple intensity settings.',
  },
  {
    slug: 'silk-rabbit',
    name: 'SILK RABBIT',
    price: 159,
    category: 'adult-toys',
    material: 'Body-Safe Silicone',
    size: '16cm / 6.3"',
    description: 'Dual-stimulation rabbit vibrator with body-safe silicone construction. Luxuriously smooth and whisper-quiet.',
  },
  {
    slug: 'tantric-wand',
    name: 'TANTRIC WAND',
    price: 249,
    category: 'adult-toys',
    material: 'Platinum Silicone',
    size: '22cm / 8.7"',
    description: 'Premium wand massager with platinum silicone head. Deep, penetrating vibrations for ultimate relaxation.',
  },
];

const productImages: Record<string, string> = {
  'aurora': 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=500&fit=crop',
  'celestia': 'https://images.unsplash.com/photo-1581044777550-4c0a28e1b7f3?w=400&h=500&fit=crop',
  'seraphine': 'https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=400&h=500&fit=crop',
  'nova': 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&h=500&fit=crop',
  'isabella': 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=400&h=500&fit=crop',
  'luna': 'https://images.unsplash.com/photo-1558603668-6573648391ae?w=400&h=500&fit=crop',
  'anastasia': 'https://images.unsplash.com/photo-1515896769750-31548aa180ed?w=400&h=500&fit=crop',
  'victoria': 'https://images.unsplash.com/photo-1543087903-1ac2ec7aa8c5?w=400&h=500&fit=crop',
  'lace-dreams': 'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=400&h=500&fit=crop',
  'velvet-seduction': 'https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=400&h=500&fit=crop',
  'emerald-enchantment': 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=400&h=500&fit=crop',
  'premium-massager': 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=400&h=500&fit=crop',
  'silk-rabbit': 'https://images.unsplash.com/photo-1596704017254-9b121068fb31?w=400&h=500&fit=crop',
  'tantric-wand': 'https://images.unsplash.com/photo-1562141961-3d05fb4160a5?w=400&h=500&fit=crop',
};

// ─── Enhanced product images (gallery) ──────────────────
export const productGalleries: Record<string, string[]> = {
  'aurora': [
    'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&h=800&fit=crop',
    'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=600&h=800&fit=crop',
    'https://images.unsplash.com/photo-1581044777550-4c0a28e1b7f3?w=600&h=800&fit=crop',
    'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&h=800&fit=crop',
  ],
  'celestia': [
    'https://images.unsplash.com/photo-1581044777550-4c0a28e1b7f3?w=600&h=800&fit=crop',
    'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&h=800&fit=crop',
    'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=600&h=800&fit=crop',
    'https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=600&h=800&fit=crop',
  ],
  'seraphine': [
    'https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=600&h=800&fit=crop',
    'https://images.unsplash.com/photo-1581044777550-4c0a28e1b7f3?w=600&h=800&fit=crop',
    'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&h=800&fit=crop',
    'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&h=800&fit=crop',
  ],
  'nova': [
    'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&h=800&fit=crop',
    'https://images.unsplash.com/photo-1558603668-6573648391ae?w=600&h=800&fit=crop',
    'https://images.unsplash.com/photo-1581044777550-4c0a28e1b7f3?w=600&h=800&fit=crop',
  ],
  'isabella': [
    'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=600&h=800&fit=crop',
    'https://images.unsplash.com/photo-1581044777550-4c0a28e1b7f3?w=600&h=800&fit=crop',
    'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&h=800&fit=crop',
  ],
  'luna': [
    'https://images.unsplash.com/photo-1558603668-6573648391ae?w=600&h=800&fit=crop',
    'https://images.unsplash.com/photo-1515896769750-31548aa180ed?w=600&h=800&fit=crop',
    'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=600&h=800&fit=crop',
  ],
  'anastasia': [
    'https://images.unsplash.com/photo-1515896769750-31548aa180ed?w=600&h=800&fit=crop',
    'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&h=800&fit=crop',
    'https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=600&h=800&fit=crop',
  ],
  'victoria': [
    'https://images.unsplash.com/photo-1543087903-1ac2ec7aa8c5?w=600&h=800&fit=crop',
    'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&h=800&fit=crop',
    'https://images.unsplash.com/photo-1515896769750-31548aa180ed?w=600&h=800&fit=crop',
  ],
  'lace-dreams': [
    'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=600&h=800&fit=crop',
    'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600&h=800&fit=crop',
    'https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=600&h=800&fit=crop',
  ],
  'velvet-seduction': [
    'https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=600&h=800&fit=crop',
    'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=600&h=800&fit=crop',
    'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600&h=800&fit=crop',
  ],
  'emerald-enchantment': [
    'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600&h=800&fit=crop',
    'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=600&h=800&fit=crop',
    'https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=600&h=800&fit=crop',
  ],
  'premium-massager': [
    'https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=600&h=800&fit=crop',
    'https://images.unsplash.com/photo-1596704017254-9b121068fb31?w=600&h=800&fit=crop',
  ],
  'silk-rabbit': [
    'https://images.unsplash.com/photo-1596704017254-9b121068fb31?w=600&h=800&fit=crop',
    'https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=600&h=800&fit=crop',
  ],
  'tantric-wand': [
    'https://images.unsplash.com/photo-1562141961-3d05fb4160a5?w=600&h=800&fit=crop',
    'https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=600&h=800&fit=crop',
  ],
};

// ─── Spec sheets for dolls ──────────────────────────────
export interface SpecItem {
  label: string;
  value: string;
  category: 'material' | 'measurements' | 'features' | 'options';
}

export const productSpecs: Record<string, SpecItem[]> = {
  'aurora': [
    { label: 'Material', value: 'Medical Grade Platinum Silicone', category: 'material' },
    { label: 'Height', value: '165cm (5\'5")', category: 'measurements' },
    { label: 'Net Weight', value: '32 kg (70 lbs)', category: 'measurements' },
    { label: 'Bust', value: '34C (86 cm)', category: 'measurements' },
    { label: 'Waist', value: '24" (61 cm)', category: 'measurements' },
    { label: 'Hips', value: '36" (91 cm)', category: 'measurements' },
    { label: 'Skeleton', value: 'Articulated Stainless Steel', category: 'features' },
    { label: 'Joints', value: '36-point articulation', category: 'features' },
    { label: 'Heat System', value: 'Optional Smart Heating', category: 'options' },
    { label: 'Eye Color', value: 'Customizable (12 options)', category: 'options' },
    { label: 'Makeup', value: 'Hand-painted, smudge-proof', category: 'features' },
    { label: 'Wig', value: 'Premium human hair wig', category: 'features' },
  ],
  'celestia': [
    { label: 'Material', value: 'Platinum Silicone (Ultra Premium)', category: 'material' },
    { label: 'Height', value: '168cm (5\'6")', category: 'measurements' },
    { label: 'Net Weight', value: '35 kg (77 lbs)', category: 'measurements' },
    { label: 'Bust', value: '36D (91 cm)', category: 'measurements' },
    { label: 'Waist', value: '25" (64 cm)', category: 'measurements' },
    { label: 'Hips', value: '37" (94 cm)', category: 'measurements' },
    { label: 'Skeleton', value: 'Advanced Articulated Titanium Alloy', category: 'features' },
    { label: 'Joints', value: '42-point articulation', category: 'features' },
    { label: 'Heat System', value: 'Integrated Smart Heating v3', category: 'features' },
    { label: 'Eye Color', value: 'Customizable (20 options)', category: 'options' },
    { label: 'Skin Details', value: 'Hand-painted veins & texture', category: 'features' },
    { label: 'Edition', value: 'Limited Edition (500 units)', category: 'material' },
  ],
  'seraphine': [
    { label: 'Material', value: 'Medical Grade Platinum Silicone', category: 'material' },
    { label: 'Height', value: '170cm (5\'7")', category: 'measurements' },
    { label: 'Net Weight', value: '34 kg (75 lbs)', category: 'measurements' },
    { label: 'Bust', value: '34D (88 cm)', category: 'measurements' },
    { label: 'Waist', value: '25" (63 cm)', category: 'measurements' },
    { label: 'Hips', value: '36" (92 cm)', category: 'measurements' },
    { label: 'Skeleton', value: 'Articulated Stainless Steel', category: 'features' },
    { label: 'Joints', value: '38-point articulation', category: 'features' },
    { label: 'Heat System', value: 'Optional Smart Heating', category: 'options' },
    { label: 'Makeup Options', value: 'Custom makeup available', category: 'options' },
    { label: 'Skin Tone', value: '6 standard tones + custom', category: 'options' },
  ],
  'nova': [
    { label: 'Material', value: 'Premium TPE (High-Grade)', category: 'material' },
    { label: 'Height', value: '163cm (5\'4")', category: 'measurements' },
    { label: 'Net Weight', value: '28 kg (62 lbs)', category: 'measurements' },
    { label: 'Bust', value: '34B (85 cm)', category: 'measurements' },
    { label: 'Waist', value: '24" (60 cm)', category: 'measurements' },
    { label: 'Hips', value: '35" (89 cm)', category: 'measurements' },
    { label: 'Skeleton', value: 'Articulated Steel Frame', category: 'features' },
    { label: 'Joints', value: '32-point articulation', category: 'features' },
    { label: 'Skin Feel', value: 'Ultra-soft, natural touch', category: 'features' },
    { label: 'Maintenance', value: 'Renewing powder included', category: 'features' },
  ],
  'isabella': [
    { label: 'Material', value: 'Platinum Silicone Pro + TPE Hybrid', category: 'material' },
    { label: 'Height', value: '167cm (5\'6")', category: 'measurements' },
    { label: 'Net Weight', value: '36 kg (79 lbs)', category: 'measurements' },
    { label: 'Bust', value: '36DD (93 cm)', category: 'measurements' },
    { label: 'Waist', value: '25" (64 cm)', category: 'measurements' },
    { label: 'Hips', value: '38" (97 cm)', category: 'measurements' },
    { label: 'Skeleton', value: 'Advanced Titanium Alloy', category: 'features' },
    { label: 'Joints', value: '44-point articulation', category: 'features' },
    { label: 'Heat System', value: 'Integrated Smart Heating v3', category: 'features' },
    { label: 'Edition', value: 'Limited Edition (300 units)', category: 'material' },
    { label: 'Voice Module', value: 'Optional (6 voices)', category: 'options' },
  ],
  'luna': [
    { label: 'Material', value: 'Premium TPE', category: 'material' },
    { label: 'Height', value: '165cm (5\'5")', category: 'measurements' },
    { label: 'Net Weight', value: '29 kg (64 lbs)', category: 'measurements' },
    { label: 'Bust', value: '34C (87 cm)', category: 'measurements' },
    { label: 'Waist', value: '24" (61 cm)', category: 'measurements' },
    { label: 'Hips', value: '36" (91 cm)', category: 'measurements' },
    { label: 'Skeleton', value: 'Articulated Steel Frame', category: 'features' },
    { label: 'Joints', value: '33-point articulation', category: 'features' },
    { label: 'Skin Feel', value: 'Silk-touch TPE coating', category: 'features' },
    { label: 'Customizable', value: 'Eye color & wig included', category: 'options' },
  ],
  'anastasia': [
    { label: 'Material', value: 'Medical Grade Platinum Silicone', category: 'material' },
    { label: 'Height', value: '169cm (5\'7")', category: 'measurements' },
    { label: 'Net Weight', value: '33 kg (73 lbs)', category: 'measurements' },
    { label: 'Bust', value: '34C (87 cm)', category: 'measurements' },
    { label: 'Waist', value: '24" (62 cm)', category: 'measurements' },
    { label: 'Hips', value: '36" (92 cm)', category: 'measurements' },
    { label: 'Skeleton', value: 'Articulated Stainless Steel', category: 'features' },
    { label: 'Joints', value: '38-point articulation', category: 'features' },
    { label: 'Heat System', value: 'Optional Smart Heating', category: 'options' },
    { label: 'Detailing', value: 'Premium sculpted features', category: 'features' },
  ],
  'victoria': [
    { label: 'Material', value: 'Premium TPE Plus (Enhanced Formula)', category: 'material' },
    { label: 'Height', value: '166cm (5\'5")', category: 'measurements' },
    { label: 'Net Weight', value: '30 kg (66 lbs)', category: 'measurements' },
    { label: 'Bust', value: '34D (88 cm)', category: 'measurements' },
    { label: 'Waist', value: '24" (62 cm)', category: 'measurements' },
    { label: 'Hips', value: '36" (92 cm)', category: 'measurements' },
    { label: 'Skeleton', value: 'Articulated Steel Frame', category: 'features' },
    { label: 'Joints', value: '35-point articulation', category: 'features' },
    { label: 'Durability', value: 'Enhanced TPE formula, 2x lifespan', category: 'features' },
    { label: 'Skin Feel', value: 'Ultra-soft with memory foam core', category: 'features' },
  ],
};

// ─── Price tiers / configurations ────────────────────────
export interface PriceTier {
  label: string;
  price: number;
  description: string;
  popular?: boolean;
}

export const productPriceTiers: Record<string, PriceTier[]> = {
  'aurora': [
    { label: 'Base Model', price: 3899, description: 'Standard silicone, articulated skeleton, basic features', popular: false },
    { label: 'Premium', price: 4599, description: '+ Smart Heating + Custom eye color + Premium wig', popular: true },
    { label: 'Ultimate', price: 5499, description: '+ Enhanced articulation + Voice module + Full custom makeup' },
  ],
  'celestia': [
    { label: 'Collector Edition', price: 5299, description: 'Platinum silicone, titanium skeleton, full package', popular: true },
    { label: 'Signature', price: 6299, description: '+ Voice module + Smart Heating v3 + Custom skin tone' },
  ],
  'seraphine': [
    { label: 'Base Model', price: 4199, description: 'Medical silicone, articulated skeleton', popular: false },
    { label: 'Premium', price: 4899, description: '+ Smart Heating + Custom makeup + Premium wig', popular: true },
    { label: 'Ultimate', price: 5799, description: '+ Full customization + Enhanced articulation' },
  ],
  'nova': [
    { label: 'Standard', price: 2699, description: 'Premium TPE, articulated frame', popular: true },
    { label: 'Deluxe', price: 3199, description: '+ Custom eye color + Premium wig + Heating option' },
  ],
  'isabella': [
    { label: 'Collector Edition', price: 5799, description: 'Hybrid silicone-TPE, titanium skeleton', popular: true },
    { label: 'Signature', price: 6999, description: '+ Smart Heating v3 + Voice module + Full customization' },
  ],
  'luna': [
    { label: 'Standard', price: 2899, description: 'Premium TPE, articulated frame, natural feel', popular: true },
    { label: 'Deluxe', price: 3399, description: '+ Custom features + Premium wig + Heating ready' },
  ],
  'anastasia': [
    { label: 'Base Model', price: 4399, description: 'Medical silicone, premium sculpt', popular: false },
    { label: 'Premium', price: 5099, description: '+ Smart Heating + Custom makeup + Hair options', popular: true },
  ],
  'victoria': [
    { label: 'Standard', price: 3099, description: 'TPE Plus, enhanced durability', popular: true },
    { label: 'Deluxe', price: 3699, description: '+ Smart Heating + Custom options + Premium finish' },
  ],
};

export { productImages };

export const allProducts = [...products, ...lingerieProducts, ...toyProducts];

export const faqs = [
  {
    question: 'What is the difference between TPE and Silicone dolls?',
    answer: 'TPE (Thermoplastic Elastomer) offers a softer, more pliable feel at a lower price point, while medical-grade silicone provides superior durability, hypoallergenic properties, and a more realistic skin texture. Silicone is easier to clean and lasts longer, making it our recommended choice for collectors.',
    category: 'dolls',
  },
  {
    question: 'How do I clean and maintain my companion doll?',
    answer: 'Clean your doll after each use with mild antibacterial soap and warm water. Use our dedicated cleaning kit for optimal care. Store your doll in a cool, dry place away from direct sunlight. Apply renewing powder periodically to maintain skin softness. Full care guides are included with every purchase.',
    category: 'dolls',
  },
  {
    question: 'What sizes are available for your lingerie?',
    answer: 'Our lingerie collection ranges from size S to XXL depending on the style. Each product page has a detailed size guide. Most pieces feature stretchy lace or adjustable elements for a customized fit. Contact our stylists for personal sizing recommendations.',
    category: 'lingerie',
  },
  {
    question: 'How discreet is your shipping?',
    answer: '100% discreet. All orders ship in plain, unmarked boxes with no branding or identifying information. The return address uses a generic company name. Your privacy is our utmost priority.',
    category: 'shipping',
  },
  {
    question: 'Do you ship internationally?',
    answer: 'Yes, we ship worldwide from our distribution centers in Guangzhou and Los Angeles. Delivery times vary by destination: 5-8 days to North America, 7-12 days to Europe, 3-7 days to Asia. Express shipping is available.',
    category: 'shipping',
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit cards (Visa, Mastercard, Amex), PayPal, and cryptocurrency (Bitcoin, Ethereum) for maximum privacy. All transactions are encrypted and processed securely.',
    category: 'shipping',
  },
  {
    question: 'Are your toys made from body-safe materials?',
    answer: 'Absolutely. All our adult toys are crafted from medical-grade or platinum-cured silicone, which is hypoallergenic, non-porous, and completely body-safe. We never use phthalates or harmful chemicals.',
    category: 'toys',
  },
  {
    question: 'Can I customize my doll?',
    answer: 'Yes! Our "Architect" configurator allows you to customize height (140-170cm), skin material (TPE/Silicone), head sculpt, eye color, and optional features. Each doll is made to order. Contact our team for full custom commissioning.',
    category: 'dolls',
  },
];
