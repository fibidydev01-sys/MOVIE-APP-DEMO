// ============================================================
// MOVIE CARD COMPONENT
// ============================================================

'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Play, Plus, ThumbsUp, ChevronDown, Check } from 'lucide-react';
import { cn, getPosterUrl, getTitle, getReleaseYear, getGenreNames, getMediaType } from '@/lib/utils';
import { useNetflixStore } from '@/stores/netflixStore';
import { MatchPercentage } from '@/components/common/Rating';
import type { Movie, TVShow, MediaItem } from '@/types/movie';

interface MovieCardProps {
  item: Movie | TVShow | MediaItem;
  variant?: 'poster' | 'backdrop' | 'compact';
  showInfo?: boolean;
  onClick?: () => void;
  className?: string;
}

export function MovieCard({ item, variant = 'poster', showInfo = true, onClick, className }: MovieCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const { addToWatchlist, removeFromWatchlist, isInWatchlist, openModal } = useNetflixStore();

  const title = getTitle(item);
  const year = getReleaseYear(item);
  const mediaType = getMediaType(item);
  const inWatchlist = isInWatchlist(item.id);
  const genres = getGenreNames(item.genre_ids, mediaType);

  const handleWatchlistToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (inWatchlist) {
      removeFromWatchlist(item.id);
    } else {
      addToWatchlist(item);
    }
  };

  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      openModal(item as MediaItem);
    }
  };

  return (
    <motion.div
      className={cn(
        'relative flex-shrink-0 cursor-pointer group',
        variant === 'poster' && 'w-[160px] md:w-[200px]',
        variant === 'backdrop' && 'w-[280px] md:w-[350px]',
        variant === 'compact' && 'w-[120px] md:w-[150px]',
        className
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleClick}
      whileHover={{ scale: 1.05, zIndex: 10 }}
      transition={{ duration: 0.2 }}
    >
      <div className={cn(
        'relative overflow-hidden rounded-md bg-zinc-900',
        variant === 'poster' && 'aspect-[2/3]',
        variant === 'backdrop' && 'aspect-video',
        variant === 'compact' && 'aspect-[2/3]'
      )}>
        <Image
          src={getPosterUrl(variant === 'backdrop' ? item.backdrop_path : item.poster_path)}
          alt={title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-110"
          sizes="(max-width: 768px) 160px, 200px"
        />

        <motion.div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

        {isHovered && showInfo && (
          <motion.div
            className="absolute bottom-0 left-0 right-0 p-3"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center gap-2 mb-2">
              <button className="w-8 h-8 rounded-full bg-white flex items-center justify-center hover:bg-white/90">
                <Play className="w-4 h-4 text-black fill-black ml-0.5" />
              </button>
              <button onClick={handleWatchlistToggle} className="w-8 h-8 rounded-full border-2 border-white/70 flex items-center justify-center hover:border-white">
                {inWatchlist ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              </button>
              <button className="w-8 h-8 rounded-full border-2 border-white/70 flex items-center justify-center hover:border-white">
                <ThumbsUp className="w-4 h-4" />
              </button>
              <button className="w-8 h-8 rounded-full border-2 border-white/70 flex items-center justify-center hover:border-white ml-auto">
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
            <MatchPercentage rating={item.vote_average} className="text-sm" />
            <div className="flex items-center gap-2 text-xs text-gray-300 mt-1">
              <span className="px-1 border border-gray-500">{mediaType === 'tv' ? 'TV' : 'HD'}</span>
              <span>{year}</span>
            </div>
            <p className="text-xs text-gray-400 line-clamp-1 mt-1">{genres.slice(0, 3).join(' • ')}</p>
          </motion.div>
        )}

        {item.vote_average >= 8 && (
          <div className="absolute top-2 left-2 px-1.5 py-0.5 bg-red-600 text-[10px] font-bold rounded">TOP 10</div>
        )}
      </div>

      {!isHovered && showInfo && variant !== 'backdrop' && (
        <div className="mt-2">
          <h3 className="text-sm font-medium text-white line-clamp-1">{title}</h3>
          <p className="text-xs text-gray-400">{year}</p>
        </div>
      )}
    </motion.div>
  );
}

interface NumberedMovieCardProps extends MovieCardProps {
  rank: number;
}

export function NumberedMovieCard({ rank, item, ...props }: NumberedMovieCardProps) {
  return (
    <div className="flex items-center">
      <span className="text-[120px] md:text-[160px] font-black text-transparent leading-none -mr-6 md:-mr-8 z-0 select-none" style={{ WebkitTextStroke: '2px #595959' }}>{rank}</span>
      <MovieCard item={item} variant="compact" {...props} />
    </div>
  );
}