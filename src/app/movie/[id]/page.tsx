// ============================================================
// MOVIE DETAIL PAGE
// ============================================================

'use client';

import React, { use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Play, Plus, Check, ThumbsUp, Share2, ChevronLeft, Star, Calendar, Globe } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { CategoryRow } from '@/components/home/CategoryRow';
import { VideoThumbnail } from '@/components/movie/VideoPlayer';
import { DetailSkeleton } from '@/components/common/Skeleton';
import { MatchPercentage } from '@/components/common/Rating';
import { getBackdropUrl, getPosterUrl, getProfileUrl, formatRuntime, formatCurrency, formatNumber } from '@/lib/utils';
import { useMovieDetail } from '@/hooks/useMovies';
import { useNetflixStore } from '@/stores/netflixStore';
import type { MediaItem } from '@/types/movie';

export default function MovieDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const movieId = parseInt(id);
  const { movie, isLoading, error } = useMovieDetail(movieId);
  const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useNetflixStore();

  const inWatchlist = movie ? isInWatchlist(movie.id) : false;

  const handleWatchlistToggle = () => {
    if (!movie) return;
    const item: MediaItem = { ...movie, media_type: 'movie', name: movie.title, first_air_date: '', original_name: movie.title, origin_country: [] } as MediaItem;
    if (inWatchlist) {
      removeFromWatchlist(movie.id);
    } else {
      addToWatchlist(item);
    }
  };

  if (isLoading) return <DetailSkeleton />;
  if (error || !movie) return <div className="min-h-screen bg-[#141414] flex items-center justify-center"><p className="text-white text-xl">Movie not found</p></div>;

  const trailer = movie.videos?.results?.find(v => v.type === 'Trailer' && v.site === 'YouTube');
  const director = movie.credits?.crew?.find(c => c.job === 'Director');
  const writers = movie.credits?.crew?.filter(c => c.department === 'Writing').slice(0, 3);
  const cast = movie.credits?.cast?.slice(0, 12);

  return (
    <div className="min-h-screen bg-[#141414]">
      <Navbar />

      <div className="relative h-[70vh] md:h-[80vh]">
        <Image src={getBackdropUrl(movie.backdrop_path, 'original')} alt={movie.title} fill priority className="object-cover object-top" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#141414] via-transparent to-transparent" />

        <Link href="/" className="absolute top-20 left-4 md:left-12 z-10 flex items-center gap-2 text-white/80 hover:text-white transition-colors">
          <ChevronLeft className="w-6 h-6" /> Back
        </Link>
      </div>

      <div className="relative -mt-[40vh] px-4 md:px-12 pb-20">
        <div className="flex flex-col md:flex-row gap-8">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="flex-shrink-0 hidden md:block">
            <div className="relative w-72 aspect-[2/3] rounded-lg overflow-hidden shadow-2xl">
              <Image src={getPosterUrl(movie.poster_path, 'large')} alt={movie.title} fill className="object-cover" sizes="288px" />
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="flex-1">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">{movie.title}</h1>

            {movie.tagline && <p className="text-lg text-gray-400 italic mb-4">&ldquo;{movie.tagline}&rdquo;</p>}

            <div className="flex flex-wrap items-center gap-4 mb-6">
              <MatchPercentage rating={movie.vote_average} className="text-lg" />
              <span className="text-gray-400">{new Date(movie.release_date).getFullYear()}</span>
              <span className="text-gray-400">{formatRuntime(movie.runtime)}</span>
              <span className="px-2 py-0.5 border border-gray-500 text-sm text-gray-400 rounded">HD</span>
              {movie.adult && <span className="px-2 py-0.5 bg-red-600 text-white text-sm rounded">18+</span>}
            </div>

            <div className="flex flex-wrap gap-2 mb-6">
              {movie.genres?.map(genre => (
                <Link key={genre.id} href={`/browse?genre=${genre.id}`} className="px-3 py-1 bg-white/10 hover:bg-white/20 rounded-full text-sm text-gray-300 transition-colors">{genre.name}</Link>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 mb-8">
              <button className="flex items-center gap-2 bg-white hover:bg-white/90 text-black font-semibold px-8 py-3 rounded transition-colors">
                <Play className="w-6 h-6 fill-black" /> Play
              </button>
              <button onClick={handleWatchlistToggle} className="flex items-center gap-2 bg-gray-500/50 hover:bg-gray-500/70 text-white font-semibold px-6 py-3 rounded transition-colors">
                {inWatchlist ? <><Check className="w-5 h-5" /> In My List</> : <><Plus className="w-5 h-5" /> My List</>}
              </button>
              <button className="w-12 h-12 rounded-full border-2 border-white/50 flex items-center justify-center hover:border-white transition-colors">
                <ThumbsUp className="w-5 h-5" />
              </button>
              <button className="w-12 h-12 rounded-full border-2 border-white/50 flex items-center justify-center hover:border-white transition-colors">
                <Share2 className="w-5 h-5" />
              </button>
            </div>

            <p className="text-lg text-gray-300 leading-relaxed mb-8 max-w-3xl">{movie.overview}</p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
              {director && <div><p className="text-gray-500 text-sm mb-1">Director</p><p className="text-white">{director.name}</p></div>}
              {writers && writers.length > 0 && <div><p className="text-gray-500 text-sm mb-1">Writers</p><p className="text-white">{writers.map(w => w.name).join(', ')}</p></div>}
              {movie.budget > 0 && <div><p className="text-gray-500 text-sm mb-1">Budget</p><p className="text-white">{formatCurrency(movie.budget)}</p></div>}
              {movie.revenue > 0 && <div><p className="text-gray-500 text-sm mb-1">Revenue</p><p className="text-white">{formatCurrency(movie.revenue)}</p></div>}
            </div>

            <div className="flex flex-wrap gap-6 text-sm text-gray-400">
              <span className="flex items-center gap-2"><Star className="w-4 h-4 text-yellow-500" /> {movie.vote_average.toFixed(1)} ({formatNumber(movie.vote_count)} votes)</span>
              <span className="flex items-center gap-2"><Globe className="w-4 h-4" /> {movie.original_language.toUpperCase()}</span>
              <span className="flex items-center gap-2"><Calendar className="w-4 h-4" /> {new Date(movie.release_date).toLocaleDateString()}</span>
            </div>
          </motion.div>
        </div>

        {trailer && (
          <section className="mt-12">
            <h2 className="text-2xl font-semibold text-white mb-4">Trailer</h2>
            <div className="max-w-3xl"><VideoThumbnail videoKey={trailer.key} title={trailer.name} className="w-full rounded-lg overflow-hidden" /></div>
          </section>
        )}

        {cast && cast.length > 0 && (
          <section className="mt-12">
            <h2 className="text-2xl font-semibold text-white mb-4">Cast</h2>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
              {cast.map(person => (
                <div key={person.id} className="text-center">
                  <div className="relative aspect-square rounded-full overflow-hidden bg-zinc-800 mb-2 mx-auto w-20 h-20">
                    <Image src={getProfileUrl(person.profile_path)} alt={person.name} fill className="object-cover" sizes="80px" />
                  </div>
                  <p className="text-sm text-white font-medium line-clamp-1">{person.name}</p>
                  <p className="text-xs text-gray-500 line-clamp-1">{person.character}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {movie.similar?.results && movie.similar.results.length > 0 && (
          <section className="mt-12 -mx-4 md:-mx-12">
            <CategoryRow title="More Like This" items={movie.similar.results as MediaItem[]} />
          </section>
        )}

        {movie.recommendations?.results && movie.recommendations.results.length > 0 && (
          <section className="-mx-4 md:-mx-12">
            <CategoryRow title="Recommended For You" items={movie.recommendations.results as MediaItem[]} />
          </section>
        )}
      </div>

      <Footer />
    </div>
  );
}