// ============================================================
// HERO SECTION WITH AUTO-ROTATING CAROUSEL
// ============================================================

'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Info, Volume2, VolumeX, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn, getBackdropUrl, getTitle, truncateText, getGenreNames, getMediaType } from '@/lib/utils';
import { useNetflixStore } from '@/stores/netflixStore';
import type { MediaItem } from '@/types/movie';

interface HeroProps {
  items: MediaItem[];
  autoPlay?: boolean;
  interval?: number;
}

export function Hero({ items, autoPlay = true, interval = 8000 }: HeroProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const { isMuted, toggleMute, openModal } = useNetflixStore();

  const currentItem = items[currentIndex];
  const title = getTitle(currentItem);
  const mediaType = getMediaType(currentItem);
  const genreNames = getGenreNames(currentItem.genre_ids, mediaType);

  useEffect(() => {
    if (!autoPlay || items.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % items.length);
    }, interval);
    return () => clearInterval(timer);
  }, [autoPlay, interval, items.length]);

  const goToSlide = useCallback((index: number) => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex(index);
    setTimeout(() => setIsTransitioning(false), 500);
  }, [isTransitioning]);

  const nextSlide = () => goToSlide((currentIndex + 1) % items.length);
  const prevSlide = () => goToSlide((currentIndex - 1 + items.length) % items.length);

  if (!currentItem) return null;

  const isAdult = 'adult' in currentItem ? currentItem.adult : false;

  return (
    <section className="relative h-[85vh] md:h-[90vh] w-full overflow-hidden -mt-14 md:-mt-16 group">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
          className="absolute inset-0"
        >
          <Image src={getBackdropUrl(currentItem.backdrop_path, 'original')} alt={title} fill priority className="object-cover object-top" sizes="100vw" />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 hero-gradient" />
      <div className="absolute inset-x-0 bottom-0 h-[40%] hero-gradient-bottom" />

      <div className="absolute inset-0 flex items-center">
        <div className="px-4 md:px-12 max-w-3xl">
          <AnimatePresence mode="wait">
            <motion.div key={currentIndex} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.5, delay: 0.2 }}>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-[#E50914] font-bold text-sm tracking-widest">N</span>
                <span className="text-gray-300 text-sm font-medium tracking-wider uppercase">{mediaType === 'tv' ? 'Series' : 'Film'}</span>
              </div>

              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4 drop-shadow-lg">{title}</h1>

              <div className="flex flex-wrap gap-1 mb-4">
                {genreNames.slice(0, 4).map((genre, i) => (
                  <span key={i} className="text-sm text-gray-300">{genre}{i < Math.min(genreNames.length, 4) - 1 && ' •'}</span>
                ))}
              </div>

              <p className="text-base md:text-lg text-gray-200 mb-6 line-clamp-3 max-w-2xl">{truncateText(currentItem.overview, 200)}</p>

              <div className="flex items-center gap-3">
                <button className="flex items-center gap-2 bg-white hover:bg-white/90 text-black font-semibold px-6 md:px-8 py-2.5 md:py-3 rounded transition-colors">
                  <Play className="w-5 h-5 md:w-6 md:h-6 fill-black" />
                  <span className="text-base md:text-lg">Play</span>
                </button>
                <button onClick={() => openModal(currentItem)} className="flex items-center gap-2 bg-gray-500/70 hover:bg-gray-500/50 text-white font-semibold px-6 md:px-8 py-2.5 md:py-3 rounded transition-colors">
                  <Info className="w-5 h-5 md:w-6 md:h-6" />
                  <span className="text-base md:text-lg">More Info</span>
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="absolute bottom-8 right-4 md:right-12 flex items-center gap-3">
        <button onClick={toggleMute} className="w-10 h-10 rounded-full border border-white/50 flex items-center justify-center hover:border-white transition-colors bg-black/30">
          {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
        </button>
        <div className="px-3 py-1 bg-gray-800/80 border-l-2 border-white text-sm">{isAdult ? '18+' : '13+'}</div>
      </div>

      {items.length > 1 && (
        <>
          <button onClick={prevSlide} className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/30 hover:bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <ChevronLeft className="w-8 h-8" />
          </button>
          <button onClick={nextSlide} className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/30 hover:bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <ChevronRight className="w-8 h-8" />
          </button>
        </>
      )}

      {items.length > 1 && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
          {items.slice(0, 5).map((_, i) => (
            <button key={i} onClick={() => goToSlide(i)} className={cn('w-3 h-1 rounded-full transition-all', i === currentIndex ? 'bg-white w-6' : 'bg-white/40 hover:bg-white/60')} />
          ))}
        </div>
      )}
    </section>
  );
}