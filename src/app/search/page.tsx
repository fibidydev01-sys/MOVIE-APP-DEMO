// ============================================================
// SEARCH PAGE
// ============================================================

'use client';

import React, { useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Search as SearchIcon, X, Clock, TrendingUp } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { MovieGrid } from '@/components/movie/MovieGrid';
import { MovieCard } from '@/components/movie/MovieCard';
import { MovieModal } from '@/components/movie/MovieModal';
import { MovieGridSkeleton } from '@/components/common/Skeleton';
import { useSearch, useTrending } from '@/hooks/useSearch';
import { useNetflixStore } from '@/stores/netflixStore';
import type { MediaItem } from '@/types/movie';

export default function SearchPage() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const { query, setQuery, results, isLoading, hasMore, fetchMore, totalResults } = useSearch();
  const { items: trendingItems, isLoading: trendingLoading } = useTrending('day');
  const { recentSearches, removeRecentSearch, clearRecentSearches } = useNetflixStore();

  useEffect(() => { if (initialQuery) setQuery(initialQuery); }, [initialQuery, setQuery]);

  useEffect(() => {
    if (query) {
      const url = new URL(window.location.href);
      url.searchParams.set('q', query);
      window.history.replaceState({}, '', url.toString());
    }
  }, [query]);

  return (
    <div className="min-h-screen bg-[#141414]">
      <Navbar />
      <main className="px-4 md:px-12 pt-8 pb-20">
        <div className="max-w-2xl mx-auto mb-12">
          <div className="relative">
            <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400" />
            <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search for movies, TV shows..." className="w-full pl-14 pr-12 py-4 bg-[#333] border border-gray-700 rounded-lg text-white text-lg placeholder:text-gray-500 focus:outline-none focus:border-white" autoFocus />
            {query && <button onClick={() => setQuery('')} className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-white/10 rounded"><X className="w-5 h-5 text-gray-400" /></button>}
          </div>
        </div>

        {!query && (
          <div className="space-y-12">
            {recentSearches.length > 0 && (
              <section>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold text-white flex items-center gap-2"><Clock className="w-5 h-5 text-gray-400" /> Recent Searches</h2>
                  <button onClick={clearRecentSearches} className="text-sm text-gray-400 hover:text-white">Clear All</button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {recentSearches.map((s) => (
                    <button key={s} onClick={() => setQuery(s)} className="group flex items-center gap-2 px-4 py-2 bg-[#333] rounded-full hover:bg-[#444]">
                      <span className="text-sm text-gray-300">{s}</span>
                      <X onClick={(e) => { e.stopPropagation(); removeRecentSearch(s); }} className="w-4 h-4 text-gray-500 hover:text-white opacity-0 group-hover:opacity-100" />
                    </button>
                  ))}
                </div>
              </section>
            )}
            <section>
              <h2 className="text-xl font-semibold text-white flex items-center gap-2 mb-4"><TrendingUp className="w-5 h-5 text-[#E50914]" /> Trending Today</h2>
              {trendingLoading ? <MovieGridSkeleton count={10} /> : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {trendingItems.slice(0, 10).map((item, i) => <motion.div key={item.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}><MovieCard item={item as MediaItem} /></motion.div>)}
                </div>
              )}
            </section>
          </div>
        )}

        {query && (
          <div>
            <div className="mb-6">
              {isLoading && results.length === 0 ? (
                <div className="h-8 w-64 bg-white/10 rounded skeleton" />
              ) : results.length > 0 ? (
                <h2 className="text-xl text-gray-300">Found <span className="text-white font-semibold">{totalResults.toLocaleString()}</span> results for &ldquo;{query}&rdquo;</h2>
              ) : (
                <div className="text-center py-12">
                  <h2 className="text-2xl font-semibold text-white mb-2">No results found</h2>
                  <p className="text-gray-400">Try searching for something else</p>
                </div>
              )}
            </div>
            {results.length > 0 && <MovieGrid items={results as MediaItem[]} isLoading={isLoading} hasMore={hasMore} onLoadMore={fetchMore} columns={6} />}
          </div>
        )}
      </main>
      <Footer />
      <MovieModal />
    </div>
  );
}