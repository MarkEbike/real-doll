'use client';

import { useState, useEffect } from 'react';
import { cinzel } from '@/lib/font';
import AgeGate from '@/components/AgeGate';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { products as staticProducts, lingerieProducts as staticLingerie, toyProducts as staticToys, faqs } from '@/lib/data';
import { useT } from '@/lib/i18n/language-provider';
import { productImages } from '@/lib/data';

function mapProduct(p: any) {
  return {
    slug: p.slug,
    name: p.name,
    price: p.price,
    originalPrice: p.original_price || p.originalPrice,
    category: p.category,
    material: p.material,
    height: p.height,
    description: p.description,
    features: p.features || [],
    rating: p.rating || 0,
    reviewCount: p.review_count || p.reviewCount || 0,
    stockStatus: p.stock_status || p.stockStatus || 'in_stock',
    isNew: p.is_new || p.isNew || false,
    limited: p.limited || false,
    sizing: p.sizing,
    images: (productImages as any)[p.slug],
  };
}

export default function HomePage() {
  const [ageVerified, setAgeVerified] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');
  const [apiProducts, setApiProducts] = useState<any[] | null>(null);
  const { t } = useT();

  useEffect(() => {
    fetch('/api/products?limit=50')
      .then(r => r.json())
      .then(d => {
        if (d.success && d.data?.length > 0) {
          setApiProducts(d.data.map(mapProduct));
        }
      })
      .catch(() => {});
  }, []);

  // Use API data if available, otherwise fall back to static
  const sourceProducts = apiProducts
    ? apiProducts.filter((p: any) => p.category === 'silicone-dolls' || p.category === 'tpe-dolls')
    : staticProducts;
  const sourceLingerie = apiProducts
    ? apiProducts.filter((p: any) => p.category === 'lingerie')
    : staticLingerie;
  const sourceToys = apiProducts
    ? apiProducts.filter((p: any) => p.category === 'adult-toys')
    : staticToys;

  if (!ageVerified) {
    return <AgeGate onEnter={() => setAgeVerified(true)} />;
  }

  const filterLabels: Record<string, string> = {
    All: t.showroom.all,
    Silicone: t.showroom.siliconeDolls,
    TPE: t.showroom.tpeDolls,
    Lingerie: t.showroom.lingerie,
    'Adult Toys': t.showroom.intimateToys,
    Limited: t.product.limited,
  };
  const filters = Object.keys(filterLabels);
  const allItems = [...sourceProducts, ...sourceLingerie, ...sourceToys];

  const filteredProducts = activeFilter === 'All' ? allItems
    : activeFilter === 'Silicone' ? sourceProducts.filter((p: any) => p.category === 'silicone-dolls')
    : activeFilter === 'TPE' ? sourceProducts.filter((p: any) => p.category === 'tpe-dolls')
    : activeFilter === 'Lingerie' ? sourceLingerie
    : activeFilter === 'Adult Toys' ? sourceToys
    : allItems.filter((p: any) => p.limited);

  const featureCards = [
    { title: t.home.medicalSilicone, desc: t.home.medicalSiliconeDesc, svg: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="text-gold-light"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg> },
    { title: t.home.articulatedSkeleton, desc: t.home.articulatedSkeletonDesc, svg: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="text-gold-light"><circle cx="12" cy="5" r="2"/><path d="M12 7v4"/><path d="M8 11l-4 4"/><path d="M16 11l4 4"/><path d="M8 15l-3 5"/><path d="M16 15l3 5"/><path d="M12 11v8"/></svg> },
    { title: t.home.smartHeating, desc: t.home.smartHeatingDesc, svg: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="text-gold-light"><path d="M12 2v6"/><path d="M12 16v6"/><path d="M4.93 10.93l4.24 4.24"/><path d="M14.83 14.83l4.24-4.24"/><path d="M2 12h6"/><path d="M16 12h6"/><path d="M5.64 5.64l4.24 4.24"/><path d="M14.12 14.12l4.24-4.24"/></svg> },
  ];

  const aiFeatures = [
    { label: t.home.aiFeature1Label, desc: t.home.aiFeature1Desc },
    { label: t.home.aiFeature2Label, desc: t.home.aiFeature2Desc },
    { label: t.home.aiFeature3Label, desc: t.home.aiFeature3Desc },
    { label: t.home.aiFeature4Label, desc: t.home.aiFeature4Desc },
  ];

  return (
    <>
      <Header />

      <main>
        {/* ===== HERO SECTION ===== */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(39,39,42,0.8),rgba(0,0,0,1),rgba(0,0,0,1))]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,168,76,0.03)_0%,transparent_70%)]" />

          <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
            <p className="text-[10px] tracking-[0.4em] text-zinc-500 uppercase mb-6 animate-fade-in">
              {t.home.badge}
            </p>
            <h1 className={`${cinzel.className} text-5xl md:text-7xl lg:text-8xl gold-text mb-6 leading-[1.1]`}>
              {t.home.heroTitle.split(' ').join(' ')}
            </h1>
            <p className="text-sm md:text-base text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed">
              {t.home.heroSubtitle}
            </p>
            <div className="flex items-center justify-center gap-4">
              <a href="#collections" className={`${cinzel.className} px-8 py-3 text-xs tracking-[0.3em] uppercase border border-gold/40 text-gold-light hover:bg-gold/10 transition-all duration-300`}>
                {t.home.shopNow}
              </a>
              <a href="#showcase" className={`${cinzel.className} px-8 py-3 text-xs tracking-[0.3em] uppercase text-zinc-400 hover:text-white transition-colors`}>
                {t.home.exploreCollection}
              </a>
            </div>

            <div className="flex items-center justify-center gap-8 mt-16 text-[9px] tracking-[0.2em] text-zinc-600 uppercase">
              <span>{t.home.discreetShipping}</span>
              <span className="w-px h-4 bg-zinc-800" />
              <span>{t.home.worldwideDelivery}</span>
              <span className="w-px h-4 bg-zinc-800" />
              <span>{t.home.premiumQuality}</span>
            </div>
          </div>

          <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
            <p className="text-[8px] tracking-[0.4em] text-zinc-700 uppercase animate-pulse-glow">{t.home.scroll}</p>
          </div>
        </section>

        {/* ===== COLLECTIONS SECTION ===== */}
        <section id="collections" className="py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <p className="text-[10px] tracking-[0.4em] text-zinc-500 uppercase mb-4">{t.home.ourCollections}</p>
              <h2 className={`${cinzel.className} text-3xl md:text-4xl gold-text mb-4`}>{t.home.curatedSelection}</h2>
              <p className="text-sm text-zinc-500 max-w-xl mx-auto">
                {t.home.curatedDesc}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
              {filters.map((f) => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`px-5 py-2 text-[10px] tracking-[0.2em] uppercase transition-all duration-300 ${
                    activeFilter === f
                      ? 'border border-gold/40 text-gold-light bg-gold/5'
                      : 'border border-white/10 text-zinc-500 hover:text-zinc-300'
                  }`}
                >
                  {filterLabels[f]}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.slice(0, 12).map((p: any) => (
                <ProductCard key={p.slug} {...p} />
              ))}
            </div>

            <div className="text-center mt-12">
              <a href="/showroom" className={`${cinzel.className} inline-block px-8 py-3 text-xs tracking-[0.3em] uppercase border border-white/20 text-zinc-300 hover:border-gold/40 hover:text-gold-light transition-all duration-300`}>
                {t.home.viewAllShowroom}
              </a>
            </div>
          </div>
        </section>

        {/* ===== FEATURES SHOWCASE ===== */}
        <section id="showcase" className="py-24 px-6 bg-zinc-900/20">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className={`${cinzel.className} text-3xl md:text-4xl gold-text mb-4`}>{t.home.realDollStandard}</h2>
              <p className="text-sm text-zinc-500 max-w-xl mx-auto">
                {t.home.standardDesc}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featureCards.map((f, i) => (
                <div key={i} className="glass p-8 text-center group hover:border-gold/20 transition-all duration-500">
                  <div className="w-14 h-14 rounded-full bg-gold/5 border border-gold/10 flex items-center justify-center mx-auto mb-5 group-hover:border-gold/30 group-hover:bg-gold/10 transition-all duration-500">
                    {f.svg}
                  </div>
                  <h3 className={`${cinzel.className} text-lg gold-text mb-3`}>{f.title}</h3>
                  <p className="text-xs text-zinc-500 leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== AI COMPANION TECHNOLOGY ===== */}
        <section className="py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="order-2 md:order-1">
                <p className="text-[10px] tracking-[0.4em] text-cyan uppercase mb-4">{t.home.aiBadge}</p>
                <h2 className={`${cinzel.className} text-3xl md:text-4xl gold-text mb-6 leading-[1.2]`}>
                  {t.home.aiTitle}
                </h2>
                <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                  {t.home.aiDesc}
                </p>
                <div className="space-y-3 mb-8">
                  {aiFeatures.map((f, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <span className="w-5 h-5 rounded-full bg-cyan/10 border border-cyan/20 flex items-center justify-center shrink-0 mt-0.5">
                        <span className="text-[10px] text-cyan">{i + 1}</span>
                      </span>
                      <div>
                        <span className="text-xs text-zinc-300 font-medium">{f.label}</span>
                        <span className="text-[10px] text-zinc-500 block">{f.desc}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <a href="/architect" className={`${cinzel.className} inline-block px-8 py-3 text-xs tracking-[0.3em] uppercase border border-cyan/40 text-cyan hover:bg-cyan/10 transition-all duration-300`}>
                  {t.home.configureAI}
                </a>
              </div>
              <div className="order-1 md:order-2 glass p-8 md:p-10 text-center">
                <div className="w-20 h-20 rounded-full bg-cyan/5 border border-cyan/10 flex items-center justify-center mx-auto mb-6">
                  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-cyan">
                    <path d="M12 2a4 4 0 0 1 4 4v2a4 4 0 0 1-8 0V6a4 4 0 0 1 4-4z"/>
                    <path d="M6 10h12a2 2 0 0 1 2 2v1a8 8 0 0 1-8 8 8 8 0 0 1-8-8v-1a2 2 0 0 1 2-2z"/>
                    <circle cx="9" cy="16" r="1" fill="currentColor"/>
                    <circle cx="15" cy="16" r="1" fill="currentColor"/>
                    <path d="M9 19c.83.67 1.83 1 3 1s2.17-.33 3-1"/>
                  </svg>
                </div>
                <h3 className={`${cinzel.className} text-xl gold-text mb-4`}>IntelliSense AI</h3>
                <p className="text-xs text-zinc-500 leading-relaxed mb-6">
                  The world&apos;s most advanced companion AI. Powered by large language models with custom fine-tuning for natural, engaging conversation and genuine emotional connection.
                </p>
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="bg-black/30 rounded p-3">
                    <div className={`${cinzel.className} text-sm text-cyan mb-1`}>99%</div>
                    <div className="text-[9px] text-zinc-500">{t.home.naturalResponse}</div>
                  </div>
                  <div className="bg-black/30 rounded p-3">
                    <div className={`${cinzel.className} text-sm text-cyan mb-1`}>8</div>
                    <div className="text-[9px] text-zinc-500">{t.home.personalities}</div>
                  </div>
                  <div className="bg-black/30 rounded p-3">
                    <div className={`${cinzel.className} text-sm text-cyan mb-1`}>12+</div>
                    <div className="text-[9px] text-zinc-500">{t.home.languages}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== LOGISTICS & TRUST ===== */}
        <section className="py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className={`${cinzel.className} text-3xl md:text-4xl gold-text mb-6`}>
                  {t.home.privacyTitle}
                </h2>
                <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                  {t.home.privacyDesc}
                </p>
                <div className="space-y-4">
                  {[t.home.privacyPoint1, t.home.privacyPoint2, t.home.privacyPoint3, t.home.privacyPoint4].map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <span className="mt-0.5">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gold-light"><polyline points="20 6 9 17 4 12"/></svg>
                      </span>
                      <span className="text-xs text-zinc-400">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="glass p-8 md:p-12">
                <h3 className={`${cinzel.className} text-xl gold-text mb-6`}>{t.home.privacyGuarantee}</h3>
                <ul className="space-y-4 text-xs text-zinc-400">
                  <li className="flex items-start gap-3">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-cyan shrink-0 mt-0.5"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                    <span>Your data is encrypted with 256-bit SSL security</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-cyan shrink-0 mt-0.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                    <span>We never share your information with third parties</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-cyan shrink-0 mt-0.5"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                    <span>Discreet billing descriptor — no company name</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-cyan shrink-0 mt-0.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
                    <span>GDPR and CCPA compliant data handling</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ===== AS SEEN IN ===== */}
        <section className="py-16 px-6">
          <div className="max-w-5xl mx-auto text-center">
            <p className="text-[10px] tracking-[0.4em] text-zinc-600 uppercase mb-8">{t.home.asSeenIn}</p>
            <div className="grid grid-cols-3 md:grid-cols-5 gap-8 items-center justify-items-center opacity-40">
              {['The Doll Forum', 'Silicon Wives', 'Realistic Love', 'Doll Magazine', 'Artful Pleasure'].map((name) => (
                <span key={name} className={`${cinzel.className} text-xs tracking-[0.2em] text-zinc-500 whitespace-nowrap`}>{name}</span>
              ))}
            </div>
          </div>
        </section>

        {/* ===== FAQ SECTION ===== */}
        <section className="py-24 px-6 bg-zinc-900/20">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className={`${cinzel.className} text-3xl md:text-4xl gold-text mb-4`}>{t.home.faq}</h2>
              <p className="text-sm text-zinc-500">{t.home.faqDesc}</p>
            </div>

            <div className="space-y-3">
              {faqs.slice(0, 6).map((faq, i) => (
                <details key={i} className="glass group open:border-gold/20 transition-all duration-300">
                  <summary className="px-6 py-4 cursor-pointer text-sm text-zinc-300 hover:text-gold-light transition-colors flex items-center justify-between">
                    <span>{faq.question}</span>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gold-light transition-transform group-open:rotate-180 shrink-0 ml-2"><polyline points="6 9 12 15 18 9"/></svg>
                  </summary>
                  <div className="px-6 pb-4 text-xs text-zinc-500 leading-relaxed">
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>

            <div className="text-center mt-8">
              <a href="/faq" className="text-xs tracking-[0.2em] text-zinc-400 hover:text-gold-light transition-colors uppercase">
                {t.home.viewAllFAQs}
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
