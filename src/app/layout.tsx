// ============================================================
// ROOT LAYOUT
// ============================================================

import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Netflix Clone | Watch Movies & TV Shows',
  description: 'Watch unlimited movies and TV shows online. Stream anywhere, anytime.',
  keywords: ['movies', 'tv shows', 'streaming', 'netflix', 'watch online'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-[#141414] text-white antialiased`}>
        {children}
      </body>
    </html>
  );
}