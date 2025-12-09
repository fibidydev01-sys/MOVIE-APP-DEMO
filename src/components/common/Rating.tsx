// ============================================================
// RATING COMPONENT
// ============================================================

'use client';

import React from 'react';
import { Star, ThumbsUp } from 'lucide-react';
import { cn, formatRating, getRatingBgColor } from '@/lib/utils';

interface RatingBadgeProps {
  rating: number;
  size?: 'sm' | 'md' | 'lg';
  showIcon?: boolean;
  className?: string;
}

export function RatingBadge({ rating, size = 'md', showIcon = true, className }: RatingBadgeProps) {
  const sizeClasses = { sm: 'text-xs px-1.5 py-0.5', md: 'text-sm px-2 py-1', lg: 'text-base px-3 py-1.5' };

  return (
    <div className={cn('inline-flex items-center gap-1 rounded font-semibold', getRatingBgColor(rating), sizeClasses[size], className)}>
      {showIcon && <Star className="w-3 h-3 fill-current" />}
      <span>{formatRating(rating)}</span>
    </div>
  );
}

interface RatingStarsProps {
  rating: number;
  maxStars?: number;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function RatingStars({ rating, maxStars = 5, size = 'md', className }: RatingStarsProps) {
  const normalized = (rating / 10) * maxStars;
  const full = Math.floor(normalized);
  const hasHalf = normalized % 1 >= 0.5;
  const sizeClasses = { sm: 'w-3 h-3', md: 'w-4 h-4', lg: 'w-5 h-5' };

  return (
    <div className={cn('flex items-center gap-0.5', className)}>
      {Array.from({ length: maxStars }).map((_, i) => (
        <Star key={i} className={cn(sizeClasses[size], i < full ? 'fill-yellow-400 text-yellow-400' : i === full && hasHalf ? 'fill-yellow-400/50 text-yellow-400' : 'text-gray-600')} />
      ))}
      <span className={cn('ml-1 text-gray-400', size === 'sm' ? 'text-xs' : 'text-sm')}>{formatRating(rating)}</span>
    </div>
  );
}

interface MatchPercentageProps {
  rating: number;
  className?: string;
}

export function MatchPercentage({ rating, className }: MatchPercentageProps) {
  const match = Math.round(rating * 10);
  return (
    <span className={cn('font-semibold', match >= 70 ? 'text-green-500' : match >= 50 ? 'text-yellow-500' : 'text-gray-400', className)}>
      {match}% Match
    </span>
  );
}

interface ThumbsRatingProps {
  userRating?: number | null;
  onRate?: (rating: number) => void;
  className?: string;
}

export function ThumbsRating({ userRating, onRate, className }: ThumbsRatingProps) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <button onClick={() => onRate?.(1)} className={cn('p-2 rounded-full border-2 transition-all', userRating === 1 ? 'border-white bg-white text-black' : 'border-white/50 hover:border-white text-white')}>
        <ThumbsUp className="w-4 h-4" />
      </button>
      <button onClick={() => onRate?.(-1)} className={cn('p-2 rounded-full border-2 transition-all rotate-180', userRating === -1 ? 'border-white bg-white text-black' : 'border-white/50 hover:border-white text-white')}>
        <ThumbsUp className="w-4 h-4" />
      </button>
    </div>
  );
}