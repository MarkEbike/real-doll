'use client';

import { cinzel } from '@/lib/font';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';


const comparisonRows = [
  { feature: 'Material Composition', silicone: 'Platinum-cured medical-grade silicone', tpe: 'Thermoplastic elastomer compound', winner: 'silicone' as const },
  { feature: 'Skin Texture', silicone: 'Firm, resilient, holds fine detail', tpe: 'Ultra-soft, pliable, more "give"', winner: 'tpe' as const },
  { feature: 'Realism (Visual)', silicone: 'Superior fine detail, hand-painted realism', tpe: 'Good detail, slightly less sharp', winner: 'silicone' as const },
  { feature: 'Feel to Touch', silicone: 'Smooth, cool to touch, firm', tpe: 'Soft, warm feel, more lifelike squeeze', winner: 'tpe' as const },
  { feature: 'Durability', silicone: 'Excellent — 5-10+ years with care', tpe: 'Good — 2-5 years with proper care', winner: 'silicone' as const },
  { feature: 'Heat Resistance', silicone: 'Up to 150°C (302°F) — heat safe', tpe: 'Up to 40°C (104°F) — avoid heat', winner: 'silicone' as const },
  { feature: 'Porosity', silicone: 'Non-porous — hygienic, easy to sterilize', tpe: 'Slightly porous — requires thorough cleaning', winner: 'silicone' as const },
  { feature: 'Maintenance', silicone: 'Easy — mild soap + water. Powder optional', tpe: 'Moderate — regular powdering + careful drying', winner: 'silicone' as const },
  { feature: 'Stain Resistance', silicone: 'Excellent — resists stains from clothing/dyes', tpe: 'Fair — can absorb dark fabric dyes', winner: 'silicone' as const },
  { feature: 'Weight', silicone: 'Typically 30-40 kg (66-88 lbs)', tpe: 'Typically 25-35 kg (55-77 lbs)', winner: 'tpe' as const },
  { feature: 'Price Range', silicone: '$2,500 - $10,000+', tpe: '$800 - $3,000', winner: 'tpe' as const },
  { feature: 'Customization Options', silicone: 'Full — face, body, skin tone, features', tpe: 'Full — face, body, options available', winner: 'tie' as const },
  { feature: 'Repairability', silicone: 'Professional repair recommended', tpe: 'DIY repairs possible with TPE adhesive', winner: 'tpe' as const },
  { feature: 'Best For', silicone: 'Collectors, long-term investment, realism', tpe: 'First-time buyers, soft feel, budget', winner: 'tie' as const },
];

const moreGuides = [
  { title: 'How to Choose Your First Companion Doll', slug: 'first-doll-guide', desc: 'A comprehensive guide for first-time buyers covering budget, materials, sizing, and key considerations.' },
  { title: 'Doll Care & Maintenance Guide', slug: 'care-maintenance', desc: 'Step-by-step instructions for cleaning, storage, powdering, and maintaining your companion doll.' },
  { title: 'Measuring for Lingerie & Clothing', slug: 'sizing-guide', desc: 'How to measure your doll for the perfect lingerie fit. Includes standard size charts.' },
  { title: 'Understanding Doll Skeletons', slug: 'skeleton-guide', desc: 'Articulated vs fixed skeletons, joint types, posing capabilities, and skeleton quality.' },
  { title: 'Body-Safe Materials Guide', slug: 'body-safe-guide', desc: 'Understanding body-safe materials in adult toys — medical-grade silicone, ABS, and more.' },
  { title: 'Discreet Shipping: What to Expect', slug: 'discreet-shipping-guide', desc: 'Everything about our discreet shipping process from packaging to delivery.' },
];

export default function GuidesPage() {
  return (
    <>
      <Header />
      <main className="pt-24 min-h-screen">
        <div className="max-w-5xl mx-auto px-6 py-12">
          <div className="text-center mb-16">
            <p className="text-[10px] tracking-[0.4em] text-zinc-500 uppercase mb-4">Knowledge Base</p>
            <h1 className={`${cinzel.className} text-4xl md:text-6xl gold-text mb-6`}>TPE vs Silicone</h1>
            <div className="luxury-divider w-32 mx-auto mb-8" />
            <p className="text-sm text-zinc-400 max-w-2xl mx-auto leading-relaxed">
              The most important decision when choosing a companion doll. Our comprehensive comparison helps you make the right choice.
            </p>
          </div>

          {/* Quick Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            <div className="glass p-8 border-t-2 border-gold/40">
              <h2 className={`${cinzel.className} text-xl gold-text mb-4`}>Silicone</h2>
              <p className="text-sm text-zinc-400 leading-relaxed mb-4">
                The premium choice. Medical-grade platinum silicone offers unparalleled realism, durability, and hygiene.
                Recommended for collectors and those seeking the ultimate long-term companion.
              </p>
              <div className="text-xs text-zinc-500 space-y-1">
                <span className="block">✓ Superior detail & realism</span>
                <span className="block">✓ 5-10+ year lifespan</span>
                <span className="block">✓ Hypoallergenic & non-porous</span>
                <span className="block">✓ Premium investment</span>
              </div>
            </div>
            <div className="glass p-8 border-t-2 border-cyan/40">
              <h2 className={`${cinzel.className} text-xl text-cyan mb-4`}>TPE</h2>
              <p className="text-sm text-zinc-400 leading-relaxed mb-4">
                Incredible softness at an accessible price. TPE offers a uniquely lifelike touch and is the most popular
                choice for first-time buyers worldwide.
              </p>
              <div className="text-xs text-zinc-500 space-y-1">
                <span className="block">✓ Ultra-soft lifelike feel</span>
                <span className="block">✓ Lightweight & easy to pose</span>
                <span className="block">✓ Budget-friendly entry point</span>
                <span className="block">✓ DIY repairable</span>
              </div>
            </div>
          </div>

          {/* Detailed Comparison Table */}
          <h2 className={`${cinzel.className} text-2xl gold-text mb-8 text-center`}>Detailed Comparison</h2>
          <div className="overflow-x-auto mb-16">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left py-3 px-4 text-[10px] tracking-[0.2em] text-zinc-500 uppercase">Feature</th>
                  <th className="text-left py-3 px-4 text-[10px] tracking-[0.2em] text-gold-light uppercase">Silicone</th>
                  <th className="text-left py-3 px-4 text-[10px] tracking-[0.2em] text-cyan uppercase">TPE</th>
                  <th className="text-center py-3 px-4 text-[10px] tracking-[0.2em] text-zinc-600 uppercase">Best</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, i) => (
                  <tr key={i} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                    <td className="py-3 px-4 text-zinc-300 font-medium text-xs">{row.feature}</td>
                    <td className="py-3 px-4 text-zinc-400 text-xs">{row.silicone}</td>
                    <td className="py-3 px-4 text-zinc-400 text-xs">{row.tpe}</td>
                    <td className="py-3 px-4 text-center">
                      {row.winner === 'silicone' ? (
                        <span className="text-[10px] text-gold-light bg-gold/10 px-2 py-0.5 rounded">Silicone</span>
                      ) : row.winner === 'tpe' ? (
                        <span className="text-[10px] text-cyan bg-cyan/10 px-2 py-0.5 rounded">TPE</span>
                      ) : (
                        <span className="text-[10px] text-zinc-600">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Verdict */}
          <div className="glass p-8 mb-16 text-center">
            <h2 className={`${cinzel.className} text-xl gold-text mb-4`}>The Verdict</h2>
            <p className="text-sm text-zinc-400 max-w-2xl mx-auto leading-relaxed">
              <strong className="text-gold-light">Choose Silicone</strong> if you prioritize maximum realism, long-term durability,
              and the ultimate premium experience.<br /><br />
              <strong className="text-cyan">Choose TPE</strong> if you want the softest possible feel, a lighter companion for easier handling,
              or are purchasing your first doll.
            </p>
          </div>

          {/* More Guides */}
          <h2 className={`${cinzel.className} text-2xl gold-text mb-8 text-center`}>More Buying Guides</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {moreGuides.map((g) => (
              <Link key={g.slug} href={`/guides/${g.slug}`} className="glass p-6 group hover:border-gold/20 transition-all duration-300">
                <h3 className={`${cinzel.className} text-sm gold-text mb-2 group-hover:text-gold-light transition-colors`}>{g.title}</h3>
                <p className="text-xs text-zinc-500">{g.desc}</p>
              </Link>
            ))}
          </div>
        </div>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Article',
              headline: 'TPE vs Silicone Companion Dolls — Complete Guide',
              description: 'Comprehensive comparison of TPE and silicone materials for companion dolls.',
              author: { '@type': 'Organization', name: 'REAL-DOLL' },
            }),
          }}
        />
      </main>
      <Footer />
    </>
  );
}
