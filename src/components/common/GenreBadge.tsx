// ============================================================
// GENRE BADGE COMPONENT
// ============================================================

import React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import type { Genre } from '@/types/movie';

interface GenreBadgeProps {
  genre: Genre;
  mediaType?: 'movie' | 'tv';
  variant?: 'default' | 'outline' | 'filled';
  size?: 'sm' | 'md';
  clickable?: boolean;
  className?: string;
}

export function GenreBadge({ genre, mediaType = 'movie', variant = 'default', size = 'sm', clickable = true, className }: GenreBadgeProps) {
  const baseClasses = cn(
    'inline-block rounded transition-colors',
    size === 'sm' ? 'text-xs px-2 py-0.5' : 'text-sm px-3 py-1',
    variant === 'default' && 'bg-white/10 text-gray-300 hover:bg-white/20',
    variant === 'outline' && 'border border-white/30 text-gray-300 hover:border-white/50',
    variant === 'filled' && 'bg-red-600/80 text-white hover:bg-red-600',
    className
  );

  if (clickable) {
    return <Link href={`/browse?type=${mediaType}&genre=${genre.id}`} className={baseClasses}>{genre.name}</Link>;
  }
  return <span className={baseClasses}>{genre.name}</span>;
}

interface GenreListProps {
  genreIds: number[];
  genres: Genre[];
  mediaType?: 'movie' | 'tv';
  max?: number;
  className?: string;
}

export function GenreList({ genreIds, genres, mediaType = 'movie', max = 3, className }: GenreListProps) {
  const matched = genreIds.map(id => genres.find(g => g.id === id)).filter(Boolean).slice(0, max) as Genre[];
  return (
    <div className={cn('flex flex-wrap gap-1.5', className)}>
      {matched.map(g => <GenreBadge key={g.id} genre={g} mediaType={mediaType} />)}
    </div>
  );
}

interface GenreTextProps {
  genreIds: number[];
  genres: Genre[];
  separator?: string;
  className?: string;
}

export function GenreText({ genreIds, genres, separator = ' • ', className }: GenreTextProps) {
  const names = genreIds.map(id => genres.find(g => g.id === id)?.name).filter(Boolean);
  return <span className={cn('text-sm text-gray-400', className)}>{names.join(separator)}</span>;
}