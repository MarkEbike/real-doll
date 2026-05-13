'use client';

import { useState, useEffect } from 'react';
import { cinzel } from '@/lib/font';


export default function AgeGate({ onEnter }: { onEnter: () => void }) {
  const [verified, setVerified] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);

  const handleEnter = () => {
    setFadeOut(true);
    setTimeout(() => {
      setVerified(true);
      onEnter();
    }, 600);
  };

  if (verified) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] flex items-center justify-center bg-black transition-opacity duration-600 ${
        fadeOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="text-center px-6">
        {/* Pulsating Logo */}
        <div className="mb-12 animate-pulse-glow">
          <h1
            className={`${cinzel.className} text-4xl md:text-6xl gold-text tracking-[0.3em]`}
          >
            REAL-DOLL
          </h1>
        </div>

        <p className="text-xs tracking-[0.25em] text-zinc-500 mb-2 uppercase">
          Age Verification Required
        </p>
        <div className="luxury-divider w-32 mx-auto mb-8" />

        <p className="text-sm text-zinc-400 mb-10 max-w-md mx-auto leading-relaxed">
          This website contains age-restricted content intended for adults.
          Please confirm you are 18 years of age or older to continue.
        </p>

        <button
          onClick={handleEnter}
          className={`
            ${cinzel.className}
            px-12 py-3.5 text-sm tracking-[0.3em] uppercase
            border border-gold/30 text-gold-light
            transition-all duration-500
            hover:bg-gold/10 hover:border-gold/60 hover:shadow-[0_0_40px_rgba(201,168,76,0.15)]
            relative overflow-hidden
          `}
        >
          <span className="relative z-10">Enter</span>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gold/5 to-transparent -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
        </button>

        <p className="mt-6 text-[10px] tracking-[0.2em] text-zinc-600">
          © 2025 REAL-DOLL. ALL RIGHTS RESERVED.
        </p>
      </div>
    </div>
  );
}
