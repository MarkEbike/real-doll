import { Metadata } from 'next';
import Link from 'next/link';
import { cinzel } from '@/lib/font';


export const metadata: Metadata = {
  title: 'The Architect - Custom Build Your Companion | REAL-DOLL',
  description: 'Design your bespoke companion doll with our interactive configurator. Choose height, material, head sculpt, and premium features.',
};

export default function ArchitectPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Nav */}
      <header className="fixed top-0 left-0 right-0 z-50 glass">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className={`${cinzel.className} text-lg tracking-[0.3em] gold-text`}>REAL-DOLL</Link>
          <Link href="/" className="text-xs tracking-[0.2em] text-zinc-400 hover:text-gold-light transition-colors uppercase">← Back</Link>
        </div>
      </header>

      <main className="pt-24 min-h-screen">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="text-center mb-16">
            <p className="text-[10px] tracking-[0.4em] text-cyan uppercase mb-4">The Architect</p>
            <h1 className={`${cinzel.className} text-4xl md:text-6xl gold-text mb-4`}>Design Your Companion</h1>
            <p className="text-sm text-zinc-500 max-w-xl mx-auto">Configure every detail of your bespoke creation. Each piece is made to order.</p>
          </div>

          {/* Split layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left - Preview */}
            <div className="aspect-[3/4] bg-zinc-900/40 border border-white/5 flex items-center justify-center">
              <div className="text-center">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.8" className="text-cyan mx-auto mb-4"><rect x="2" y="2" width="20" height="20" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M12 2v20"/><path d="M2 12h20"/></svg>
                <p className="text-xs tracking-[0.2em] text-zinc-600">3D Preview</p>
                <p className="text-[10px] text-zinc-700 mt-2">Interactive model coming soon</p>
              </div>
            </div>

            {/* Right - HUD Controls */}
            <div className="space-y-6">
              {/* Height */}
              <div className="glass p-6">
                <p className="text-[10px] tracking-[0.25em] text-cyan uppercase mb-4">Height Selection</p>
                <div className="grid grid-cols-4 gap-2">
                  {['140cm', '150cm', '160cm', '170cm'].map((h) => (
                    <button key={h} className="px-4 py-3 text-xs border border-cyan/20 text-cyan/70 hover:bg-cyan/5 hover:border-cyan/40 transition-all">
                      {h}
                    </button>
                  ))}
                </div>
              </div>

              {/* Material */}
              <div className="glass p-6">
                <p className="text-[10px] tracking-[0.25em] text-cyan uppercase mb-4">Skin Material</p>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { name: 'Medical Silicone', price: '+$1,200', desc: 'Premium durability, hypoallergenic' },
                    { name: 'Premium TPE', price: 'Base', desc: 'Ultra-soft, natural feel' },
                  ].map((m) => (
                    <button key={m.name} className="border border-white/10 p-4 text-left hover:border-gold/30 transition-all group">
                      <p className="text-xs text-white mb-1">{m.name}</p>
                      <p className="text-[10px] text-gold-light mb-1">{m.price}</p>
                      <p className="text-[9px] text-zinc-600">{m.desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Head Sculpt */}
              <div className="glass p-6">
                <p className="text-[10px] tracking-[0.25em] text-cyan uppercase mb-4">Head Sculpt</p>
                <div className="grid grid-cols-3 gap-2">
                  {['AURORA', 'SERAPHINE', 'NOVA'].map((s) => (
                    <button key={s} className="aspect-square border border-white/10 flex items-center justify-center text-[9px] tracking-[0.2em] text-zinc-500 hover:border-gold/30 hover:text-gold-light transition-all">
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Bio Features */}
              <div className="glass p-6">
                <p className="text-[10px] tracking-[0.25em] text-cyan uppercase mb-4">Premium Features</p>
                <div className="space-y-3">
                  {[
                    { name: 'Articulated Skeleton', price: '+$800' },
                    { name: 'Smart Heating System', price: '+$500' },
                    { name: 'Custom Eye Color', price: '+$200' },
                    { name: 'Enhanced Articulation', price: '+$600' },
                  ].map((f) => (
                    <label key={f.name} className="flex items-center justify-between cursor-pointer group">
                      <div className="flex items-center gap-3">
                        <input type="checkbox" className="accent-cyan w-3 h-3" />
                        <span className="text-xs text-zinc-400 group-hover:text-white transition-colors">{f.name}</span>
                      </div>
                      <span className="text-[10px] text-zinc-600">{f.price}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Total & CTA */}
              <div className="glass p-6 text-center">
                <p className="text-xs text-zinc-500 mb-2">Estimated Total</p>
                <p className={`${cinzel.className} text-3xl gold-text mb-4`}>$3,899</p>
                <button className="w-full py-3 text-xs tracking-[0.3em] uppercase border border-gold/40 text-gold-light hover:bg-gold/10 transition-all">
                  Submit Inquiry
                </button>
                <p className="text-[9px] text-zinc-700 mt-3">Each unit is made to order. 4-6 weeks delivery.</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
