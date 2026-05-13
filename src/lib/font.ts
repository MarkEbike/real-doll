import { Cinzel } from 'next/font/google';

export const cinzel = Cinzel({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-cinzel',
});

export const cinzelClassName = cinzel.className;
