import { Metadata } from 'next';
import Link from 'next/link';
import { cinzel } from '@/lib/font';


export const metadata: Metadata = {
  title: 'About REAL-DOLL | Luxury Bespoke Companions',
  description: 'Discover the story behind REAL-DOLL. Where artistry meets desire, and every creation is a masterpiece of craftsmanship.',
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <header className="fixed top-0 left-0 right-0 z-50 glass">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className={`${cinzel.className} text-lg tracking-[0.3em] gold-text`}>REAL-DOLL</Link>
          <Link href="/" className="text-xs tracking-[0.2em] text-zinc-400 hover:text-gold-light transition-colors uppercase">← Back</Link>
        </div>
      </header>

      <main className="pt-24 min-h-screen">
        <div className="max-w-4xl mx-auto px-6 py-12">
          <div className="text-center mb-16">
            <h1 className={`${cinzel.className} text-4xl md:text-6xl gold-text mb-6`}>Our Story</h1>
            <div className="luxury-divider w-32 mx-auto mb-8" />
            <p className="text-sm text-zinc-400 max-w-2xl mx-auto leading-relaxed">
              REAL-DOLL was born from a vision to transcend the ordinary. We believe that true luxury lies in the details — 
              in the touch of medical-grade silicone, the precision of an articulated skeleton, and the artistry of hand-painted features.
            </p>
          </div>

          <div className="space-y-12">
            <div className="glass p-8">
              <h2 className={`${cinzel.className} text-xl gold-text mb-4`}>Craftsmanship</h2>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Each REAL-DOLL creation is meticulously handcrafted by master artisans with over a decade of experience. 
                From the initial sculpt to the final finishing touches, every piece undergoes rigorous quality control.
              </p>
            </div>

            <div className="glass p-8">
              <h2 className={`${cinzel.className} text-xl gold-text mb-4`}>Materials</h2>
              <p className="text-sm text-zinc-400 leading-relaxed">
                We use only the finest medical-grade platinum silicone and premium TPE compounds. 
                Our materials are hypoallergenic, phthalate-free, and certified body-safe.
              </p>
            </div>

            <div className="glass p-8">
              <h2 className={`${cinzel.className} text-xl gold-text mb-4`}>Privacy</h2>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Your privacy is our sacred commitment. Discreet shipping, encrypted data, and anonymous payment options 
                ensure your experience remains completely confidential.
              </p>
            </div>
          </div>

          <div className="text-center mt-16">
            <Link href="/contact" className={`${cinzel.className} inline-block px-8 py-3 text-xs tracking-[0.3em] uppercase border border-gold/40 text-gold-light hover:bg-gold/10 transition-all`}>
              Contact Our Team
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
