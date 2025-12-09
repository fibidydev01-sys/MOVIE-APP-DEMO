// ============================================================
// BROWSE PAGE
// ============================================================

'use client';

import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { ChevronDown, X } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { MovieGrid } from '@/components/movie/MovieGrid';
import { MovieModal } from '@/components/movie/MovieModal';
import { cn } from '@/lib/utils';
import { useDiscoverMovies } from '@/hooks/useMovies';
import { MOVIE_GENRES, TV_GENRES, SORT_OPTIONS } from '@/lib/constants';
import type { MediaItem } from '@/types/movie';

export default function BrowsePage() {
  const searchParams = useSearchParams();
  const typeParam = searchParams.get('type') || 'movie';
  const genreParam = searchParams.get('genre');

  const [mediaType, setMediaType] = useState<'movie' | 'tv'>(typeParam as 'movie' | 'tv');
  const [selectedGenre, setSelectedGenre] = useState<number | null>(genreParam ? parseInt(genreParam) : null);
  const [sortBy, setSortBy] = useState('popularity.desc');

  const genres = mediaType === 'tv' ? TV_GENRES : MOVIE_GENRES;
  const { movies, isLoading, hasMore, fetchMore } = useDiscoverMovies({ sortBy, genreId: selectedGenre || undefined });

  useEffect(() => {
    const url = new URL(window.location.href);
    url.searchParams.set('type', mediaType);
    if (selectedGenre) {
      url.searchParams.set('genre', selectedGenre.toString());
    } else {
      url.searchParams.delete('genre');
    }
    window.history.replaceState({}, '', url.toString());
  }, [mediaType, selectedGenre]);

  const selectedGenreName = selectedGenre ? genres.find(g => g.id === selectedGenre)?.name : null;
  const selectedSortName = SORT_OPTIONS.find(s => s.value === sortBy)?.label || 'Most Popular';

  return (
    <div className="min-h-screen bg-[#141414]">
      <Navbar />
      <main className="px-4 md:px-12 pt-8 pb-20">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-white">{selectedGenreName || (mediaType === 'tv' ? 'TV Shows' : 'Movies')}</h1>
            <p className="text-gray-400 mt-1">Browse our collection</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 mb-8">
          <div className="flex rounded-md overflow-hidden border border-gray-700">
            <button onClick={() => setMediaType('movie')} className={cn('px-4 py-2 text-sm font-medium', mediaType === 'movie' ? 'bg-white text-black' : 'text-white hover:bg-white/10')}>Movies</button>
            <button onClick={() => setMediaType('tv')} className={cn('px-4 py-2 text-sm font-medium', mediaType === 'tv' ? 'bg-white text-black' : 'text-white hover:bg-white/10')}>TV Shows</button>
          </div>

          <div className="relative group">
            <button className="flex items-center gap-2 px-4 py-2 bg-[#333] rounded hover:bg-[#444]">
              <span className="text-sm">{selectedGenreName || 'All Genres'}</span>
              <ChevronDown className="w-4 h-4" />
            </button>
            <div className="absolute top-full left-0 mt-2 w-56 max-h-80 overflow-y-auto bg-[#1a1a1a] border border-gray-700 rounded-md z-20 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
              <button onClick={() => setSelectedGenre(null)} className={cn('w-full px-4 py-2 text-left text-sm hover:bg-white/10', !selectedGenre && 'text-[#E50914]')}>All Genres</button>
              {genres.map((genre) => (
                <button key={genre.id} onClick={() => setSelectedGenre(genre.id)} className={cn('w-full px-4 py-2 text-left text-sm hover:bg-white/10', selectedGenre === genre.id && 'text-[#E50914]')}>{genre.name}</button>
              ))}
            </div>
          </div>

          <div className="relative group">
            <button className="flex items-center gap-2 px-4 py-2 bg-[#333] rounded hover:bg-[#444]">
              <span className="text-sm">Sort: {selectedSortName}</span>
              <ChevronDown className="w-4 h-4" />
            </button>
            <div className="absolute top-full left-0 mt-2 w-48 bg-[#1a1a1a] border border-gray-700 rounded-md z-20 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
              {SORT_OPTIONS.map((option) => (
                <button key={option.value} onClick={() => setSortBy(option.value)} className={cn('w-full px-4 py-2 text-left text-sm hover:bg-white/10', sortBy === option.value && 'text-[#E50914]')}>{option.label}</button>
              ))}
            </div>
          </div>

          {(selectedGenre || sortBy !== 'popularity.desc') && (
            <button onClick={() => { setSelectedGenre(null); setSortBy('popularity.desc'); }} className="flex items-center gap-1 px-3 py-2 text-sm text-gray-400 hover:text-white"><X className="w-4 h-4" /> Clear</button>
          )}
        </div>

        <MovieGrid items={movies as MediaItem[]} isLoading={isLoading} hasMore={hasMore} onLoadMore={fetchMore} columns={6} />
      </main>
      <Footer />
      <MovieModal />
    </div>
  );
}