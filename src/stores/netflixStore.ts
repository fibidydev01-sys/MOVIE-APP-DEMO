// ============================================================
// NETFLIX CLONE - ZUSTAND STORE
// ============================================================

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { STORAGE_KEYS } from '@/lib/constants';
import type { WatchlistItem, UserRating, WatchHistory, Movie, TVShow, MediaItem } from '@/types/movie';
import { getTitle, getMediaType } from '@/lib/utils';

// ============================================================
// STATE INTERFACE
// ============================================================

interface NetflixState {
  // Watchlist
  watchlist: WatchlistItem[];

  // User Ratings
  ratings: UserRating[];

  // Watch History
  history: WatchHistory[];

  // Recent Searches
  recentSearches: string[];

  // UI State
  isModalOpen: boolean;
  selectedItem: MediaItem | null;
  isMuted: boolean;
  isTrailerPlaying: boolean;

  // Browse State
  activeGenre: number | null;
  sortBy: string;
}

interface NetflixActions {
  // Watchlist Actions
  addToWatchlist: (item: Movie | TVShow | MediaItem) => void;
  removeFromWatchlist: (id: number) => void;
  isInWatchlist: (id: number) => boolean;
  clearWatchlist: () => void;

  // Rating Actions
  setRating: (id: number, mediaType: 'movie' | 'tv', rating: number) => void;
  getRating: (id: number) => number | null;
  removeRating: (id: number) => void;

  // History Actions
  addToHistory: (item: Movie | TVShow | MediaItem, progress?: number) => void;
  updateProgress: (id: number, progress: number) => void;
  removeFromHistory: (id: number) => void;
  clearHistory: () => void;

  // Search Actions
  addRecentSearch: (query: string) => void;
  removeRecentSearch: (query: string) => void;
  clearRecentSearches: () => void;

  // UI Actions
  openModal: (item: MediaItem) => void;
  closeModal: () => void;
  toggleMute: () => void;
  setTrailerPlaying: (playing: boolean) => void;

  // Browse Actions
  setActiveGenre: (genreId: number | null) => void;
  setSortBy: (sort: string) => void;

  // Reset
  reset: () => void;
}

type NetflixStore = NetflixState & NetflixActions;

// ============================================================
// INITIAL STATE
// ============================================================

const initialState: NetflixState = {
  watchlist: [],
  ratings: [],
  history: [],
  recentSearches: [],
  isModalOpen: false,
  selectedItem: null,
  isMuted: true,
  isTrailerPlaying: false,
  activeGenre: null,
  sortBy: 'popularity.desc',
};

// ============================================================
// STORE
// ============================================================

export const useNetflixStore = create<NetflixStore>()(
  persist(
    (set, get) => ({
      ...initialState,

      // ========== WATCHLIST ==========
      addToWatchlist: (item) => {
        const watchlistItem: WatchlistItem = {
          id: item.id,
          media_type: getMediaType(item),
          title: getTitle(item),
          poster_path: item.poster_path,
          backdrop_path: item.backdrop_path,
          vote_average: item.vote_average,
          addedAt: Date.now(),
        };

        set((state) => ({
          watchlist: [watchlistItem, ...state.watchlist.filter(w => w.id !== item.id)],
        }));
      },

      removeFromWatchlist: (id) => {
        set((state) => ({
          watchlist: state.watchlist.filter(w => w.id !== id),
        }));
      },

      isInWatchlist: (id) => {
        return get().watchlist.some(w => w.id === id);
      },

      clearWatchlist: () => set({ watchlist: [] }),

      // ========== RATINGS ==========
      setRating: (id, mediaType, rating) => {
        const newRating: UserRating = {
          id,
          media_type: mediaType,
          rating,
          createdAt: Date.now(),
        };

        set((state) => ({
          ratings: [newRating, ...state.ratings.filter(r => r.id !== id)],
        }));
      },

      getRating: (id) => {
        const rating = get().ratings.find(r => r.id === id);
        return rating?.rating ?? null;
      },

      removeRating: (id) => {
        set((state) => ({
          ratings: state.ratings.filter(r => r.id !== id),
        }));
      },

      // ========== HISTORY ==========
      addToHistory: (item, progress = 0) => {
        const historyItem: WatchHistory = {
          id: item.id,
          media_type: getMediaType(item),
          title: getTitle(item),
          poster_path: item.poster_path,
          vote_average: item.vote_average,
          progress,
          lastWatched: Date.now(),
        };

        set((state) => ({
          history: [historyItem, ...state.history.filter(h => h.id !== item.id)].slice(0, 50),
        }));
      },

      updateProgress: (id, progress) => {
        set((state) => ({
          history: state.history.map(h =>
            h.id === id ? { ...h, progress, lastWatched: Date.now() } : h
          ),
        }));
      },

      removeFromHistory: (id) => {
        set((state) => ({
          history: state.history.filter(h => h.id !== id),
        }));
      },

      clearHistory: () => set({ history: [] }),

      // ========== SEARCH ==========
      addRecentSearch: (query) => {
        if (!query.trim()) return;
        set((state) => ({
          recentSearches: [query, ...state.recentSearches.filter(s => s !== query)].slice(0, 10),
        }));
      },

      removeRecentSearch: (query) => {
        set((state) => ({
          recentSearches: state.recentSearches.filter(s => s !== query),
        }));
      },

      clearRecentSearches: () => set({ recentSearches: [] }),

      // ========== UI ==========
      openModal: (item) => set({ isModalOpen: true, selectedItem: item }),
      closeModal: () => set({ isModalOpen: false, selectedItem: null, isTrailerPlaying: false }),
      toggleMute: () => set((state) => ({ isMuted: !state.isMuted })),
      setTrailerPlaying: (playing) => set({ isTrailerPlaying: playing }),

      // ========== BROWSE ==========
      setActiveGenre: (genreId) => set({ activeGenre: genreId }),
      setSortBy: (sort) => set({ sortBy: sort }),

      // ========== RESET ==========
      reset: () => set(initialState),
    }),
    {
      name: STORAGE_KEYS.preferences,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        watchlist: state.watchlist,
        ratings: state.ratings,
        history: state.history,
        recentSearches: state.recentSearches,
        isMuted: state.isMuted,
      }),
    }
  )
);

// ============================================================
// SELECTORS
// ============================================================

export const selectWatchlist = (state: NetflixStore) => state.watchlist;
export const selectHistory = (state: NetflixStore) => state.history;
export const selectRecentSearches = (state: NetflixStore) => state.recentSearches;
export const selectIsModalOpen = (state: NetflixStore) => state.isModalOpen;
export const selectSelectedItem = (state: NetflixStore) => state.selectedItem;