import { Roboto, Oswald } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const roboto = Roboto({
  weight: ['300', '400', '500', '700'],
  subsets: ['latin'],
  variable: '--font-roboto',
});

const oswald = Oswald({
  weight: ['300', '400', '600', '700'],
  subsets: ['latin'],
  variable: '--font-oswald',
});

export const metadata = {
  title: 'Dylan Reymer | Film Editor Toronto',
  description: 'Top film editor in Toronto specializing in commercial, television, and branded content. Working at North America\'s leading advertising agency. Every frame a feeling.',
  keywords: 'film editor Toronto, commercial editor, video editor, post-production, color grading, advertising agency, Dylan Reymer',
  openGraph: {
    title: 'Dylan Reymer | Film Editor Toronto',
    description: 'Top film editor crafting rhythm, mood, and meaning in every frame.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${roboto.variable} ${oswald.variable}`}>
      <body className="bg-[#0A0A0A] text-[#EDEDED] font-roboto">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}