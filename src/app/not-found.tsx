// ============================================================
// 404 NOT FOUND PAGE
// ============================================================

import Link from 'next/link';
import { Home, Search } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#141414] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <h1 className="text-[120px] md:text-[180px] font-bold text-[#E50914] leading-none">404</h1>
        <h2 className="text-2xl md:text-3xl font-semibold text-white mt-4 mb-2">Lost your way?</h2>
        <p className="text-gray-400 mb-8">Sorry, we can&apos;t find that page. You&apos;ll find lots to explore on the home page.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/" className="flex items-center justify-center gap-2 bg-white hover:bg-white/90 text-black font-semibold px-6 py-3 rounded transition-colors">
            <Home className="w-5 h-5" /> Netflix Home
          </Link>
          <Link href="/search" className="flex items-center justify-center gap-2 bg-gray-700 hover:bg-gray-600 text-white font-semibold px-6 py-3 rounded transition-colors">
            <Search className="w-5 h-5" /> Search
          </Link>
        </div>
        <div className="mt-8 p-4 bg-[#333] rounded-lg inline-block">
          <p className="text-gray-500 text-sm">Error Code: <span className="text-white">NSES-404</span></p>
        </div>
      </div>
    </div>
  );
}