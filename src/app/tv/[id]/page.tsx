// ============================================================
// TV SHOW DETAIL PAGE
// ============================================================

'use client';

import React, { use, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Play, Plus, Check, ThumbsUp, Share2, ChevronLeft, ChevronDown, Star, Calendar, Tv } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { CategoryRow } from '@/components/home/CategoryRow';
import { DetailSkeleton } from '@/components/common/Skeleton';
import { MatchPercentage } from '@/components/common/Rating';
import { cn, getBackdropUrl, getPosterUrl, getProfileUrl, formatNumber } from '@/lib/utils';
import { useTVShowDetail } from '@/hooks/useTVShows';
import { useNetflixStore } from '@/stores/netflixStore';
import type { MediaItem } from '@/types/movie';

export default function TVShowDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const showId = parseInt(id);
  const { show, isLoading, error } = useTVShowDetail(showId);
  const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useNetflixStore();
  const [selectedSeason, setSelectedSeason] = useState(1);

  const inWatchlist = show ? isInWatchlist(show.id) : false;

  const handleWatchlistToggle = () => {
    if (!show) return;
    const item: MediaItem = { ...show, media_type: 'tv', title: show.name, release_date: show.first_air_date, original_title: show.name } as MediaItem;
    if (inWatchlist) {
      removeFromWatchlist(show.id);
    } else {
      addToWatchlist(item);
    }
  };

  if (isLoading) return <DetailSkeleton />;
  if (error || !show) return <div className="min-h-screen bg-[#141414] flex items-center justify-center"><p className="text-white text-xl">TV Show not found</p></div>;

  const cast = show.credits?.cast?.slice(0, 12);
  const creators = show.created_by?.slice(0, 3);
  const currentSeason = show.seasons?.find(s => s.season_number === selectedSeason);

  return (
    <div className="min-h-screen bg-[#141414]">
      <Navbar />

      <div className="relative h-[70vh] md:h-[80vh]">
        <Image src={getBackdropUrl(show.backdrop_path, 'original')} alt={show.name} fill priority className="object-cover object-top" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#141414] via-transparent to-transparent" />
        <Link href="/" className="absolute top-20 left-4 md:left-12 z-10 flex items-center gap-2 text-white/80 hover:text-white"><ChevronLeft className="w-6 h-6" /> Back</Link>
      </div>

      <div className="relative -mt-[40vh] px-4 md:px-12 pb-20">
        <div className="flex flex-col md:flex-row gap-8">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="flex-shrink-0 hidden md:block">
            <div className="relative w-72 aspect-[2/3] rounded-lg overflow-hidden shadow-2xl">
              <Image src={getPosterUrl(show.poster_path, 'large')} alt={show.name} fill className="object-cover" sizes="288px" />
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="flex-1">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">{show.name}</h1>
            {show.tagline && <p className="text-lg text-gray-400 italic mb-4">&ldquo;{show.tagline}&rdquo;</p>}

            <div className="flex flex-wrap items-center gap-4 mb-6">
              <MatchPercentage rating={show.vote_average} className="text-lg" />
              <span className="text-gray-400">{new Date(show.first_air_date).getFullYear()}</span>
              <span className="text-gray-400">{show.number_of_seasons} Season{show.number_of_seasons > 1 ? 's' : ''}</span>
              <span className="text-gray-400">{show.number_of_episodes} Episodes</span>
              <span className="px-2 py-0.5 border border-gray-500 text-sm text-gray-400 rounded">HD</span>
            </div>

            <div className="flex flex-wrap gap-2 mb-6">
              {show.genres?.map(genre => (
                <Link key={genre.id} href={`/browse?type=tv&genre=${genre.id}`} className="px-3 py-1 bg-white/10 hover:bg-white/20 rounded-full text-sm text-gray-300 transition-colors">{genre.name}</Link>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 mb-8">
              <button className="flex items-center gap-2 bg-white hover:bg-white/90 text-black font-semibold px-8 py-3 rounded"><Play className="w-6 h-6 fill-black" /> Play</button>
              <button onClick={handleWatchlistToggle} className="flex items-center gap-2 bg-gray-500/50 hover:bg-gray-500/70 text-white font-semibold px-6 py-3 rounded">
                {inWatchlist ? <><Check className="w-5 h-5" /> In My List</> : <><Plus className="w-5 h-5" /> My List</>}
              </button>
              <button className="w-12 h-12 rounded-full border-2 border-white/50 flex items-center justify-center hover:border-white"><ThumbsUp className="w-5 h-5" /></button>
              <button className="w-12 h-12 rounded-full border-2 border-white/50 flex items-center justify-center hover:border-white"><Share2 className="w-5 h-5" /></button>
            </div>

            <p className="text-lg text-gray-300 leading-relaxed mb-8 max-w-3xl">{show.overview}</p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
              {creators && creators.length > 0 && <div><p className="text-gray-500 text-sm mb-1">Created By</p><p className="text-white">{creators.map(c => c.name).join(', ')}</p></div>}
              {show.networks && show.networks.length > 0 && <div><p className="text-gray-500 text-sm mb-1">Network</p><p className="text-white">{show.networks.map(n => n.name).join(', ')}</p></div>}
              <div><p className="text-gray-500 text-sm mb-1">Status</p><p className="text-white">{show.status}</p></div>
              <div><p className="text-gray-500 text-sm mb-1">Type</p><p className="text-white">{show.type}</p></div>
            </div>

            <div className="flex flex-wrap gap-6 text-sm text-gray-400">
              <span className="flex items-center gap-2"><Star className="w-4 h-4 text-yellow-500" /> {show.vote_average.toFixed(1)} ({formatNumber(show.vote_count)} votes)</span>
              <span className="flex items-center gap-2"><Calendar className="w-4 h-4" /> {new Date(show.first_air_date).toLocaleDateString()}</span>
              <span className="flex items-center gap-2"><Tv className="w-4 h-4" /> {show.episode_run_time?.[0] || '~45'} min/ep</span>
            </div>
          </motion.div>
        </div>

        {show.seasons && show.seasons.length > 0 && (
          <section className="mt-12">
            <div className="flex items-center gap-4 mb-4">
              <h2 className="text-2xl font-semibold text-white">Episodes</h2>
              <div className="relative group">
                <button className="flex items-center gap-2 px-4 py-2 bg-[#333] rounded hover:bg-[#444]">
                  Season {selectedSeason} <ChevronDown className="w-4 h-4" />
                </button>
                <div className="absolute top-full left-0 mt-2 w-48 max-h-60 overflow-y-auto bg-[#1a1a1a] border border-gray-700 rounded-md z-20 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                  {show.seasons.filter(s => s.season_number > 0).map(season => (
                    <button key={season.id} onClick={() => setSelectedSeason(season.season_number)} className={cn('w-full px-4 py-2 text-left text-sm hover:bg-white/10', selectedSeason === season.season_number && 'text-[#E50914]')}>
                      Season {season.season_number} ({season.episode_count} eps)
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {currentSeason && (
              <div className="bg-[#1a1a1a] rounded-lg p-4">
                <div className="flex gap-4">
                  <div className="relative w-32 aspect-[2/3] rounded overflow-hidden bg-zinc-800 flex-shrink-0">
                    <Image src={getPosterUrl(currentSeason.poster_path || null)} alt={`Season ${selectedSeason}`} fill className="object-cover" sizes="128px" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">Season {selectedSeason}</h3>
                    <p className="text-sm text-gray-400 mt-1">{currentSeason.episode_count} Episodes</p>
                    <p className="text-gray-400 mt-2 line-clamp-3">{currentSeason.overview || 'No overview available.'}</p>
                  </div>
                </div>
              </div>
            )}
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

        {show.similar?.results && show.similar.results.length > 0 && (
          <section className="mt-12 -mx-4 md:-mx-12"><CategoryRow title="More Like This" items={show.similar.results as MediaItem[]} /></section>
        )}
      </div>

      <Footer />
    </div>
  );
}