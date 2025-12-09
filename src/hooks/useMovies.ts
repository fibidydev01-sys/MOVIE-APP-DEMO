// ============================================================
// MOVIE HOOKS
// ============================================================

'use client';

import { useState, useEffect, useCallback } from 'react';
import {
  getPopularMovies,
  getTopRatedMovies,
  getNowPlayingMovies,
  getUpcomingMovies,
  getMovieDetails,
  getSimilarMovies,
  discoverMovies,
  getMoviesByGenre,
} from '@/lib/api';
import type { Movie, MovieDetail, MovieResults } from '@/types/movie';

interface UseMoviesOptions {
  initialPage?: number;
  autoFetch?: boolean;
}

interface UseMoviesReturn {
  movies: Movie[];
  isLoading: boolean;
  error: string | null;
  page: number;
  totalPages: number;
  hasMore: boolean;
  fetchMore: () => Promise<void>;
  refresh: () => Promise<void>;
}

export function useMovies(
  fetchFunction: (page: number) => Promise<MovieResults>,
  options: UseMoviesOptions = {}
): UseMoviesReturn {
  const { initialPage = 1, autoFetch = true } = options;

  const [movies, setMovies] = useState<Movie[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(initialPage);
  const [totalPages, setTotalPages] = useState(0);

  const fetchMovies = useCallback(async (pageNum: number, append: boolean = false) => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await fetchFunction(pageNum);
      setMovies(prev => append ? [...prev, ...data.results] : data.results);
      setTotalPages(data.total_pages);
      setPage(pageNum);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch movies');
    } finally {
      setIsLoading(false);
    }
  }, [fetchFunction]);

  const fetchMore = useCallback(async () => {
    if (page < totalPages && !isLoading) {
      await fetchMovies(page + 1, true);
    }
  }, [page, totalPages, isLoading, fetchMovies]);

  const refresh = useCallback(async () => {
    setMovies([]);
    await fetchMovies(1, false);
  }, [fetchMovies]);

  useEffect(() => {
    if (autoFetch) {
      fetchMovies(initialPage);
    }
  }, [autoFetch, initialPage, fetchMovies]);

  return {
    movies,
    isLoading,
    error,
    page,
    totalPages,
    hasMore: page < totalPages,
    fetchMore,
    refresh,
  };
}

export function usePopularMovies(options?: UseMoviesOptions) {
  return useMovies(getPopularMovies, options);
}

export function useTopRatedMovies(options?: UseMoviesOptions) {
  return useMovies(getTopRatedMovies, options);
}

export function useNowPlayingMovies(options?: UseMoviesOptions) {
  return useMovies(getNowPlayingMovies, options);
}

export function useUpcomingMovies(options?: UseMoviesOptions) {
  return useMovies(getUpcomingMovies, options);
}

export function useTrendingMovies(options?: UseMoviesOptions) {
  const fetchTrending = useCallback((page: number) => {
    return getPopularMovies(page);
  }, []);
  return useMovies(fetchTrending, options);
}

export function useMoviesByGenre(genreId: number, options?: UseMoviesOptions) {
  const fetchByGenre = useCallback((page: number) => getMoviesByGenre(genreId, page), [genreId]);
  return useMovies(fetchByGenre, options);
}

interface UseMovieDetailReturn {
  movie: MovieDetail | null;
  isLoading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
}

export function useMovieDetail(movieId: number | null): UseMovieDetailReturn {
  const [movie, setMovie] = useState<MovieDetail | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchMovie = useCallback(async () => {
    if (!movieId) return;

    setIsLoading(true);
    setError(null);

    try {
      const data = await getMovieDetails(movieId);
      setMovie(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch movie');
    } finally {
      setIsLoading(false);
    }
  }, [movieId]);

  useEffect(() => {
    fetchMovie();
  }, [fetchMovie]);

  return {
    movie,
    isLoading,
    error,
    refresh: fetchMovie,
  };
}

export function useSimilarMovies(movieId: number | null, options?: UseMoviesOptions) {
  const fetchSimilar = useCallback(
    (page: number) => movieId ? getSimilarMovies(movieId, page) : Promise.resolve({ page: 1, results: [], total_pages: 0, total_results: 0 }),
    [movieId]
  );
  return useMovies(fetchSimilar, { ...options, autoFetch: !!movieId });
}

interface DiscoverParams {
  sortBy?: string;
  genreId?: number;
  year?: number;
  minRating?: number;
}

export function useDiscoverMovies(params: DiscoverParams, options?: UseMoviesOptions) {
  const fetchDiscover = useCallback(
    (page: number) => discoverMovies({
      page,
      sort_by: params.sortBy,
      with_genres: params.genreId?.toString(),
      year: params.year?.toString(),
      'vote_average.gte': params.minRating?.toString(),
    }),
    [params.sortBy, params.genreId, params.year, params.minRating]
  );
  return useMovies(fetchDiscover, options);
}