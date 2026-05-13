import { Metadata } from 'next';
import Link from 'next/link';
import { cinzel } from '@/lib/font';


export const metadata: Metadata = {
  title: 'Contact REAL-DOLL | Concierge',
  description: 'Contact REAL-DOLL for inquiries, custom commissions, and support. Our concierge team is available 24/7.',
};

export default function ContactPage() {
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
            <p className="text-[10px] tracking-[0.4em] text-zinc-500 uppercase mb-4">Concierge</p>
            <h1 className={`${cinzel.className} text-4xl md:text-6xl gold-text mb-4`}>Get in Touch</h1>
            <p className="text-sm text-zinc-500 max-w-xl mx-auto">Our dedicated concierge team is available to assist with inquiries, custom commissions, and support.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <div className="glass p-8">
              <h2 className={`${cinzel.className} text-lg gold-text mb-4`}>Email</h2>
              <a href="mailto:hello@real-doll.net" className="text-sm text-zinc-400 hover:text-gold-light transition-colors">hello@real-doll.net</a>
              <p className="text-xs text-zinc-600 mt-2">We respond within 24 hours</p>
            </div>
            <div className="glass p-8">
              <h2 className={`${cinzel.className} text-lg gold-text mb-4`}>Live Chat</h2>
              <p className="text-sm text-zinc-400">Available 24/7</p>
              <p className="text-xs text-zinc-600 mt-2">Instant support for urgent inquiries</p>
            </div>
          </div>

          <div className="glass p-8 max-w-2xl mx-auto">
            <h2 className={`${cinzel.className} text-xl gold-text mb-6 text-center`}>Send a Message</h2>
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input type="text" placeholder="Name" className="w-full px-4 py-3 bg-black/50 border border-white/10 text-sm text-white placeholder-zinc-600 focus:border-gold/40 focus:outline-none transition-colors" />
                <input type="email" placeholder="Email" className="w-full px-4 py-3 bg-black/50 border border-white/10 text-sm text-white placeholder-zinc-600 focus:border-gold/40 focus:outline-none transition-colors" />
              </div>
              <select className="w-full px-4 py-3 bg-black/50 border border-white/10 text-sm text-zinc-400 focus:border-gold/40 focus:outline-none transition-colors">
                <option>General Inquiry</option>
                <option>Custom Commission</option>
                <option>Order Support</option>
                <option>Partnership</option>
              </select>
              <textarea rows={5} placeholder="Your message..." className="w-full px-4 py-3 bg-black/50 border border-white/10 text-sm text-white placeholder-zinc-600 focus:border-gold/40 focus:outline-none transition-colors"></textarea>
              <button className="w-full py-3 text-xs tracking-[0.3em] uppercase border border-gold/40 text-gold-light hover:bg-gold/10 transition-all">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
