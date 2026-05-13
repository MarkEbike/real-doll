'use client';

import { useT } from '@/lib/i18n/language-provider';
import { type Locale } from '@/lib/i18n/dictionaries';

const locales: Locale[] = ['en', 'zh', 'ja'];
const labels: Record<Locale, string> = { en: 'EN', zh: '中文', ja: '日本語' };

export default function LanguageSwitcher() {
  const { locale, setLocale } = useT();

  const cycle = () => {
    const i = locales.indexOf(locale);
    setLocale(locales[(i + 1) % locales.length]);
  };

  return (
    <button
      onClick={cycle}
      className="text-[10px] tracking-[0.15em] text-zinc-500 hover:text-gold-light transition-colors uppercase"
      title={labels[locale]}
    >
      {labels[locale]}
    </button>
  );
}
