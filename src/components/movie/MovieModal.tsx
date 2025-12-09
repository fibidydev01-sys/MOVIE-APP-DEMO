// ============================================================
// MOVIE DETAIL MODAL
// ============================================================

'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Play, Plus, ThumbsUp, Check, Volume2, VolumeX } from 'lucide-react';
import { getBackdropUrl, getTitle, getReleaseYear, formatRuntime, getGenreNames, getMediaType, truncateText } from '@/lib/utils';
import { useNetflixStore } from '@/stores/netflixStore';
import { useMovieDetail } from '@/hooks/useMovies';
import { useTVShowDetail } from '@/hooks/useTVShows';
import { MatchPercentage } from '@/components/common/Rating';

export function MovieModal() {
  const { isModalOpen, selectedItem, closeModal, isMuted, toggleMute, addToWatchlist, removeFromWatchlist, isInWatchlist } = useNetflixStore();

  const mediaType = selectedItem ? getMediaType(selectedItem) : 'movie';
  const { movie } = useMovieDetail(mediaType === 'movie' ? selectedItem?.id ?? null : null);
  const { show } = useTVShowDetail(mediaType === 'tv' ? selectedItem?.id ?? null : null);

  const detail = mediaType === 'movie' ? movie : show;
  const inWatchlist = selectedItem ? isInWatchlist(selectedItem.id) : false;

  useEffect(() => {
    document.body.style.overflow = isModalOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isModalOpen]);

  const handleWatchlistToggle = () => {
    if (!selectedItem) return;
    if (inWatchlist) {
      removeFromWatchlist(selectedItem.id);
    } else {
      addToWatchlist(selectedItem);
    }
  };

  if (!selectedItem) return null;

  const title = getTitle(selectedItem);
  const year = getReleaseYear(selectedItem);
  const genreNames = getGenreNames(selectedItem.genre_ids, mediaType);

  const similarResults = detail?.similar?.results;
  const hasSimilar = similarResults && similarResults.length > 0;

  return (
    <AnimatePresence>
      {isModalOpen && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-start justify-center pt-8 pb-8 overflow-y-auto" onClick={closeModal}>
          <div className="fixed inset-0 bg-black/80" />

          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 50 }}
            transition={{ type: 'spring', damping: 25 }}
            className="relative w-full max-w-4xl bg-[#181818] rounded-lg overflow-hidden shadow-2xl z-10 mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-video">
              <Image src={getBackdropUrl(selectedItem.backdrop_path, 'large')} alt={title} fill className="object-cover" sizes="896px" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-transparent to-transparent" />

              <button onClick={closeModal} className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#181818] flex items-center justify-center hover:bg-[#282828]">
                <X className="w-6 h-6" />
              </button>

              <div className="absolute bottom-8 left-8 right-8">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{title}</h2>
                <div className="flex items-center gap-3">
                  <button className="flex items-center gap-2 bg-white hover:bg-white/90 text-black font-semibold px-6 py-2 rounded">
                    <Play className="w-5 h-5 fill-black" /> Play
                  </button>
                  <button onClick={handleWatchlistToggle} className="w-10 h-10 rounded-full border-2 border-white/70 flex items-center justify-center hover:border-white bg-black/30">
                    {inWatchlist ? <Check className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                  </button>
                  <button className="w-10 h-10 rounded-full border-2 border-white/70 flex items-center justify-center hover:border-white bg-black/30">
                    <ThumbsUp className="w-5 h-5" />
                  </button>
                  <button onClick={toggleMute} className="ml-auto w-10 h-10 rounded-full border border-white/50 flex items-center justify-center hover:border-white bg-black/30">
                    {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                  </button>
                </div>
              </div>
            </div>

            <div className="p-8">
              <div className="grid md:grid-cols-3 gap-8">
                <div className="md:col-span-2">
                  <div className="flex items-center gap-3 mb-4 flex-wrap">
                    <MatchPercentage rating={selectedItem.vote_average} />
                    <span className="text-gray-400">{year}</span>
                    {detail && 'runtime' in detail && detail.runtime && <span className="text-gray-400">{formatRuntime(detail.runtime)}</span>}
                    {detail && 'number_of_seasons' in detail && <span className="text-gray-400">{detail.number_of_seasons} Season{detail.number_of_seasons > 1 ? 's' : ''}</span>}
                    <span className="px-1.5 py-0.5 border border-gray-500 text-xs text-gray-400">HD</span>
                  </div>
                  <p className="text-gray-300 leading-relaxed">{selectedItem.overview}</p>
                </div>

                <div className="space-y-4 text-sm">
                  <p><span className="text-gray-500">Genres:</span> <span className="text-white">{genreNames.join(', ')}</span></p>
                  {detail && 'credits' in detail && detail.credits?.cast && (
                    <p><span className="text-gray-500">Cast:</span> <span className="text-white">{detail.credits.cast.slice(0, 4).map(c => c.name).join(', ')}</span></p>
                  )}
                  {detail && 'tagline' in detail && detail.tagline && <p className="italic text-gray-400">&ldquo;{detail.tagline}&rdquo;</p>}
                </div>
              </div>

              {hasSimilar && (
                <div className="mt-10">
                  <h3 className="text-xl font-semibold text-white mb-4">More Like This</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {similarResults.slice(0, 6).map((item) => (
                      <div key={item.id} className="bg-[#2f2f2f] rounded overflow-hidden">
                        <div className="relative aspect-video">
                          <Image src={getBackdropUrl(item.backdrop_path, 'medium')} alt={getTitle(item)} fill className="object-cover" sizes="300px" />
                        </div>
                        <div className="p-3">
                          <MatchPercentage rating={item.vote_average} className="text-xs mb-1" />
                          <h4 className="text-sm font-medium text-white line-clamp-1">{getTitle(item)}</h4>
                          <p className="text-xs text-gray-400 line-clamp-2 mt-1">{truncateText(item.overview, 80)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}