'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { cinzel } from '@/lib/font';
import { useT } from '@/lib/i18n/language-provider';

export default function Footer() {
  const { t } = useT();
  const [email, setEmail] = useState('');
  const [subStatus, setSubStatus] = useState<'idle' | 'loading' | 'done'>('idle');

  async function handleSubscribe(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email) return;
    setSubStatus('loading');
    try {
      await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      setSubStatus('done');
      setEmail('');
    } catch {
      setSubStatus('done');
    }
  }

  return (
    <footer className="border-t border-white/5 bg-black/95">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <h3 className={`${cinzel.className} text-lg tracking-[0.3em] gold-text mb-4`}>
              REAL-DOLL
            </h3>
            <p className="text-xs text-zinc-500 leading-relaxed">
              {t.footer.tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[10px] tracking-[0.25em] text-zinc-400 uppercase mb-4">{t.footer.collections}</h4>
            <ul className="space-y-2">
              <li><Link href="/category/silicone-dolls" className="text-xs text-zinc-500 hover:text-gold-light transition-colors">Silicone Dolls</Link></li>
              <li><Link href="/category/tpe-dolls" className="text-xs text-zinc-500 hover:text-gold-light transition-colors">TPE Dolls</Link></li>
              <li><Link href="/category/lingerie" className="text-xs text-zinc-500 hover:text-gold-light transition-colors">Luxury Lingerie</Link></li>
              <li><Link href="/category/adult-toys" className="text-xs text-zinc-500 hover:text-gold-light transition-colors">Intimate Toys</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-[10px] tracking-[0.25em] text-zinc-400 uppercase mb-4">{t.footer.support}</h4>
            <ul className="space-y-2">
              <li><Link href="/guides" className="text-xs text-zinc-500 hover:text-gold-light transition-colors">{t.footer.buyingGuides}</Link></li>
              <li><Link href="/faq" className="text-xs text-zinc-500 hover:text-gold-light transition-colors">{t.footer.faq}</Link></li>
              <li><Link href="/shipping" className="text-xs text-zinc-500 hover:text-gold-light transition-colors">{t.footer.shippingPrivacy}</Link></li>
              <li><Link href="/contact" className="text-xs text-zinc-500 hover:text-gold-light transition-colors">{t.nav.contact}</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-[10px] tracking-[0.25em] text-zinc-400 uppercase mb-4">{t.footer.legal}</h4>
            <ul className="space-y-2">
              <li><Link href="/privacy" className="text-xs text-zinc-500 hover:text-gold-light transition-colors">{t.footer.privacyPolicy}</Link></li>
              <li><Link href="/terms" className="text-xs text-zinc-500 hover:text-gold-light transition-colors">{t.footer.termsOfService}</Link></li>
              <li><a href="mailto:hello@real-doll.net" className="text-xs text-zinc-500 hover:text-gold-light transition-colors">hello@real-doll.net</a></li>
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="luxury-divider mt-12 mb-8" />
        <div className="max-w-md mx-auto text-center mb-10">
          <h4 className={`${cinzel.className} text-sm gold-text mb-2`}>{t.footer.newsletter}</h4>
          <p className="text-[10px] text-zinc-500 mb-4">{t.footer.newsletterDesc}</p>
          {subStatus === 'done' ? (
            <p className="text-xs text-gold-light">Thank you for subscribing.</p>
          ) : (
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.footer.emailPlaceholder}
                className="flex-1 bg-black border border-white/10 px-4 py-2.5 text-xs text-zinc-300 placeholder:text-zinc-600 focus:border-gold/40 outline-none"
              />
              <button
                type="submit"
                disabled={subStatus === 'loading'}
                className={`${cinzel.className} px-6 py-2.5 text-[10px] tracking-[0.2em] uppercase border border-gold/40 text-gold-light hover:bg-gold/10 transition-all disabled:opacity-50`}
              >
                {subStatus === 'loading' ? '...' : t.footer.subscribe}
              </button>
            </form>
          )}
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[10px] tracking-[0.2em] text-zinc-600">
            {t.footer.copyright}
          </p>
          <p className="text-[10px] text-zinc-700">
            {t.footer.discreetTag}
          </p>
        </div>
      </div>
    </footer>
  );
}
