// ============================================================
// MY LIST PAGE (WATCHLIST)
// ============================================================

'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Play, LayoutGrid, List, Star, Clock } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { MovieModal } from '@/components/movie/MovieModal';
import { cn, getPosterUrl, formatRating } from '@/lib/utils';
import { useNetflixStore } from '@/stores/netflixStore';
import type { WatchlistItem, MediaItem } from '@/types/movie';

export default function MyListPage() {
  const { watchlist, removeFromWatchlist, openModal, history, clearHistory, removeFromHistory } = useNetflixStore();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [activeTab, setActiveTab] = useState<'watchlist' | 'history'>('watchlist');

  const openItemModal = (item: WatchlistItem) => {
    openModal({
      id: item.id,
      media_type: item.media_type,
      title: item.title,
      name: item.title,
      poster_path: item.poster_path,
      backdrop_path: item.backdrop_path,
      vote_average: item.vote_average,
      vote_count: 0,
      popularity: 0,
      overview: '',
      genre_ids: [],
      original_language: 'en',
      adult: false,
      release_date: '',
      first_air_date: '',
      original_title: item.title,
      original_name: item.title,
      video: false,
      origin_country: []
    } as MediaItem);
  };

  const formatDate = (ts: number) => new Date(ts).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

  const currentItems = activeTab === 'watchlist' ? watchlist : history;

  return (
    <div className="min-h-screen bg-[#141414]">
      <Navbar />
      <main className="px-4 md:px-12 pt-8 pb-20">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-white">My List</h1>
            <p className="text-gray-400 mt-1">{watchlist.length} titles saved</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex rounded-md overflow-hidden border border-gray-700">
              <button onClick={() => setActiveTab('watchlist')} className={cn('px-4 py-2 text-sm font-medium', activeTab === 'watchlist' ? 'bg-white text-black' : 'text-white hover:bg-white/10')}>Watchlist</button>
              <button onClick={() => setActiveTab('history')} className={cn('px-4 py-2 text-sm font-medium', activeTab === 'history' ? 'bg-white text-black' : 'text-white hover:bg-white/10')}>History</button>
            </div>
            <div className="flex border border-gray-700 rounded-md overflow-hidden">
              <button onClick={() => setViewMode('grid')} className={cn('p-2', viewMode === 'grid' ? 'bg-white text-black' : 'text-white hover:bg-white/10')}><LayoutGrid className="w-5 h-5" /></button>
              <button onClick={() => setViewMode('list')} className={cn('p-2', viewMode === 'list' ? 'bg-white text-black' : 'text-white hover:bg-white/10')}><List className="w-5 h-5" /></button>
            </div>
            {activeTab === 'history' && history.length > 0 && <button onClick={clearHistory} className="px-3 py-2 text-sm text-red-500 hover:text-red-400">Clear History</button>}
          </div>
        </div>

        {currentItems.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-[#333] flex items-center justify-center"><Clock className="w-12 h-12 text-gray-500" /></div>
            <h2 className="text-2xl font-semibold text-white mb-2">{activeTab === 'watchlist' ? 'Your list is empty' : 'No watch history'}</h2>
            <p className="text-gray-400">{activeTab === 'watchlist' ? 'Add movies and shows to watch later' : 'Start watching to build your history'}</p>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            <AnimatePresence>
              {currentItems.map((item, i) => (
                <motion.div key={item.id} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ delay: i * 0.03 }} className="relative group">
                  <div onClick={() => openItemModal(item as WatchlistItem)} className="cursor-pointer">
                    <div className="relative aspect-[2/3] rounded-md overflow-hidden bg-zinc-900">
                      <Image src={getPosterUrl(item.poster_path)} alt={item.title} fill className="object-cover" sizes="200px" />
                      {'progress' in item && item.progress > 0 && <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-700"><div className="h-full bg-red-600" style={{ width: `${item.progress}%` }} /></div>}
                    </div>
                    <h3 className="text-sm font-medium text-white mt-2 line-clamp-1">{item.title}</h3>
                    <div className="flex items-center gap-2 text-xs text-gray-400 mt-1">
                      <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                      {formatRating(item.vote_average)}
                    </div>
                  </div>
                  <button
                    onClick={() => activeTab === 'watchlist' ? removeFromWatchlist(item.id) : removeFromHistory(item.id)}
                    className="absolute top-2 right-2 p-1.5 rounded-full bg-black/70 text-white opacity-0 group-hover:opacity-100 hover:bg-red-600 transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="space-y-3">
            <AnimatePresence>
              {currentItems.map((item, i) => (
                <motion.div key={item.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} transition={{ delay: i * 0.03 }} className="flex items-center gap-4 p-3 bg-[#1a1a1a] rounded-lg group hover:bg-[#222]">
                  <div className="relative w-16 h-24 flex-shrink-0 rounded overflow-hidden bg-zinc-900">
                    <Image src={getPosterUrl(item.poster_path, 'small')} alt={item.title} fill className="object-cover" sizes="64px" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-white">{item.title}</h3>
                    <div className="flex items-center gap-3 text-sm text-gray-400 mt-1">
                      <span className="flex items-center gap-1">
                        <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                        {formatRating(item.vote_average)}
                      </span>
                      <span className="uppercase text-xs px-1.5 py-0.5 bg-gray-700 rounded">{item.media_type}</span>
                      <span>{formatDate('addedAt' in item ? item.addedAt : item.lastWatched)}</span>
                    </div>
                    {'progress' in item && item.progress > 0 && <div className="mt-2 h-1 w-32 bg-gray-700 rounded-full"><div className="h-full bg-red-600 rounded-full" style={{ width: `${item.progress}%` }} /></div>}
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="p-2 rounded-full bg-white text-black hover:bg-white/90"><Play className="w-5 h-5 fill-black" /></button>
                    <button
                      onClick={() => activeTab === 'watchlist' ? removeFromWatchlist(item.id) : removeFromHistory(item.id)}
                      className="p-2 rounded-full bg-white/10 text-white opacity-0 group-hover:opacity-100 hover:bg-red-600 transition-all"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </main>
      <Footer />
      <MovieModal />
    </div>
  );
}