// ============================================================
// TMDB API INTEGRATION
// ============================================================

import { API_CONFIG } from './constants';
import type {
  MovieDetail,
  TVShowDetail,
  MovieResults,
  TVShowResults,
  MultiSearchResults,
  VideoResults,
  Credits,
  ReviewResults,
  Genre,
} from '@/types/movie';

const { BASE_URL, API_KEY } = API_CONFIG;

async function fetcher<T>(endpoint: string, params: Record<string, string> = {}): Promise<T> {
  const url = new URL(`${BASE_URL}${endpoint}`);
  url.searchParams.set('api_key', API_KEY);

  Object.entries(params).forEach(([key, value]) => {
    if (value) url.searchParams.set(key, value);
  });

  const response = await fetch(url.toString(), {
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    throw new Error(`TMDB API Error: ${response.status}`);
  }

  return response.json();
}

// MOVIES
export async function getPopularMovies(page: number = 1): Promise<MovieResults> {
  return fetcher<MovieResults>('/movie/popular', { page: page.toString() });
}

export async function getTopRatedMovies(page: number = 1): Promise<MovieResults> {
  return fetcher<MovieResults>('/movie/top_rated', { page: page.toString() });
}

export async function getNowPlayingMovies(page: number = 1): Promise<MovieResults> {
  return fetcher<MovieResults>('/movie/now_playing', { page: page.toString() });
}

export async function getUpcomingMovies(page: number = 1): Promise<MovieResults> {
  return fetcher<MovieResults>('/movie/upcoming', { page: page.toString() });
}

export async function getMovieDetails(movieId: number): Promise<MovieDetail> {
  return fetcher<MovieDetail>(`/movie/${movieId}`, {
    append_to_response: 'videos,credits,similar,recommendations,images',
  });
}

export async function getMovieVideos(movieId: number): Promise<VideoResults> {
  return fetcher<VideoResults>(`/movie/${movieId}/videos`);
}

export async function getMovieCredits(movieId: number): Promise<Credits> {
  return fetcher<Credits>(`/movie/${movieId}/credits`);
}

export async function getMovieReviews(movieId: number, page: number = 1): Promise<ReviewResults> {
  return fetcher<ReviewResults>(`/movie/${movieId}/reviews`, { page: page.toString() });
}

export async function getSimilarMovies(movieId: number, page: number = 1): Promise<MovieResults> {
  return fetcher<MovieResults>(`/movie/${movieId}/similar`, { page: page.toString() });
}

export async function getMovieRecommendations(movieId: number, page: number = 1): Promise<MovieResults> {
  return fetcher<MovieResults>(`/movie/${movieId}/recommendations`, { page: page.toString() });
}

export async function discoverMovies(params: {
  page?: number;
  sort_by?: string;
  with_genres?: string;
  year?: string;
  'vote_average.gte'?: string;
  'vote_count.gte'?: string;
}): Promise<MovieResults> {
  return fetcher<MovieResults>('/discover/movie', {
    page: (params.page || 1).toString(),
    sort_by: params.sort_by || 'popularity.desc',
    with_genres: params.with_genres || '',
    year: params.year || '',
    'vote_average.gte': params['vote_average.gte'] || '',
    'vote_count.gte': params['vote_count.gte'] || '100',
  });
}

// TV SHOWS
export async function getPopularTVShows(page: number = 1): Promise<TVShowResults> {
  return fetcher<TVShowResults>('/tv/popular', { page: page.toString() });
}

export async function getTopRatedTVShows(page: number = 1): Promise<TVShowResults> {
  return fetcher<TVShowResults>('/tv/top_rated', { page: page.toString() });
}

export async function getOnTheAirTVShows(page: number = 1): Promise<TVShowResults> {
  return fetcher<TVShowResults>('/tv/on_the_air', { page: page.toString() });
}

export async function getAiringTodayTVShows(page: number = 1): Promise<TVShowResults> {
  return fetcher<TVShowResults>('/tv/airing_today', { page: page.toString() });
}

export async function getTVShowDetails(tvId: number): Promise<TVShowDetail> {
  return fetcher<TVShowDetail>(`/tv/${tvId}`, {
    append_to_response: 'videos,credits,similar,recommendations',
  });
}

export async function getTVShowVideos(tvId: number): Promise<VideoResults> {
  return fetcher<VideoResults>(`/tv/${tvId}/videos`);
}

export async function getTVShowCredits(tvId: number): Promise<Credits> {
  return fetcher<Credits>(`/tv/${tvId}/credits`);
}

export async function discoverTVShows(params: {
  page?: number;
  sort_by?: string;
  with_genres?: string;
  with_networks?: string;
  first_air_date_year?: string;
}): Promise<TVShowResults> {
  return fetcher<TVShowResults>('/discover/tv', {
    page: (params.page || 1).toString(),
    sort_by: params.sort_by || 'popularity.desc',
    with_genres: params.with_genres || '',
    with_networks: params.with_networks || '',
    first_air_date_year: params.first_air_date_year || '',
  });
}

// TRENDING
export async function getTrendingAll(timeWindow: 'day' | 'week' = 'week'): Promise<MultiSearchResults> {
  return fetcher<MultiSearchResults>(`/trending/all/${timeWindow}`);
}

export async function getTrendingMovies(timeWindow: 'day' | 'week' = 'week'): Promise<MovieResults> {
  return fetcher<MovieResults>(`/trending/movie/${timeWindow}`);
}

export async function getTrendingTVShows(timeWindow: 'day' | 'week' = 'week'): Promise<TVShowResults> {
  return fetcher<TVShowResults>(`/trending/tv/${timeWindow}`);
}

// SEARCH
export async function multiSearch(query: string, page: number = 1): Promise<MultiSearchResults> {
  return fetcher<MultiSearchResults>('/search/multi', {
    query,
    page: page.toString(),
    include_adult: 'false',
  });
}

export async function searchMovies(query: string, page: number = 1): Promise<MovieResults> {
  return fetcher<MovieResults>('/search/movie', {
    query,
    page: page.toString(),
    include_adult: 'false',
  });
}

export async function searchTVShows(query: string, page: number = 1): Promise<TVShowResults> {
  return fetcher<TVShowResults>('/search/tv', {
    query,
    page: page.toString(),
    include_adult: 'false',
  });
}

// GENRES
export async function getMovieGenres(): Promise<{ genres: Genre[] }> {
  return fetcher<{ genres: Genre[] }>('/genre/movie/list');
}

export async function getTVGenres(): Promise<{ genres: Genre[] }> {
  return fetcher<{ genres: Genre[] }>('/genre/tv/list');
}

// CUSTOM
export async function getNetflixOriginals(page: number = 1): Promise<TVShowResults> {
  return discoverTVShows({ with_networks: '213', page });
}

export async function getMoviesByGenre(genreId: number, page: number = 1): Promise<MovieResults> {
  return discoverMovies({ with_genres: genreId.toString(), page });
}

export async function getTVShowsByGenre(genreId: number, page: number = 1): Promise<TVShowResults> {
  return discoverTVShows({ with_genres: genreId.toString(), page });
}

export async function getCategoryData(endpoint: string): Promise<MovieResults | TVShowResults | MultiSearchResults> {
  if (endpoint.includes('?')) {
    const [path, query] = endpoint.split('?');
    const params = Object.fromEntries(new URLSearchParams(query));
    return fetcher(path, params);
  }
  return fetcher(endpoint);
}