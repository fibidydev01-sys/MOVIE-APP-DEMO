// ============================================================
// SEARCH HOOKS
// ============================================================

'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { multiSearch, searchMovies, searchTVShows, getTrendingAll, getCategoryData } from '@/lib/api';
import { useNetflixStore } from '@/stores/netflixStore';
import { debounce } from '@/lib/utils';
import type { MediaItem, Movie, TVShow, CategoryRow } from '@/types/movie';

interface UseSearchOptions {
  debounceMs?: number;
  minQueryLength?: number;
  searchType?: 'multi' | 'movie' | 'tv';
}

interface UseSearchReturn {
  query: string;
  setQuery: (query: string) => void;
  results: MediaItem[];
  isLoading: boolean;
  error: string | null;
  page: number;
  totalPages: number;
  totalResults: number;
  hasMore: boolean;
  fetchMore: () => Promise<void>;
  clearResults: () => void;
}

export function useSearch(options: UseSearchOptions = {}): UseSearchReturn {
  const {
    debounceMs = 300,
    minQueryLength = 2,
    searchType = 'multi',
  } = options;

  const { addRecentSearch } = useNetflixStore();

  const [query, setQueryState] = useState('');
  const [results, setResults] = useState<MediaItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [totalResults, setTotalResults] = useState(0);

  const performSearch = useCallback(async (searchQuery: string, pageNum: number = 1) => {
    if (searchQuery.length < minQueryLength) {
      setResults([]);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      let data;
      switch (searchType) {
        case 'movie':
          data = await searchMovies(searchQuery, pageNum);
          break;
        case 'tv':
          data = await searchTVShows(searchQuery, pageNum);
          break;
        default:
          data = await multiSearch(searchQuery, pageNum);
      }

      const mediaResults = data.results.map(item => ({
        ...item,
        media_type: item.media_type || (searchType === 'tv' ? 'tv' : 'movie')
      })) as MediaItem[];

      if (pageNum === 1) {
        setResults(mediaResults);
        addRecentSearch(searchQuery);
      } else {
        setResults(prev => [...prev, ...mediaResults]);
      }

      setPage(pageNum);
      setTotalPages(data.total_pages);
      setTotalResults(data.total_results);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Search failed');
    } finally {
      setIsLoading(false);
    }
  }, [searchType, minQueryLength, addRecentSearch]);

  const debouncedSearch = useMemo(
    () => debounce((q: string) => performSearch(q, 1), debounceMs),
    [performSearch, debounceMs]
  );

  const setQuery = useCallback((newQuery: string) => {
    setQueryState(newQuery);
    if (newQuery.length >= minQueryLength) {
      debouncedSearch(newQuery);
    } else {
      setResults([]);
    }
  }, [minQueryLength, debouncedSearch]);

  const fetchMore = useCallback(async () => {
    if (page < totalPages && !isLoading && query) {
      await performSearch(query, page + 1);
    }
  }, [page, totalPages, isLoading, query, performSearch]);

  const clearResults = useCallback(() => {
    setQueryState('');
    setResults([]);
    setPage(1);
    setTotalPages(0);
    setTotalResults(0);
  }, []);

  return {
    query,
    setQuery,
    results,
    isLoading,
    error,
    page,
    totalPages,
    totalResults,
    hasMore: page < totalPages,
    fetchMore,
    clearResults,
  };
}

interface UseTrendingReturn {
  items: MediaItem[];
  isLoading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
}

export function useTrending(timeWindow: 'day' | 'week' = 'week'): UseTrendingReturn {
  const [items, setItems] = useState<MediaItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTrending = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await getTrendingAll(timeWindow);
      const filtered = data.results.filter(
        item => item.media_type === 'movie' || item.media_type === 'tv'
      );
      setItems(filtered);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch trending');
    } finally {
      setIsLoading(false);
    }
  }, [timeWindow]);

  useEffect(() => {
    fetchTrending();
  }, [fetchTrending]);

  return {
    items,
    isLoading,
    error,
    refresh: fetchTrending,
  };
}

export function useCategoryData(category: CategoryRow) {
  const [items, setItems] = useState<(Movie | TVShow)[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await getCategoryData(category.endpoint);
      setItems(data.results as (Movie | TVShow)[]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch category');
    } finally {
      setIsLoading(false);
    }
  }, [category.endpoint]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return {
    items,
    isLoading,
    error,
    refresh: fetchData,
    mediaType: category.mediaType,
  };
}