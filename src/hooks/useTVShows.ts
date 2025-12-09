// ============================================================
// TV SHOW HOOKS
// ============================================================

'use client';

import { useState, useEffect, useCallback } from 'react';
import {
  getPopularTVShows,
  getTopRatedTVShows,
  getOnTheAirTVShows,
  getAiringTodayTVShows,
  getTVShowDetails,
  getNetflixOriginals,
  getTVShowsByGenre,
} from '@/lib/api';
import type { TVShow, TVShowDetail, TVShowResults } from '@/types/movie';

interface UseTVShowsOptions {
  initialPage?: number;
  autoFetch?: boolean;
}

interface UseTVShowsReturn {
  shows: TVShow[];
  isLoading: boolean;
  error: string | null;
  page: number;
  totalPages: number;
  hasMore: boolean;
  fetchMore: () => Promise<void>;
  refresh: () => Promise<void>;
}

export function useTVShows(
  fetchFunction: (page: number) => Promise<TVShowResults>,
  options: UseTVShowsOptions = {}
): UseTVShowsReturn {
  const { initialPage = 1, autoFetch = true } = options;

  const [shows, setShows] = useState<TVShow[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(initialPage);
  const [totalPages, setTotalPages] = useState(0);

  const fetchShows = useCallback(async (pageNum: number, append: boolean = false) => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await fetchFunction(pageNum);
      setShows(prev => append ? [...prev, ...data.results] : data.results);
      setTotalPages(data.total_pages);
      setPage(pageNum);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch TV shows');
    } finally {
      setIsLoading(false);
    }
  }, [fetchFunction]);

  const fetchMore = useCallback(async () => {
    if (page < totalPages && !isLoading) {
      await fetchShows(page + 1, true);
    }
  }, [page, totalPages, isLoading, fetchShows]);

  const refresh = useCallback(async () => {
    setShows([]);
    await fetchShows(1, false);
  }, [fetchShows]);

  useEffect(() => {
    if (autoFetch) {
      fetchShows(initialPage);
    }
  }, [autoFetch, initialPage, fetchShows]);

  return {
    shows,
    isLoading,
    error,
    page,
    totalPages,
    hasMore: page < totalPages,
    fetchMore,
    refresh,
  };
}

export function usePopularTVShows(options?: UseTVShowsOptions) {
  return useTVShows(getPopularTVShows, options);
}

export function useTopRatedTVShows(options?: UseTVShowsOptions) {
  return useTVShows(getTopRatedTVShows, options);
}

export function useOnTheAirTVShows(options?: UseTVShowsOptions) {
  return useTVShows(getOnTheAirTVShows, options);
}

export function useAiringTodayTVShows(options?: UseTVShowsOptions) {
  return useTVShows(getAiringTodayTVShows, options);
}

export function useTrendingTVShows(options?: UseTVShowsOptions) {
  const fetchTrending = useCallback((page: number) => {
    return getPopularTVShows(page);
  }, []);
  return useTVShows(fetchTrending, options);
}

export function useNetflixOriginals(options?: UseTVShowsOptions) {
  return useTVShows(getNetflixOriginals, options);
}

export function useTVShowsByGenre(genreId: number, options?: UseTVShowsOptions) {
  const fetchByGenre = useCallback((page: number) => getTVShowsByGenre(genreId, page), [genreId]);
  return useTVShows(fetchByGenre, options);
}

interface UseTVShowDetailReturn {
  show: TVShowDetail | null;
  isLoading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
}

export function useTVShowDetail(tvId: number | null): UseTVShowDetailReturn {
  const [show, setShow] = useState<TVShowDetail | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchShow = useCallback(async () => {
    if (!tvId) return;

    setIsLoading(true);
    setError(null);

    try {
      const data = await getTVShowDetails(tvId);
      setShow(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch TV show');
    } finally {
      setIsLoading(false);
    }
  }, [tvId]);

  useEffect(() => {
    fetchShow();
  }, [fetchShow]);

  return {
    show,
    isLoading,
    error,
    refresh: fetchShow,
  };
}