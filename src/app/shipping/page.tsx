import { Metadata } from 'next';
import Link from 'next/link';
import { cinzel } from '@/lib/font';


export const metadata: Metadata = {
  title: 'Shipping & Privacy | Discreet Worldwide Delivery',
  description: '100% discreet shipping worldwide. Plain packaging, encrypted payments, and absolute privacy guarantee for every REAL-DOLL order.',
};

const shippingFeatures = [
  { title: 'Discreet Plain Packaging', desc: 'Every order ships in a plain, unmarked brown box. No branding, no logos, no product descriptions on the exterior. The return address uses a generic company name.' },
  { title: 'Global Express Delivery', desc: 'North America: 3-5 days. Europe: 5-8 days. Asia-Pacific: 3-7 days. Middle East: 7-12 days. Express options available at checkout.' },
  { title: 'Dual Distribution Centers', desc: 'We ship from Guangzhou (China) and Los Angeles (USA). Your order is dispatched from the nearest warehouse to minimize transit time.' },
  { title: 'Encrypted Payment Processing', desc: 'All transactions are secured with 256-bit SSL encryption. We accept Visa, Mastercard, PayPal, and cryptocurrency (BTC/ETH) for maximum privacy.' },
  { title: 'Order Tracking', desc: 'You receive a tracking number within 24 hours of shipment. Track your package in real-time through our secure portal.' },
  { title: 'Signature Required', desc: 'For your protection, all orders over $500 require an adult signature upon delivery. The carrier will not disclose package contents.' },
];

const privacyPoints = [
  'Your personal data is encrypted and stored securely',
  'We never share, sell, or rent your information to third parties',
  'Discreet billing descriptor — "RD Holdings" appears on your statement',
  'You may request full data deletion at any time',
  'GDPR and CCPA compliant data handling practices',
  'Anonymous browsing and purchasing options available',
];

export default function ShippingPage() {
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
            <h1 className={`${cinzel.className} text-4xl md:text-6xl gold-text mb-6`}>Shipping & Privacy</h1>
            <div className="luxury-divider w-32 mx-auto mb-8" />
            <p className="text-sm text-zinc-400 max-w-2xl mx-auto leading-relaxed">
              Your privacy is our paramount concern. From ordering to delivery, every step is designed to protect your identity and ensure complete discretion.
            </p>
          </div>

          {/* Shipping Features Grid */}
          <h2 className={`${cinzel.className} text-2xl gold-text mb-8 text-center`}>Shipping Guarantee</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            {shippingFeatures.map((f) => (
              <div key={f.title} className="glass p-6 group hover:border-gold/20 transition-all duration-300">
                <h3 className={`${cinzel.className} text-sm gold-text mb-3`}>{f.title}</h3>
                <p className="text-xs text-zinc-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>

          {/* Privacy Section */}
          <h2 className={`${cinzel.className} text-2xl gold-text mb-8 text-center`}>Privacy Guarantee</h2>
          <div className="glass p-8 mb-8">
            <ul className="space-y-4">
              {privacyPoints.map((p, i) => (
                <li key={i} className="flex items-start gap-3">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gold-light mt-0.5 shrink-0"><polyline points="20 6 9 17 4 12"/></svg>
                  <span className="text-sm text-zinc-400">{p}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="text-center">
            <Link href="/contact" className={`${cinzel.className} inline-block px-8 py-3 text-xs tracking-[0.3em] uppercase border border-gold/40 text-gold-light hover:bg-gold/10 transition-all`}>
              Questions? Contact Us
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 bg-black/95">
        <div className="max-w-7xl mx-auto px-6 py-8 text-center">
          <p className="text-[10px] text-zinc-600">© 2026 REAL-DOLL. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
