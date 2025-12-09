// ============================================================
// HOME PAGE
// ============================================================

'use client';

import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/home/Hero';
import { CategoryRow } from '@/components/home/CategoryRow';
import { MovieModal } from '@/components/movie/MovieModal';
import { HeroSkeleton } from '@/components/common/Skeleton';
import { useTrending } from '@/hooks/useSearch';
import { useNetflixOriginals, useTopRatedTVShows } from '@/hooks/useTVShows';
import { useTopRatedMovies, usePopularMovies, useMoviesByGenre } from '@/hooks/useMovies';
import type { MediaItem } from '@/types/movie';

export default function HomePage() {
  const { items: trendingItems = [], isLoading: trendingLoading } = useTrending('week');
  const { shows: netflixOriginals = [], isLoading: originalsLoading } = useNetflixOriginals();
  const { movies: topRatedMovies = [], isLoading: topRatedLoading } = useTopRatedMovies();
  const { movies: popularMovies = [], isLoading: popularLoading } = usePopularMovies();
  const { shows: topRatedTV = [], isLoading: topTVLoading } = useTopRatedTVShows();
  const { movies: actionMovies = [], isLoading: actionLoading } = useMoviesByGenre(28);
  const { movies: comedyMovies = [], isLoading: comedyLoading } = useMoviesByGenre(35);
  const { movies: horrorMovies = [], isLoading: horrorLoading } = useMoviesByGenre(27);
  const { movies: romanceMovies = [], isLoading: romanceLoading } = useMoviesByGenre(10749);
  const { movies: documentaries = [], isLoading: docsLoading } = useMoviesByGenre(99);

  // Safe hero items with fallback
  const heroItems = Array.isArray(trendingItems) && trendingItems.length > 0
    ? (trendingItems.slice(0, 5) as MediaItem[])
    : [];

  return (
    <div className="min-h-screen bg-[#141414]">
      <Navbar />
      {trendingLoading ? <HeroSkeleton /> : heroItems.length > 0 && <Hero items={heroItems} />}

      <div className="relative z-10 -mt-32 pb-20">
        <CategoryRow
          title="Trending Now"
          items={(trendingItems || []) as MediaItem[]}
          isLoading={trendingLoading}
        />
        <CategoryRow
          title="Netflix Originals"
          items={(netflixOriginals || []) as MediaItem[]}
          isLoading={originalsLoading}
          variant="large"
        />
        <CategoryRow
          title="Top 10 Movies Today"
          items={(topRatedMovies || []) as MediaItem[]}
          isLoading={topRatedLoading}
          variant="top10"
        />
        <CategoryRow
          title="Popular on Netflix"
          items={(popularMovies || []) as MediaItem[]}
          isLoading={popularLoading}
        />
        <CategoryRow
          title="Action Movies"
          items={(actionMovies || []) as MediaItem[]}
          isLoading={actionLoading}
        />
        <CategoryRow
          title="Comedy Movies"
          items={(comedyMovies || []) as MediaItem[]}
          isLoading={comedyLoading}
        />
        <CategoryRow
          title="Horror Movies"
          items={(horrorMovies || []) as MediaItem[]}
          isLoading={horrorLoading}
        />
        <CategoryRow
          title="Romance Movies"
          items={(romanceMovies || []) as MediaItem[]}
          isLoading={romanceLoading}
        />
        <CategoryRow
          title="Top Rated TV Shows"
          items={(topRatedTV || []) as MediaItem[]}
          isLoading={topTVLoading}
        />
        <CategoryRow
          title="Documentaries"
          items={(documentaries || []) as MediaItem[]}
          isLoading={docsLoading}
        />
      </div>

      <Footer />
      <MovieModal />
    </div>
  );
}