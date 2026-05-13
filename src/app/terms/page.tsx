import { Metadata } from 'next';
import Link from 'next/link';
import { cinzel } from '@/lib/font';


export const metadata: Metadata = {
  title: 'Terms of Service | REAL-DOLL',
  description: 'Terms and conditions for REAL-DOLL purchases. Age verification, product use guidelines, warranty, and returns policy.',
};

export default function TermsPage() {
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
          <h1 className={`${cinzel.className} text-3xl md:text-5xl gold-text mb-8 text-center`}>Terms of Service</h1>
          <div className="luxury-divider w-24 mx-auto mb-12" />
          <p className="text-xs text-zinc-500 mb-8 text-center">Last updated: May 2026</p>

          <div className="space-y-8 text-sm text-zinc-400 leading-relaxed">
            <section>
              <h2 className={`${cinzel.className} text-lg gold-text mb-3`}>1. Age Requirement</h2>
              <p>You must be 18 years or older (21 in some jurisdictions) to purchase from REAL-DOLL. By placing an order, you confirm that you meet the legal age requirement in your jurisdiction. We reserve the right to request age verification.</p>
            </section>

            <section>
              <h2 className={`${cinzel.className} text-lg gold-text mb-3`}>2. Product Use</h2>
              <p>All products are sold as adult novelty items and companionship products. Products are intended for legal, consensual use by adults. Any misuse, modification, or use contrary to local laws is the sole responsibility of the purchaser.</p>
            </section>

            <section>
              <h2 className={`${cinzel.className} text-lg gold-text mb-3`}>3. Orders & Payment</h2>
              <p>All prices are in USD. Payment is due at the time of order. We accept Visa, Mastercard, PayPal, and select cryptocurrencies. Orders are processed upon payment confirmation. We reserve the right to cancel any order at our discretion.</p>
            </section>

            <section>
              <h2 className={`${cinzel.className} text-lg gold-text mb-3`}>4. Custom Orders</h2>
              <p>Custom and made-to-order dolls require a 30% non-refundable deposit. Production begins upon deposit receipt. Custom orders cannot be cancelled once production has commenced. Production timelines are estimates and may vary based on complexity.</p>
            </section>

            <section>
              <h2 className={`${cinzel.className} text-lg gold-text mb-3`}>5. Shipping & Delivery</h2>
              <p>Shipping timeframes are estimates. REAL-DOLL is not liable for customs delays, carrier errors, or force majeure events. The risk of loss transfers to the buyer upon carrier handoff. All shipments are insured at full value.</p>
            </section>

            <section>
              <h2 className={`${cinzel.className} text-lg gold-text mb-3`}>6. Returns & Warranty</h2>
              <p>Due to the intimate nature of our products, returns are only accepted for manufacturing defects reported within 14 days of delivery. All dolls are covered by a 12-month structural warranty on the skeleton and a 90-day warranty on silicone/TPE integrity. Warranty does not cover damage from misuse, improper cleaning, or normal wear.</p>
            </section>

            <section>
              <h2 className={`${cinzel.className} text-lg gold-text mb-3`}>7. Intellectual Property</h2>
              <p>All product designs, sculpts, photography, and branding are the exclusive intellectual property of REAL-DOLL. Unauthorized reproduction, distribution, or commercial use is strictly prohibited.</p>
            </section>

            <section>
              <h2 className={`${cinzel.className} text-lg gold-text mb-3`}>8. Limitation of Liability</h2>
              <p>REAL-DOLL's liability is limited to the purchase price of the product. We are not liable for indirect, incidental, or consequential damages. Some jurisdictions do not allow these limitations; in such cases, liability is limited to the maximum extent permitted by law.</p>
            </section>

            <section>
              <h2 className={`${cinzel.className} text-lg gold-text mb-3`}>9. Dispute Resolution</h2>
              <p>Any disputes shall first be addressed through good-faith negotiation. Unresolved disputes shall be submitted to binding arbitration in accordance with the rules of the American Arbitration Association. This agreement is governed by the laws of the State of California.</p>
            </section>

            <section>
              <h2 className={`${cinzel.className} text-lg gold-text mb-3`}>10. Contact</h2>
              <p>For legal inquiries, contact legal@real-doll.net or visit our <Link href="/contact" className="text-gold-light hover:underline">contact page</Link>.</p>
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
