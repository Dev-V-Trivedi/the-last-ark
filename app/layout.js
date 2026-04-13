import { Barlow_Condensed, Cinzel_Decorative, Orbitron, Rajdhani } from 'next/font/google';
import './globals.css';

const barlow = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-barlow'
});

const cinzel = Cinzel_Decorative({
  subsets: ['latin'],
  weight: ['900'],
  variable: '--font-cinzel'
});

const orbitron = Orbitron({
  subsets: ['latin'],
  weight: ['700'],
  variable: '--font-orbitron'
});

const rajdhani = Rajdhani({
  subsets: ['latin'],
  weight: ['600'],
  variable: '--font-rajdhani'
});

export const metadata = {
  title: 'The Last Ark: Survive the Sea | Official Site',
  description:
    'Command your fleet in the post-apocalyptic ocean. Explore lore, warships, advanced carrier strategy, gameplay, and the official webshop.',
  keywords: [
    'The Last Ark',
    'naval strategy game',
    'mobile war game',
    'fleet combat',
    'post apocalyptic game',
    'carrier strategy',
    'webshop'
  ],
  openGraph: {
    title: 'The Last Ark: Survive the Sea',
    description:
      'Survive the sea. Command. Conquer. Endure. Enter the cinematic world of The Last Ark.',
    type: 'website'
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${barlow.variable} ${cinzel.variable} ${orbitron.variable} ${rajdhani.variable}`}>
        {children}
      </body>
    </html>
  );
}
