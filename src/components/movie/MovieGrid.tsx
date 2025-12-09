// ============================================================
// MOVIE GRID COMPONENT
// ============================================================

'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { MovieCard } from './MovieCard';
import { MovieGridSkeleton } from '@/components/common/Skeleton';
import { useInfiniteScroll } from '@/hooks/useInfiniteScroll';
import type { Movie, TVShow, MediaItem } from '@/types/movie';

interface MovieGridProps {
  items: (Movie | TVShow | MediaItem)[];
  isLoading?: boolean;
  hasMore?: boolean;
  onLoadMore?: () => void;
  columns?: 2 | 3 | 4 | 5 | 6;
  className?: string;
}

export function MovieGrid({ items, isLoading = false, hasMore = false, onLoadMore, columns = 5, className }: MovieGridProps) {
  const { loadMoreRef } = useInfiniteScroll(onLoadMore || (() => { }), hasMore, isLoading);

  const gridCols = {
    2: 'grid-cols-2',
    3: 'grid-cols-2 sm:grid-cols-3',
    4: 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4',
    5: 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5',
    6: 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6',
  };

  if (isLoading && items.length === 0) return <MovieGridSkeleton count={20} />;

  return (
    <div className={className}>
      <div className={cn('grid gap-4', gridCols[columns])}>
        {items.map((item) => <MovieCard key={item.id} item={item as MediaItem} className="w-full" />)}
      </div>

      {hasMore && (
        <div ref={loadMoreRef} className="flex justify-center py-8">
          {isLoading && <div className="w-8 h-8 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
        </div>
      )}

      {!hasMore && items.length > 0 && <p className="text-center text-gray-500 py-8">No more items to load</p>}
    </div>
  );
}