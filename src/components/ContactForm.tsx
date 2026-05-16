'use client';

import { useState, type FormEvent } from 'react';
import { cinzel } from '@/lib/font';

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('sending');
    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem('name') as HTMLInputElement)?.value || '',
      email: (form.elements.namedItem('email') as HTMLInputElement)?.value || '',
      subject: (form.elements.namedItem('subject') as HTMLSelectElement)?.value || 'General Inquiry',
      message: (form.elements.namedItem('message') as HTMLTextAreaElement)?.value || '',
    };

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Failed to send');
      setStatus('sent');
      form.reset();
    } catch (err: any) {
      setStatus('error');
      setErrorMsg(err.message || 'Something went wrong');
    }
  }

  return (
    <div className="glass p-8 max-w-2xl mx-auto">
      <h2 className={`${cinzel.className} text-xl gold-text mb-6 text-center`}>Send a Message</h2>

      {status === 'sent' ? (
        <div className="text-center py-8">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gold-light mx-auto mb-4">
            <circle cx="12" cy="12" r="10"/><polyline points="16 8 10 16 7 13"/>
          </svg>
          <p className={`${cinzel.className} text-sm gold-text mb-2`}>Message Sent</p>
          <p className="text-xs text-zinc-500">We'll respond within 24 hours.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input name="name" type="text" placeholder="Name" required
              className="w-full px-4 py-3 bg-black/50 border border-white/10 text-sm text-white placeholder-zinc-600 focus:border-gold/40 focus:outline-none transition-colors" />
            <input name="email" type="email" placeholder="Email" required
              className="w-full px-4 py-3 bg-black/50 border border-white/10 text-sm text-white placeholder-zinc-600 focus:border-gold/40 focus:outline-none transition-colors" />
          </div>
          <select name="subject"
            className="w-full px-4 py-3 bg-black/50 border border-white/10 text-sm text-zinc-400 focus:border-gold/40 focus:outline-none transition-colors">
            <option>General Inquiry</option>
            <option>Custom Commission</option>
            <option>Order Support</option>
            <option>Partnership</option>
          </select>
          <textarea name="message" rows={5} placeholder="Your message..." required
            className="w-full px-4 py-3 bg-black/50 border border-white/10 text-sm text-white placeholder-zinc-600 focus:border-gold/40 focus:outline-none transition-colors"></textarea>
          {status === 'error' && (
            <p className="text-xs text-red-400">{errorMsg}</p>
          )}
          <button type="submit" disabled={status === 'sending'}
            className="w-full py-3 text-xs tracking-[0.3em] uppercase border border-gold/40 text-gold-light hover:bg-gold/10 transition-all disabled:opacity-50 disabled:cursor-not-allowed">
            {status === 'sending' ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      )}
    </div>
  );
}
