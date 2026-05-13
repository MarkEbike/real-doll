import { Metadata } from 'next';
import Link from 'next/link';
import { cinzel } from '@/lib/font';


export const metadata: Metadata = {
  title: 'Privacy Policy | REAL-DOLL',
  description: 'REAL-DOLL privacy policy. How we collect, use, and protect your personal information.',
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <header className="fixed top-0 left-0 right-0 z-50 glass">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className={`${cinzel.className} text-lg tracking-[0.3em] gold-text`}>REAL-DOLL</Link>
          <Link href="/" className="text-xs tracking-[0.2em] text-zinc-400 hover:text-gold-light transition-colors uppercase">← Back</Link>
        </div>
      </header>

      <main className="pt-24 min-h-screen">
        <div className="max-w-3xl mx-auto px-6 py-12">
          <h1 className={`${cinzel.className} text-3xl md:text-5xl gold-text mb-8 text-center`}>Privacy Policy</h1>
          <div className="luxury-divider w-24 mx-auto mb-12" />
          <p className="text-xs text-zinc-500 mb-8 text-center">Last updated: May 2026</p>

          <div className="space-y-8 text-sm text-zinc-400 leading-relaxed">
            <section>
              <h2 className={`${cinzel.className} text-lg gold-text mb-3`}>1. Information We Collect</h2>
              <p>We collect only the information necessary to process your order and provide our services: name, shipping address, email address, and payment information. Payment data is processed by our secure payment partners and is never stored on our servers.</p>
            </section>

            <section>
              <h2 className={`${cinzel.className} text-lg gold-text mb-3`}>2. How We Use Your Information</h2>
              <p>Your information is used exclusively for: order processing and fulfillment, shipping updates and tracking, customer support communications, and legal compliance. We do not use your data for marketing unless you explicitly opt in.</p>
            </section>

            <section>
              <h2 className={`${cinzel.className} text-lg gold-text mb-3`}>3. Data Protection</h2>
              <p>All personal data is encrypted using 256-bit SSL/TLS encryption in transit and at rest. We employ industry-standard security measures including firewalls, intrusion detection, and regular security audits.</p>
            </section>

            <section>
              <h2 className={`${cinzel.className} text-lg gold-text mb-3`}>4. Third-Party Disclosure</h2>
              <p>We never sell, trade, or rent your personal information to third parties. Data is shared only with: shipping carriers (name, address for delivery), payment processors (encrypted transaction data), and law enforcement (only when legally compelled).</p>
            </section>

            <section>
              <h2 className={`${cinzel.className} text-lg gold-text mb-3`}>5. Discreet Billing</h2>
              <p>All charges appear on your statement as "RD Holdings" with no product references. No company name, product name, or identifying information is visible on any billing document.</p>
            </section>

            <section>
              <h2 className={`${cinzel.className} text-lg gold-text mb-3`}>6. Your Rights</h2>
              <p>You have the right to: access your personal data, request correction of inaccurate data, request deletion of your data, object to data processing, and request data portability. Contact us at privacy@real-doll.net to exercise any of these rights.</p>
            </section>

            <section>
              <h2 className={`${cinzel.className} text-lg gold-text mb-3`}>7. Cookies</h2>
              <p>Our site uses essential cookies for cart functionality and security. We do not use tracking cookies, advertising cookies, or any third-party analytics that could compromise your privacy.</p>
            </section>

            <section>
              <h2 className={`${cinzel.className} text-lg gold-text mb-3`}>8. Contact</h2>
              <p>For privacy-related inquiries, contact our Data Protection Officer at privacy@real-doll.net or through our <Link href="/contact" className="text-gold-light hover:underline">contact page</Link>.</p>
            </section>
          </div>
        </div>
      </main>

      <footer className="border-t border-white/5 bg-black/95">
        <div className="max-w-7xl mx-auto px-6 py-8 text-center">
          <p className="text-[10px] text-zinc-600">© 2026 REAL-DOLL. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
