// ============================================================
// NETFLIX CLONE - UTILITY FUNCTIONS
// ============================================================

import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { API_CONFIG, IMAGE_SIZES, MOVIE_GENRES, TV_GENRES } from './constants';
import type { Movie, TVShow, MediaItem, Genre } from '@/types/movie';

// Tailwind merge
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// ============================================================
// IMAGE URL HELPERS
// ============================================================

export function getPosterUrl(
  path: string | null,
  size: keyof typeof IMAGE_SIZES.poster = 'medium'
): string {
  if (!path) return '/placeholder-poster.jpg';
  return `${API_CONFIG.IMAGE_BASE}/${IMAGE_SIZES.poster[size]}${path}`;
}

export function getBackdropUrl(
  path: string | null,
  size: keyof typeof IMAGE_SIZES.backdrop = 'large'
): string {
  if (!path) return '/placeholder-backdrop.jpg';
  return `${API_CONFIG.IMAGE_BASE}/${IMAGE_SIZES.backdrop[size]}${path}`;
}

export function getProfileUrl(
  path: string | null,
  size: keyof typeof IMAGE_SIZES.profile = 'medium'
): string {
  if (!path) return '/placeholder-profile.jpg';
  return `${API_CONFIG.IMAGE_BASE}/${IMAGE_SIZES.profile[size]}${path}`;
}

export function getLogoUrl(
  path: string | null,
  size: keyof typeof IMAGE_SIZES.logo = 'medium'
): string {
  if (!path) return '';
  return `${API_CONFIG.IMAGE_BASE}/${IMAGE_SIZES.logo[size]}${path}`;
}

// YouTube thumbnail
export function getYoutubeThumbnail(key: string): string {
  return `https://img.youtube.com/vi/${key}/maxresdefault.jpg`;
}

// YouTube embed URL
export function getYoutubeEmbedUrl(key: string, autoplay: boolean = false): string {
  return `https://www.youtube.com/embed/${key}?autoplay=${autoplay ? 1 : 0}&mute=1`;
}

// ============================================================
// DATA HELPERS
// ============================================================

// Get title (works for both Movie and TVShow)
export function getTitle(item: Movie | TVShow | MediaItem): string {
  if ('title' in item) return item.title;
  if ('name' in item) return item.name;
  return 'Unknown';
}

// Get release year
export function getReleaseYear(item: Movie | TVShow | MediaItem): string {
  const date = 'release_date' in item ? item.release_date : 'first_air_date' in item ? item.first_air_date : '';
  if (!date) return '';
  return new Date(date).getFullYear().toString();
}

// Get release date formatted
export function formatDate(dateString: string): string {
  if (!dateString) return '';
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

// Format runtime
export function formatRuntime(minutes: number): string {
  if (!minutes) return '';
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours === 0) return `${mins}m`;
  if (mins === 0) return `${hours}h`;
  return `${hours}h ${mins}m`;
}

// Get genre names from IDs
export function getGenreNames(genreIds: number[], mediaType: 'movie' | 'tv' = 'movie'): string[] {
  const genres = mediaType === 'tv' ? TV_GENRES : MOVIE_GENRES;
  return genreIds
    .map(id => genres.find(g => g.id === id)?.name)
    .filter(Boolean) as string[];
}

// Get genre by ID
export function getGenreById(id: number, mediaType: 'movie' | 'tv' = 'movie'): Genre | undefined {
  const genres = mediaType === 'tv' ? TV_GENRES : MOVIE_GENRES;
  return genres.find(g => g.id === id);
}

// Format vote average
export function formatRating(rating: number): string {
  return rating.toFixed(1);
}

// Get rating color
export function getRatingColor(rating: number): string {
  if (rating >= 8) return 'text-green-500';
  if (rating >= 6) return 'text-yellow-500';
  if (rating >= 4) return 'text-orange-500';
  return 'text-red-500';
}

// Get rating background color
export function getRatingBgColor(rating: number): string {
  if (rating >= 8) return 'bg-green-500';
  if (rating >= 6) return 'bg-yellow-500';
  if (rating >= 4) return 'bg-orange-500';
  return 'bg-red-500';
}

// Format number with commas
export function formatNumber(num: number): string {
  return new Intl.NumberFormat('en-US').format(num);
}

// Format currency
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

// Truncate text
export function truncateText(text: string, maxLength: number): string {
  if (!text || text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + '...';
}

// ============================================================
// MEDIA TYPE HELPERS
// ============================================================

// Check if item is a movie
export function isMovie(item: Movie | TVShow | MediaItem): item is Movie {
  return 'title' in item || item.media_type === 'movie';
}

// Check if item is a TV show
export function isTVShow(item: Movie | TVShow | MediaItem): item is TVShow {
  return 'name' in item || item.media_type === 'tv';
}

// Get media type
export function getMediaType(item: Movie | TVShow | MediaItem): 'movie' | 'tv' {
  if (item.media_type) return item.media_type;
  return isMovie(item) ? 'movie' : 'tv';
}

// ============================================================
// LOCAL STORAGE HELPERS
// ============================================================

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

// ============================================================
// MISC HELPERS
// ============================================================

// Debounce function
export function debounce<T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

// Generate unique ID
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

// Shuffle array
export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// Random item from array
export function randomItem<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}