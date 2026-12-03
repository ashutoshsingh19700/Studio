import { Great_Vibes, Jost, Playfair_Display } from 'next/font/google';

/** Site fonts: Jost (body), Playfair Display (headings), Great Vibes (script accents). */
export const jost = Jost({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-jost',
  display: 'swap',
});

export const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  display: 'swap',
});

export const greatVibes = Great_Vibes({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-great-vibes',
  display: 'swap',
});

export const fontVars = `${jost.variable} ${playfair.variable} ${greatVibes.variable}`;
