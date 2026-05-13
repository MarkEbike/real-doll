'use client';

import { useState } from 'react';
import { cinzel } from '@/lib/font';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useCart } from '@/lib/cart-context';
import Link from 'next/link';


export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: '', email: '', phone: '',
    address: '', city: '', country: 'US', zip: '',
  });
  const [orderPlaced, setOrderPlaced] = useState(false);

  const updateField = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
    } else {
      setOrderPlaced(true);
      clearCart();
    }
  };

  if (orderPlaced) {
    return (
      <>
        <Header />
        <main className="pt-24 min-h-screen">
          <div className="max-w-2xl mx-auto px-6 py-20 text-center">
            <div className="w-20 h-20 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center mx-auto mb-6">
                  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="text-gold-light"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
            <h1 className={`${cinzel.className} text-3xl gold-text mb-4`}>Order Confirmed</h1>
            <p className="text-sm text-zinc-400 mb-2">Thank you for your order.</p>
            <p className="text-xs text-zinc-600 mb-8">You will receive a confirmation email shortly with tracking details.</p>
            <Link
              href="/showroom"
              className={`${cinzel.className} inline-block px-8 py-3 text-xs tracking-[0.3em] uppercase border border-gold/40 text-gold-light hover:bg-gold/10 transition-all`}
            >
              Continue Shopping
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  if (items.length === 0) {
    return (
      <>
        <Header />
        <main className="pt-24 min-h-screen">
          <div className="max-w-2xl mx-auto px-6 py-20 text-center">
            <p className="text-zinc-400 mb-2">Your cart is empty</p>
            <Link href="/showroom" className="text-xs text-gold-light hover:text-gold transition-colors">Browse Products →</Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="pt-24 min-h-screen">
        <div className="max-w-4xl mx-auto px-6 py-12">
          <div className="text-center mb-12">
            <p className="text-[10px] tracking-[0.4em] text-zinc-500 uppercase mb-4">Secure Checkout</p>
            <h1 className={`${cinzel.className} text-3xl md:text-4xl gold-text mb-2`}>
              {step === 1 ? 'Shipping Information' : 'Review & Confirm'}
            </h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Form */}
            <div className="md:col-span-2">
              <form onSubmit={handleSubmit} className="glass p-6 space-y-4">
                {step === 1 ? (
                  <>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] tracking-[0.2em] text-zinc-500 uppercase mb-1">Full Name</label>
                        <input value={form.name} onChange={updateField('name')} required className="w-full px-4 py-3 bg-black/50 border border-white/10 text-sm text-white placeholder-zinc-600 focus:border-gold/40 focus:outline-none transition-colors" />
                      </div>
                      <div>
                        <label className="block text-[10px] tracking-[0.2em] text-zinc-500 uppercase mb-1">Email</label>
                        <input type="email" value={form.email} onChange={updateField('email')} required className="w-full px-4 py-3 bg-black/50 border border-white/10 text-sm text-white placeholder-zinc-600 focus:border-gold/40 focus:outline-none transition-colors" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[10px] tracking-[0.2em] text-zinc-500 uppercase mb-1">Phone</label>
                      <input value={form.phone} onChange={updateField('phone')} className="w-full px-4 py-3 bg-black/50 border border-white/10 text-sm text-white placeholder-zinc-600 focus:border-gold/40 focus:outline-none transition-colors" />
                    </div>
                    <div>
                      <label className="block text-[10px] tracking-[0.2em] text-zinc-500 uppercase mb-1">Address</label>
                      <input value={form.address} onChange={updateField('address')} required className="w-full px-4 py-3 bg-black/50 border border-white/10 text-sm text-white placeholder-zinc-600 focus:border-gold/40 focus:outline-none transition-colors" />
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="col-span-1">
                        <label className="block text-[10px] tracking-[0.2em] text-zinc-500 uppercase mb-1">Country</label>
                        <select value={form.country} onChange={updateField('country')} className="w-full px-4 py-3 bg-black/50 border border-white/10 text-sm text-zinc-400 focus:border-gold/40 focus:outline-none transition-colors">
                          <option value="US">United States</option>
                          <option value="CA">Canada</option>
                          <option value="GB">United Kingdom</option>
                          <option value="AU">Australia</option>
                          <option value="DE">Germany</option>
                          <option value="FR">France</option>
                          <option value="JP">Japan</option>
                          <option value="CN">China</option>
                          <option value="SG">Singapore</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] tracking-[0.2em] text-zinc-500 uppercase mb-1">City</label>
                        <input value={form.city} onChange={updateField('city')} required className="w-full px-4 py-3 bg-black/50 border border-white/10 text-sm text-white placeholder-zinc-600 focus:border-gold/40 focus:outline-none transition-colors" />
                      </div>
                      <div>
                        <label className="block text-[10px] tracking-[0.2em] text-zinc-500 uppercase mb-1">Zip Code</label>
                        <input value={form.zip} onChange={updateField('zip')} className="w-full px-4 py-3 bg-black/50 border border-white/10 text-sm text-white placeholder-zinc-600 focus:border-gold/40 focus:outline-none transition-colors" />
                      </div>
                    </div>
                    <button type="submit" className={`${cinzel.className} w-full py-3.5 text-xs tracking-[0.3em] uppercase border border-gold/40 text-gold-light hover:bg-gold/10 transition-all`}>
                      Continue to Review
                    </button>
                  </>
                ) : (
                  <>
                    <div className="space-y-3">
                      <h3 className={`${cinzel.className} text-sm gold-text mb-4`}>Order Summary</h3>
                      {items.map((item) => (
                        <div key={item.slug} className="flex items-center justify-between py-2 border-b border-white/5">
                          <div>
                            <p className="text-xs text-white">{item.name} <span className="text-zinc-500">×{item.quantity}</span></p>
                            <p className="text-[10px] text-zinc-600">{item.material}</p>
                          </div>
                          <p className={`${cinzel.className} text-sm gold-text`}>${(item.price * item.quantity).toLocaleString()}</p>
                        </div>
                      ))}
                    </div>

                    <div className="py-3 border-t border-white/10">
                      <div className="flex justify-between">
                        <span className="text-sm text-zinc-400">Total</span>
                        <p className={`${cinzel.className} text-xl gold-text`}>${subtotal.toLocaleString()}</p>
                      </div>
                    </div>

                    <p className="text-[10px] text-zinc-600 text-center">
                      Discreet shipping worldwide. All transactions encrypted.
                    </p>

                    <div className="flex gap-3">
                      <button type="button" onClick={() => setStep(1)} className="flex-1 py-3 text-[10px] tracking-[0.25em] uppercase text-zinc-400 hover:text-white border border-white/10 transition-colors">
                        ← Back
                      </button>
                      <button type="submit" className={`${cinzel.className} flex-1 py-3.5 text-xs tracking-[0.3em] uppercase border border-gold/40 text-gold-light hover:bg-gold/10 transition-all`}>
                        Place Order
                      </button>
                    </div>
                  </>
                )}
              </form>
            </div>

            {/* Sidebar */}
            <div className="glass p-6 h-fit">
              <h3 className={`${cinzel.className} text-xs gold-text mb-4 uppercase tracking-[0.2em]`}>Secure Checkout</h3>
              <div className="space-y-3 text-xs text-zinc-500">
                <div className="flex items-center gap-2">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gold-light shrink-0"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                  <span>256-bit SSL Encrypted</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gold-light shrink-0"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>
                  <span>Discreet Packaging</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gold-light shrink-0"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
                  <span>Worldwide Shipping</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
