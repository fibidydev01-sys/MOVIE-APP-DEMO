// ============================================================
// CATEGORY ROW WITH HORIZONTAL SCROLL
// ============================================================

'use client';

import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { MovieCard, NumberedMovieCard } from '@/components/movie/MovieCard';
import { MovieCardSkeleton } from '@/components/common/Skeleton';
import type { Movie, TVShow, MediaItem } from '@/types/movie';

interface CategoryRowProps {
  title: string;
  items: (Movie | TVShow | MediaItem)[];
  isLoading?: boolean;
  variant?: 'default' | 'large' | 'top10';
  className?: string;
}

export function CategoryRow({ title, items, isLoading = false, variant = 'default', className }: CategoryRowProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const scrollAmount = scrollRef.current.clientWidth * 0.8;
    const newPosition = scrollRef.current.scrollLeft + (direction === 'left' ? -scrollAmount : scrollAmount);
    scrollRef.current.scrollTo({ left: newPosition, behavior: 'smooth' });
  };

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setShowLeftArrow(scrollLeft > 20);
    setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 20);
  };

  if (isLoading) {
    return (
      <div className={cn('px-4 md:px-12 mb-8', className)}>
        <div className="h-7 w-48 bg-white/10 rounded mb-4 skeleton" />
        <div className="flex gap-2 overflow-hidden">
          {Array.from({ length: 7 }).map((_, i) => <MovieCardSkeleton key={i} />)}
        </div>
      </div>
    );
  }

  if (!items.length) return null;

  return (
    <div className={cn('relative group mb-8', className)}>
      <h2 className="px-4 md:px-12 text-lg md:text-xl font-semibold text-white mb-3 flex items-center gap-2">
        {title}
        <ChevronRight className="w-5 h-5 text-[#54b9c5] opacity-0 group-hover:opacity-100 transition-opacity" />
      </h2>

      <div className="relative">
        <button onClick={() => scroll('left')} className={cn('absolute left-0 top-0 bottom-0 w-12 md:w-16 z-20 flex items-center justify-center bg-gradient-to-r from-[#141414] to-transparent opacity-0 group-hover:opacity-100 transition-opacity', !showLeftArrow && 'hidden')}>
          <ChevronLeft className="w-8 h-8 text-white" />
        </button>

        <div ref={scrollRef} onScroll={handleScroll} className="flex gap-2 overflow-x-auto scrollbar-hide px-4 md:px-12 py-4 -my-4">
          {variant === 'top10'
            ? items.slice(0, 10).map((item, i) => (
              <NumberedMovieCard key={item.id} item={item as MediaItem} rank={i + 1} />
            ))
            : items.map((item) => (
              <MovieCard key={item.id} item={item as MediaItem} variant={variant === 'large' ? 'backdrop' : 'poster'} />
            ))}
        </div>

        <button onClick={() => scroll('right')} className={cn('absolute right-0 top-0 bottom-0 w-12 md:w-16 z-20 flex items-center justify-center bg-gradient-to-l from-[#141414] to-transparent opacity-0 group-hover:opacity-100 transition-opacity', !showRightArrow && 'hidden')}>
          <ChevronRight className="w-8 h-8 text-white" />
        </button>
      </div>
    </div>
  );
}