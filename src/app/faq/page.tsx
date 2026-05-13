'use client';

import { cinzel } from '@/lib/font';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { faqs } from '@/lib/data';


export default function FAQPage() {
  return (
    <>
      <Header />
      <main className="pt-24 min-h-screen">
        <div className="max-w-4xl mx-auto px-6 py-12">
          <div className="text-center mb-16">
            <p className="text-[10px] tracking-[0.4em] text-zinc-500 uppercase mb-4">Support</p>
            <h1 className={`${cinzel.className} text-4xl md:text-5xl gold-text mb-4`}>Frequently Asked Questions</h1>
            <p className="text-sm text-zinc-500 max-w-xl mx-auto">
              Find answers to common questions about our products, shipping, and privacy.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <details key={i} className="glass group open:border-gold/20 transition-all duration-300">
                <summary className="px-6 py-4 cursor-pointer text-sm text-zinc-300 hover:text-gold-light transition-colors flex items-center justify-between">
                  <span>{faq.question}</span>
                  <span className="text-gold-light text-xs transition-transform group-open:rotate-180">▼</span>
                </summary>
                <div className="px-6 pb-4 text-xs text-zinc-500 leading-relaxed">{faq.answer}</div>
              </details>
            ))}
          </div>
        </div>

        {/* FAQ Schema for Google / AI */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: faqs.map((f) => ({
                '@type': 'Question',
                name: f.question,
                acceptedAnswer: { '@type': 'Answer', text: f.answer },
              })),
            }),
          }}
        />
      </main>
      <Footer />
    </>
  );
}
