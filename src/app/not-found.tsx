'use client';

import Link from 'next/link';
import { cinzel } from '@/lib/font';
import { useEffect, useState } from 'react';


export default function NotFound() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-6">
      <div className="text-center max-w-lg">
        <div className={`${cinzel.className} text-8xl gold-text mb-4 tracking-[0.2em]`}>404</div>
        <div className="luxury-divider w-24 mx-auto mb-8"></div>
        <h1 className={`${cinzel.className} text-xl tracking-[0.15em] mb-6`}>
          THIS PAGE DOES NOT EXIST
        </h1>
        <p className="text-sm text-zinc-400 mb-10 leading-relaxed">
          The page you are looking for may have been moved, deleted, or never existed.
          Return to the showroom to explore our collection.
        </p>
        <Link
          href="/"
          className="inline-block px-10 py-3 text-xs tracking-[0.3em] uppercase border border-gold/30 text-gold-light hover:bg-gold/10 transition-all duration-500"
        >
          RETURN HOME
        </Link>
      </div>
      <div className="fixed bottom-8 text-center">
        <p className="text-[10px] tracking-[0.2em] text-zinc-700">
          REAL-DOLL &middot; Beyond Flesh. Designed by You.
        </p>
      </div>
    </div>
  );
}
