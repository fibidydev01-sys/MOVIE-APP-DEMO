// ============================================================
// GLOBAL ERROR BOUNDARY
// ============================================================

'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { RefreshCw, Home, AlertTriangle } from 'lucide-react';

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error('Application Error:', error);
  }, [error]);

  return (
    <div className="min-h-screen bg-[#141414] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-red-600/20 flex items-center justify-center">
          <AlertTriangle className="w-10 h-10 text-red-500" />
        </div>
        <h1 className="text-3xl font-bold text-white mb-2">Something went wrong!</h1>
        <p className="text-gray-400 mb-8">We&apos;re having trouble loading this page. Please try again or go back home.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button onClick={() => reset()} className="flex items-center justify-center gap-2 bg-[#E50914] hover:bg-[#f6121d] text-white font-semibold px-6 py-3 rounded transition-colors">
            <RefreshCw className="w-5 h-5" /> Try Again
          </button>
          <Link href="/" className="flex items-center justify-center gap-2 bg-gray-700 hover:bg-gray-600 text-white font-semibold px-6 py-3 rounded transition-colors">
            <Home className="w-5 h-5" /> Go Home
          </Link>
        </div>
        {error.digest && (
          <div className="mt-8 p-4 bg-[#333] rounded-lg inline-block">
            <p className="text-gray-500 text-sm">Error ID: <span className="text-white font-mono">{error.digest}</span></p>
          </div>
        )}
      </div>
    </div>
  );
}