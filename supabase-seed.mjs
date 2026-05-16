#!/usr/bin/env node
// Seed REAL-DOLL data into Supabase
// Usage: SUPABASE_SERVICE_KEY=sb_secret_... node supabase-seed.mjs
import { createClient } from '@supabase/supabase-js'

const serviceKey = process.env.SUPABASE_SERVICE_KEY
if (!serviceKey) {
  console.error('❌ SUPABASE_SERVICE_KEY environment variable is required')
  process.exit(1)
}

const supabase = createClient(
  'https://eberhuaumjgmcdnvevaq.supabase.co',
  serviceKey
)

// ─── Categories ──────────────────────────────────────
const categories = [
  { slug: 'silicone-dolls', name: 'Silicone Dolls', description: 'Medical-grade platinum silicone companion dolls with articulated skeletons, offering the most lifelike texture and durability.' },
  { slug: 'tpe-dolls', name: 'TPE Dolls', description: 'Premium thermoplastic elastomer dolls known for their incredible softness and affordability.' },
  { slug: 'lingerie', name: 'Luxury Lingerie', description: 'Haute couture-inspired lingerie crafted from French lace, silk, velvet, and premium mesh.' },
  { slug: 'adult-toys', name: 'Premium Intimate Toys', description: 'Body-safe silicone massagers, wands, and luxury intimate devices.' },
]

// ─── Products ────────────────────────────────────────
const products = [
  { slug: 'aurora', name: 'AURORA', price: 3899, category: 'silicone-dolls', material: 'Medical Grade Silicone', height: "165cm / 5'5\"", description: 'AURORA embodies ethereal beauty with a celestial presence. Crafted from medical-grade silicone with an articulated skeleton for natural movement.', features: ['Medical Grade Silicone', 'Articulated Skeleton', 'Customizable Features', 'Lifelike Skin Texture'], rating: 4.8, review_count: 200, stock_status: 'ready_to_ship', is_new: false, limited: false },
  { slug: 'celestia', name: 'CELESTIA', price: 5299, category: 'silicone-dolls', material: 'Platinum Silicone', height: "168cm / 5'6\"", description: 'CELESTIA is our limited edition masterpiece, featuring platinum silicone construction and exquisite hand-painted details.', features: ['Platinum Silicone', 'Limited Edition', 'Hand-Painted Details', 'Premium Articulation'], rating: 5.0, review_count: 85, stock_status: 'made_to_order', is_new: false, limited: true },
  { slug: 'seraphine', name: 'SERAPHINE', price: 4199, category: 'silicone-dolls', material: 'Medical Grade Silicone', height: "170cm / 5'7\"", description: 'SERAPHINE offers a statuesque presence with medical-grade silicone craftsmanship and an elegant, sophisticated aesthetic.', features: ['Medical Grade Silicone', 'Tall Silhouette', 'Enhanced Articulation', 'Custom Makeup Options'], rating: 4.7, review_count: 150, stock_status: 'in_stock', is_new: false, limited: false },
  { slug: 'nova', name: 'NOVA', price: 2699, original_price: 3299, category: 'tpe-dolls', material: 'Premium TPE', height: "163cm / 5'4\"", description: 'NOVA delivers premium quality at an accessible price point. Made from high-grade TPE for an incredibly soft, lifelike feel.', features: ['Premium TPE Material', 'Soft Touch Finish', 'Lightweight Design', 'Great Value'], rating: 4.6, review_count: 300, stock_status: 'ready_to_ship', is_new: false, limited: false },
  { slug: 'isabella', name: 'ISABELLA', price: 5799, category: 'silicone-dolls', material: 'Platinum Silicone Pro', height: "167cm / 5'6\"", description: 'ISABELLA represents our pinnacle of craftsmanship. Platinum Silicone Pro with enhanced durability and the most advanced articulation system.', features: ['Platinum Silicone Pro', 'Advanced Skeleton', 'Premium Finish', 'Limited Edition'], rating: 4.9, review_count: 60, stock_status: 'made_to_order', is_new: false, limited: true },
  { slug: 'luna', name: 'LUNA', price: 2899, original_price: 3599, category: 'tpe-dolls', material: 'Premium TPE', height: "165cm / 5'5\"", description: 'LUNA combines affordability with quality. Premium TPE construction with a soft, natural feel that exceeds expectations.', features: ['Premium TPE', 'Natural Feel', 'Customizable', 'Budget-Friendly Luxury'], rating: 4.5, review_count: 250, stock_status: 'ready_to_ship', is_new: true, limited: false },
  { slug: 'anastasia', name: 'ANASTASIA', price: 4399, category: 'silicone-dolls', material: 'Medical Grade Silicone', height: "169cm / 5'7\"", description: 'ANASTASIA features a striking, regal beauty with medical-grade silicone craftsmanship and elegant proportions.', features: ['Medical Grade Silicone', 'Regal Silhouette', 'Premium Detailing', 'Custom Features'], rating: 4.8, review_count: 120, stock_status: 'in_stock', is_new: false, limited: false },
  { slug: 'victoria', name: 'VICTORIA', price: 3099, original_price: 3799, category: 'tpe-dolls', material: 'Premium TPE Plus', height: "166cm / 5'5\"", description: 'VICTORIA offers enhanced TPE quality with our Premium TPE Plus formula for improved durability and an even softer touch.', features: ['Premium TPE Plus', 'Enhanced Durability', 'Ultra-Soft Feel', 'Great Value'], rating: 4.6, review_count: 180, stock_status: 'ready_to_ship', is_new: false, limited: false },
  { slug: 'lace-dreams', name: 'LACE DREAMS', price: 89, category: 'lingerie', material: 'French Lace & Silk', sizing: 'One Size / S-XL', height: '', description: 'Exquisite French lace and silk babydoll that drapes elegantly. A timeless piece for intimate evenings.' },
  { slug: 'velvet-seduction', name: 'VELVET SEDUCTION', price: 129, category: 'lingerie', material: 'Velvet & Mesh', sizing: 'One Size / M-XXL', height: '', description: 'Luxurious velvet corset with mesh panels. Designed to accentuate curves with sumptuous texture.' },
  { slug: 'emerald-enchantment', name: 'EMERALD ENCHANTMENT', price: 149, category: 'lingerie', material: 'Satin & Crystal Details', sizing: 'One Size / S-L', height: '', description: 'Stunning emerald green satin chemise with crystal embellishments. A statement piece for special occasions.' },
  { slug: 'premium-massager', name: 'PREMIUM MASSAGER', price: 199, category: 'adult-toys', material: 'Medical Grade Silicone', sizing: '', height: '18cm / 7.1"', description: 'Sleek, powerful massager crafted from medical-grade silicone. Ergonomic design with multiple intensity settings.' },
  { slug: 'silk-rabbit', name: 'SILK RABBIT', price: 159, category: 'adult-toys', material: 'Body-Safe Silicone', sizing: '', height: '16cm / 6.3"', description: 'Dual-stimulation rabbit vibrator with body-safe silicone construction. Luxuriously smooth and whisper-quiet.' },
  { slug: 'tantric-wand', name: 'TANTRIC WAND', price: 249, category: 'adult-toys', material: 'Platinum Silicone', sizing: '', height: '22cm / 8.7"', description: 'Premium wand massager with platinum silicone head. Deep, penetrating vibrations for ultimate relaxation.' },
]

// ─── Specs ───────────────────────────────────────────
const specs = [
  { product_slug: 'aurora', data: [{ label: 'Material', value: 'Medical Grade Platinum Silicone', category: 'material' }, { label: 'Height', value: "165cm (5'5\")", category: 'measurements' }, { label: 'Net Weight', value: '32 kg (70 lbs)', category: 'measurements' }, { label: 'Bust', value: '34C (86 cm)', category: 'measurements' }, { label: 'Waist', value: '24" (61 cm)', category: 'measurements' }, { label: 'Hips', value: '36" (91 cm)', category: 'measurements' }, { label: 'Skeleton', value: 'Articulated Stainless Steel', category: 'features' }, { label: 'Joints', value: '36-point articulation', category: 'features' }] },
  { product_slug: 'celestia', data: [{ label: 'Material', value: 'Platinum Silicone (Ultra Premium)', category: 'material' }, { label: 'Height', value: "168cm (5'6\")", category: 'measurements' }, { label: 'Net Weight', value: '35 kg (77 lbs)', category: 'measurements' }, { label: 'Skeleton', value: 'Advanced Articulated Titanium Alloy', category: 'features' }, { label: 'Joints', value: '42-point articulation', category: 'features' }, { label: 'Edition', value: 'Limited Edition (500 units)', category: 'material' }] },
  { product_slug: 'seraphine', data: [{ label: 'Material', value: 'Medical Grade Platinum Silicone', category: 'material' }, { label: 'Height', value: "170cm (5'7\")", category: 'measurements' }, { label: 'Net Weight', value: '34 kg (75 lbs)', category: 'measurements' }, { label: 'Skeleton', value: 'Articulated Stainless Steel', category: 'features' }, { label: 'Joints', value: '38-point articulation', category: 'features' }] },
  { product_slug: 'nova', data: [{ label: 'Material', value: 'Premium TPE (High-Grade)', category: 'material' }, { label: 'Height', value: "163cm (5'4\")", category: 'measurements' }, { label: 'Net Weight', value: '28 kg (62 lbs)', category: 'measurements' }, { label: 'Skeleton', value: 'Articulated Steel Frame', category: 'features' }, { label: 'Joints', value: '32-point articulation', category: 'features' }] },
  { product_slug: 'isabella', data: [{ label: 'Material', value: 'Platinum Silicone Pro + TPE Hybrid', category: 'material' }, { label: 'Height', value: "167cm (5'6\")", category: 'measurements' }, { label: 'Skeleton', value: 'Advanced Titanium Alloy', category: 'features' }, { label: 'Joints', value: '44-point articulation', category: 'features' }, { label: 'Edition', value: 'Limited Edition (300 units)', category: 'material' }] },
  { product_slug: 'luna', data: [{ label: 'Material', value: 'Premium TPE', category: 'material' }, { label: 'Height', value: "165cm (5'5\")", category: 'measurements' }, { label: 'Net Weight', value: '29 kg (64 lbs)', category: 'measurements' }, { label: 'Skeleton', value: 'Articulated Steel Frame', category: 'features' }, { label: 'Joints', value: '33-point articulation', category: 'features' }] },
  { product_slug: 'anastasia', data: [{ label: 'Material', value: 'Medical Grade Platinum Silicone', category: 'material' }, { label: 'Height', value: "169cm (5'7\")", category: 'measurements' }, { label: 'Skeleton', value: 'Articulated Stainless Steel', category: 'features' }, { label: 'Joints', value: '38-point articulation', category: 'features' }] },
  { product_slug: 'victoria', data: [{ label: 'Material', value: 'Premium TPE Plus (Enhanced Formula)', category: 'material' }, { label: 'Height', value: "166cm (5'5\")", category: 'measurements' }, { label: 'Skeleton', value: 'Articulated Steel Frame', category: 'features' }, { label: 'Joints', value: '35-point articulation', category: 'features' }] },
]

// ─── Price Tiers ─────────────────────────────────────
const priceTiers = [
  { product_slug: 'aurora', tiers: [{ label: 'Base Model', price: 3899, description: 'Standard silicone, articulated skeleton, basic features' }, { label: 'Premium', price: 4599, description: '+ Smart Heating + Custom eye color + Premium wig', popular: true }, { label: 'Ultimate', price: 5499, description: '+ Enhanced articulation + Voice module + Full custom makeup' }] },
  { product_slug: 'celestia', tiers: [{ label: 'Collector Edition', price: 5299, description: 'Platinum silicone, titanium skeleton, full package', popular: true }, { label: 'Signature', price: 6299, description: '+ Voice module + Smart Heating v3 + Custom skin tone' }] },
  { product_slug: 'seraphine', tiers: [{ label: 'Base Model', price: 4199, description: 'Medical silicone, articulated skeleton' }, { label: 'Premium', price: 4899, description: '+ Smart Heating + Custom makeup + Premium wig', popular: true }, { label: 'Ultimate', price: 5799, description: '+ Full customization + Enhanced articulation' }] },
  { product_slug: 'nova', tiers: [{ label: 'Standard', price: 2699, description: 'Premium TPE, articulated frame', popular: true }, { label: 'Deluxe', price: 3199, description: '+ Custom eye color + Premium wig + Heating option' }] },
  { product_slug: 'isabella', tiers: [{ label: 'Collector Edition', price: 5799, description: 'Hybrid silicone-TPE, titanium skeleton', popular: true }, { label: 'Signature', price: 6999, description: '+ Smart Heating v3 + Voice module + Full customization' }] },
  { product_slug: 'luna', tiers: [{ label: 'Standard', price: 2899, description: 'Premium TPE, articulated frame, natural feel', popular: true }, { label: 'Deluxe', price: 3399, description: '+ Custom features + Premium wig + Heating ready' }] },
  { product_slug: 'anastasia', tiers: [{ label: 'Base Model', price: 4399, description: 'Medical silicone, premium sculpt' }, { label: 'Premium', price: 5099, description: '+ Smart Heating + Custom makeup + Hair options', popular: true }] },
  { product_slug: 'victoria', tiers: [{ label: 'Standard', price: 3099, description: 'TPE Plus, enhanced durability', popular: true }, { label: 'Deluxe', price: 3699, description: '+ Smart Heating + Custom options + Premium finish' }] },
]

// ─── FAQs ────────────────────────────────────────────
const faqs = [
  { question: 'What is the difference between TPE and Silicone dolls?', answer: 'TPE (Thermoplastic Elastomer) offers a softer, more pliable feel at a lower price point, while medical-grade silicone provides superior durability, hypoallergenic properties, and a more realistic skin texture. Silicone is easier to clean and lasts longer, making it our recommended choice for collectors.', category: 'dolls' },
  { question: 'How do I clean and maintain my companion doll?', answer: 'Clean your doll after each use with mild antibacterial soap and warm water. Use our dedicated cleaning kit for optimal care. Store your doll in a cool, dry place away from direct sunlight. Apply renewing powder periodically to maintain skin softness.', category: 'dolls' },
  { question: 'What sizes are available for your lingerie?', answer: 'Our lingerie collection ranges from size S to XXL depending on the style. Each product page has a detailed size guide. Most pieces feature stretchy lace or adjustable elements for a customized fit.', category: 'lingerie' },
  { question: 'How discreet is your shipping?', answer: '100% discreet. All orders ship in plain, unmarked boxes with no branding or identifying information. The return address uses a generic company name. Your privacy is our utmost priority.', category: 'shipping' },
  { question: 'Do you ship internationally?', answer: 'Yes, we ship worldwide from our distribution centers in Guangzhou and Los Angeles. Delivery times vary: 5-8 days North America, 7-12 days Europe, 3-7 days Asia. Express shipping available.', category: 'shipping' },
  { question: 'What payment methods do you accept?', answer: 'We accept all major credit cards (Visa, Mastercard, Amex), PayPal, and cryptocurrency (Bitcoin, Ethereum) for maximum privacy. All transactions are encrypted and processed securely.', category: 'shipping' },
]

async function seed() {
  console.log('🌱 Seeding REAL-DOLL data...\n')

  // Insert categories
  console.log('Inserting categories...')
  for (const cat of categories) {
    const { error } = await supabase.from('rd_categories').upsert(cat, { onConflict: 'slug' })
    if (error) console.error(`  ❌ ${cat.slug}: ${error.message}`)
    else console.log(`  ✅ ${cat.slug}`)
  }

  // Insert products
  console.log('\nInserting products...')
  for (const p of products) {
    const { error } = await supabase.from('rd_products').upsert(p, { onConflict: 'slug' })
    if (error) console.error(`  ❌ ${p.slug}: ${error.message}`)
    else console.log(`  ✅ ${p.slug}`)
  }

  // Insert specs
  console.log('\nInserting specs...')
  let specIdx = 0
  for (const s of specs) {
    for (const item of s.data) {
      specIdx++
      const { error } = await supabase.from('rd_product_specs').insert({
        product_slug: s.product_slug,
        label: item.label,
        value: item.value,
        category: item.category,
        sort_order: specIdx,
      })
      if (error) console.error(`  ❌ ${s.product_slug}/${item.label}: ${error.message}`)
    }
  }
  console.log(`  ✅ ${specIdx} specs inserted`)

  // Insert price tiers
  console.log('\nInserting price tiers...')
  let tierCount = 0
  for (const pt of priceTiers) {
    for (const t of pt.tiers) {
      tierCount++
      const { error } = await supabase.from('rd_price_tiers').insert({
        product_slug: pt.product_slug,
        label: t.label,
        price: t.price,
        description: t.description,
        popular: t.popular || false,
      })
      if (error) console.error(`  ❌ ${pt.product_slug}/${t.label}: ${error.message}`)
    }
  }
  console.log(`  ✅ ${tierCount} tiers inserted`)

  // Insert FAQs
  console.log('\nInserting FAQs...')
  for (const f of faqs) {
    const { error } = await supabase.from('rd_faqs').insert(f)
    if (error) console.error(`  ❌ ${f.question.slice(0, 40)}: ${error.message}`)
    else console.log(`  ✅ ${f.question.slice(0, 50)}...`)
  }

  console.log('\n🎉 Seed complete!')
}

seed().catch(console.error)
