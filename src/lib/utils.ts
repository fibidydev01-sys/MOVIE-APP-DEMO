// ============================================================
// NETFLIX CLONE - UTILITY FUNCTIONS
// ============================================================

import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { API_CONFIG, IMAGE_SIZES, MOVIE_GENRES, TV_GENRES } from './constants';
import type { Movie, TVShow, MediaItem, Genre } from '@/types/movie';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getPosterUrl(
  path: string | null | undefined,
  size: keyof typeof IMAGE_SIZES.poster = 'medium'
): string {
  if (!path) return '/placeholder-poster.jpg';
  return `${API_CONFIG.IMAGE_BASE}/${IMAGE_SIZES.poster[size]}${path}`;
}

export function getBackdropUrl(
  path: string | null | undefined,
  size: keyof typeof IMAGE_SIZES.backdrop = 'large'
): string {
  if (!path) return '/placeholder-backdrop.jpg';
  return `${API_CONFIG.IMAGE_BASE}/${IMAGE_SIZES.backdrop[size]}${path}`;
}

export function getProfileUrl(
  path: string | null | undefined,
  size: keyof typeof IMAGE_SIZES.profile = 'medium'
): string {
  if (!path) return '/placeholder-profile.jpg';
  return `${API_CONFIG.IMAGE_BASE}/${IMAGE_SIZES.profile[size]}${path}`;
}

export function getLogoUrl(
  path: string | null | undefined,
  size: keyof typeof IMAGE_SIZES.logo = 'medium'
): string {
  if (!path) return '';
  return `${API_CONFIG.IMAGE_BASE}/${IMAGE_SIZES.logo[size]}${path}`;
}

export function getYoutubeThumbnail(key: string): string {
  return `https://img.youtube.com/vi/${key}/maxresdefault.jpg`;
}

export function getYoutubeEmbedUrl(key: string, autoplay: boolean = false): string {
  return `https://www.youtube.com/embed/${key}?autoplay=${autoplay ? 1 : 0}&mute=1`;
}

export function getTitle(item: Movie | TVShow | MediaItem): string {
  if ('title' in item && item.title) return item.title;
  if ('name' in item && item.name) return item.name;
  return 'Unknown';
}

export function getReleaseYear(item: Movie | TVShow | MediaItem): string {
  const date = 'release_date' in item ? item.release_date : 'first_air_date' in item ? item.first_air_date : '';
  if (!date) return '';
  return new Date(date).getFullYear().toString();
}

export function formatDate(dateString: string): string {
  if (!dateString) return '';
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function formatRuntime(minutes: number): string {
  if (!minutes) return '';
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours === 0) return `${mins}m`;
  if (mins === 0) return `${hours}h`;
  return `${hours}h ${mins}m`;
}

export function getGenreNames(genreIds: number[], mediaType: 'movie' | 'tv' = 'movie'): string[] {
  const genres = mediaType === 'tv' ? TV_GENRES : MOVIE_GENRES;
  return genreIds
    .map(id => genres.find(g => g.id === id)?.name)
    .filter(Boolean) as string[];
}

export function getGenreById(id: number, mediaType: 'movie' | 'tv' = 'movie'): Genre | undefined {
  const genres = mediaType === 'tv' ? TV_GENRES : MOVIE_GENRES;
  return genres.find(g => g.id === id);
}

export function formatRating(rating: number): string {
  return rating.toFixed(1);
}

export function getRatingColor(rating: number): string {
  if (rating >= 8) return 'text-green-500';
  if (rating >= 6) return 'text-yellow-500';
  if (rating >= 4) return 'text-orange-500';
  return 'text-red-500';
}

export function getRatingBgColor(rating: number): string {
  if (rating >= 8) return 'bg-green-500';
  if (rating >= 6) return 'bg-yellow-500';
  if (rating >= 4) return 'bg-orange-500';
  return 'bg-red-500';
}

export function formatNumber(num: number): string {
  return new Intl.NumberFormat('en-US').format(num);
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function truncateText(text: string, maxLength: number): string {
  if (!text || text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + '...';
}

export function isMovie(item: Movie | TVShow | MediaItem): item is Movie {
  return 'title' in item || item.media_type === 'movie';
}

export function isTVShow(item: Movie | TVShow | MediaItem): item is TVShow {
  return 'name' in item || item.media_type === 'tv';
}

export function getMediaType(item: Movie | TVShow | MediaItem): 'movie' | 'tv' {
  if (item.media_type) return item.media_type;
  return isMovie(item) ? 'movie' : 'tv';
}

export const storage = {
  get<T>(key: string, defaultValue: T): T {
    if (typeof window === 'undefined') return defaultValue;
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch {
      return defaultValue;
    }
  },

  set<T>(key: string, value: T): void {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error('Storage error:', error);
    }
  },

  remove(key: string): void {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(key);
  },
};

export function debounce<T extends (...args: string[]) => void>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function randomItem<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}