import { Metadata } from 'next';
import { cinzel } from '@/lib/font';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Contact REAL-DOLL | Concierge',
  description: 'Contact REAL-DOLL for inquiries, custom commissions, and support. Our concierge team is available 24/7.',
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />

      <main className="pt-32 min-h-screen">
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

          <ContactForm />
        </div>
      </main>
      <Footer />
    </div>
  );
}
