// ============================================================
// NETFLIX CLONE - CONSTANTS & CONFIGURATION
// ============================================================

import type { CategoryRow, Genre } from '@/types/movie';

// API Configuration
export const API_CONFIG = {
  BASE_URL: process.env.NEXT_PUBLIC_TMDB_BASE_URL || 'https://api.themoviedb.org/3',
  API_KEY: process.env.NEXT_PUBLIC_TMDB_API_KEY || '',
  IMAGE_BASE: process.env.NEXT_PUBLIC_TMDB_IMAGE_BASE || 'https://image.tmdb.org/t/p',
};

// Image Sizes
export const IMAGE_SIZES = {
  poster: {
    small: 'w185',
    medium: 'w342',
    large: 'w500',
    original: 'original',
  },
  backdrop: {
    small: 'w300',
    medium: 'w780',
    large: 'w1280',
    original: 'original',
  },
  profile: {
    small: 'w45',
    medium: 'w185',
    large: 'h632',
    original: 'original',
  },
  logo: {
    small: 'w92',
    medium: 'w154',
    large: 'w300',
    original: 'original',
  },
};

// Movie Genres
export const MOVIE_GENRES: Genre[] = [
  { id: 28, name: 'Action' },
  { id: 12, name: 'Adventure' },
  { id: 16, name: 'Animation' },
  { id: 35, name: 'Comedy' },
  { id: 80, name: 'Crime' },
  { id: 99, name: 'Documentary' },
  { id: 18, name: 'Drama' },
  { id: 10751, name: 'Family' },
  { id: 14, name: 'Fantasy' },
  { id: 36, name: 'History' },
  { id: 27, name: 'Horror' },
  { id: 10402, name: 'Music' },
  { id: 9648, name: 'Mystery' },
  { id: 10749, name: 'Romance' },
  { id: 878, name: 'Science Fiction' },
  { id: 10770, name: 'TV Movie' },
  { id: 53, name: 'Thriller' },
  { id: 10752, name: 'War' },
  { id: 37, name: 'Western' },
];

// TV Genres
export const TV_GENRES: Genre[] = [
  { id: 10759, name: 'Action & Adventure' },
  { id: 16, name: 'Animation' },
  { id: 35, name: 'Comedy' },
  { id: 80, name: 'Crime' },
  { id: 99, name: 'Documentary' },
  { id: 18, name: 'Drama' },
  { id: 10751, name: 'Family' },
  { id: 10762, name: 'Kids' },
  { id: 9648, name: 'Mystery' },
  { id: 10763, name: 'News' },
  { id: 10764, name: 'Reality' },
  { id: 10765, name: 'Sci-Fi & Fantasy' },
  { id: 10766, name: 'Soap' },
  { id: 10767, name: 'Talk' },
  { id: 10768, name: 'War & Politics' },
  { id: 37, name: 'Western' },
];

// Home Page Category Rows
export const HOME_CATEGORIES: CategoryRow[] = [
  { id: 'trending', title: 'Trending Now', endpoint: '/trending/all/week', mediaType: 'all' },
  { id: 'netflix-originals', title: 'Netflix Originals', endpoint: '/discover/tv?with_networks=213', mediaType: 'tv' },
  { id: 'top-rated', title: 'Top Rated', endpoint: '/movie/top_rated', mediaType: 'movie' },
  { id: 'action', title: 'Action Movies', endpoint: '/discover/movie?with_genres=28', mediaType: 'movie' },
  { id: 'comedy', title: 'Comedy Movies', endpoint: '/discover/movie?with_genres=35', mediaType: 'movie' },
  { id: 'horror', title: 'Horror Movies', endpoint: '/discover/movie?with_genres=27', mediaType: 'movie' },
  { id: 'romance', title: 'Romance Movies', endpoint: '/discover/movie?with_genres=10749', mediaType: 'movie' },
  { id: 'documentaries', title: 'Documentaries', endpoint: '/discover/movie?with_genres=99', mediaType: 'movie' },
  { id: 'tv-trending', title: 'Trending TV Shows', endpoint: '/trending/tv/week', mediaType: 'tv' },
  { id: 'tv-top-rated', title: 'Top Rated TV Shows', endpoint: '/tv/top_rated', mediaType: 'tv' },
];

// Maturity Ratings
export const MATURITY_RATINGS = {
  G: { label: 'G', color: 'bg-green-600', description: 'General Audiences' },
  PG: { label: 'PG', color: 'bg-yellow-600', description: 'Parental Guidance' },
  'PG-13': { label: 'PG-13', color: 'bg-orange-600', description: 'Parents Strongly Cautioned' },
  R: { label: 'R', color: 'bg-red-600', description: 'Restricted' },
  'NC-17': { label: 'NC-17', color: 'bg-red-800', description: 'Adults Only' },
  'TV-Y': { label: 'TV-Y', color: 'bg-green-500', description: 'All Children' },
  'TV-Y7': { label: 'TV-Y7', color: 'bg-green-600', description: 'Directed to Older Children' },
  'TV-G': { label: 'TV-G', color: 'bg-green-600', description: 'General Audience' },
  'TV-PG': { label: 'TV-PG', color: 'bg-yellow-600', description: 'Parental Guidance' },
  'TV-14': { label: 'TV-14', color: 'bg-orange-600', description: 'Parents Strongly Cautioned' },
  'TV-MA': { label: 'TV-MA', color: 'bg-red-600', description: 'Mature Audience Only' },
};

// Animation Variants
export const ANIMATION_VARIANTS = {
  fadeIn: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
  },
  slideUp: {
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  },
  slideLeft: {
    initial: { opacity: 0, x: 60 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 },
  },
  scale: {
    initial: { opacity: 0, scale: 0.9 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.9 },
  },
  cardHover: {
    rest: { scale: 1, zIndex: 1 },
    hover: { scale: 1.3, zIndex: 50, transition: { delay: 0.3, duration: 0.3 } },
  },
};

// Local Storage Keys
export const STORAGE_KEYS = {
  watchlist: 'netflix-watchlist',
  ratings: 'netflix-ratings',
  history: 'netflix-history',
  preferences: 'netflix-preferences',
  recentSearches: 'netflix-recent-searches',
};

// Navigation Items
export const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'TV Shows', href: '/browse?type=tv' },
  { label: 'Movies', href: '/browse?type=movie' },
  { label: 'New & Popular', href: '/browse?sort=popularity.desc' },
  { label: 'My List', href: '/my-list' },
];

// Sort Options
export const SORT_OPTIONS = [
  { value: 'popularity.desc', label: 'Most Popular' },
  { value: 'popularity.asc', label: 'Least Popular' },
  { value: 'vote_average.desc', label: 'Highest Rated' },
  { value: 'vote_average.asc', label: 'Lowest Rated' },
  { value: 'release_date.desc', label: 'Newest First' },
  { value: 'release_date.asc', label: 'Oldest First' },
  { value: 'original_title.asc', label: 'A-Z' },
  { value: 'original_title.desc', label: 'Z-A' },
];

// Netflix Red Color
export const NETFLIX_RED = '#E50914';