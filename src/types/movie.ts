// ============================================================
// NETFLIX CLONE - TYPE DEFINITIONS
// ============================================================

// Base Movie Type
export interface Movie {
  id: number;
  title: string;
  original_title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  vote_count: number;
  popularity: number;
  adult: boolean;
  genre_ids: number[];
  original_language: string;
  video: boolean;
  media_type?: 'movie' | 'tv';
}

// TV Show Type
export interface TVShow {
  id: number;
  name: string;
  original_name: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  first_air_date: string;
  vote_average: number;
  vote_count: number;
  popularity: number;
  genre_ids: number[];
  origin_country: string[];
  original_language: string;
  media_type?: 'movie' | 'tv';
}

// Combined Media Type
export type MediaItem = (Movie | TVShow) & { media_type: 'movie' | 'tv' };

// Movie Detail (extended)
export interface MovieDetail extends Movie {
  budget: number;
  revenue: number;
  runtime: number;
  status: string;
  tagline: string;
  genres: Genre[];
  production_companies: ProductionCompany[];
  production_countries: ProductionCountry[];
  spoken_languages: SpokenLanguage[];
  belongs_to_collection: Collection | null;
  homepage: string;
  imdb_id: string;
  videos?: VideoResults;
  credits?: Credits;
  similar?: MovieResults;
  recommendations?: MovieResults;
  images?: ImageResults;
}

// TV Show Detail
export interface TVShowDetail extends TVShow {
  created_by: Creator[];
  episode_run_time: number[];
  genres: Genre[];
  homepage: string;
  in_production: boolean;
  languages: string[];
  last_air_date: string;
  last_episode_to_air: Episode | null;
  next_episode_to_air: Episode | null;
  networks: Network[];
  number_of_episodes: number;
  number_of_seasons: number;
  production_companies: ProductionCompany[];
  seasons: Season[];
  status: string;
  tagline: string;
  type: string;
  videos?: VideoResults;
  credits?: Credits;
  similar?: TVShowResults;
  recommendations?: TVShowResults;
}

// Genre
export interface Genre {
  id: number;
  name: string;
}

// Video (Trailer, Teaser, etc)
export interface Video {
  id: string;
  iso_639_1: string;
  iso_3166_1: string;
  key: string;
  name: string;
  site: string;
  size: number;
  type: 'Trailer' | 'Teaser' | 'Clip' | 'Featurette' | 'Behind the Scenes' | 'Bloopers';
  official: boolean;
  published_at: string;
}

export interface VideoResults {
  results: Video[];
}

// Cast & Crew
export interface Cast {
  id: number;
  name: string;
  original_name: string;
  character: string;
  profile_path: string | null;
  order: number;
  known_for_department: string;
}

export interface Crew {
  id: number;
  name: string;
  original_name: string;
  job: string;
  department: string;
  profile_path: string | null;
}

export interface Credits {
  cast: Cast[];
  crew: Crew[];
}

// Images
export interface ImageItem {
  aspect_ratio: number;
  file_path: string;
  height: number;
  width: number;
  vote_average: number;
  vote_count: number;
}

export interface ImageResults {
  backdrops: ImageItem[];
  posters: ImageItem[];
  logos: ImageItem[];
}

// Production
export interface ProductionCompany {
  id: number;
  logo_path: string | null;
  name: string;
  origin_country: string;
}

export interface ProductionCountry {
  iso_3166_1: string;
  name: string;
}

export interface SpokenLanguage {
  english_name: string;
  iso_639_1: string;
  name: string;
}

// Collection
export interface Collection {
  id: number;
  name: string;
  poster_path: string | null;
  backdrop_path: string | null;
}

// TV Specific
export interface Creator {
  id: number;
  name: string;
  profile_path: string | null;
}

export interface Episode {
  id: number;
  name: string;
  overview: string;
  air_date: string;
  episode_number: number;
  season_number: number;
  still_path: string | null;
  vote_average: number;
  runtime: number;
}

export interface Season {
  id: number;
  name: string;
  overview: string;
  poster_path: string | null;
  season_number: number;
  episode_count: number;
  air_date: string;
}

export interface Network {
  id: number;
  name: string;
  logo_path: string | null;
  origin_country: string;
}

// API Response Types
export interface MovieResults {
  page: number;
  results: Movie[];
  total_pages: number;
  total_results: number;
}

export interface TVShowResults {
  page: number;
  results: TVShow[];
  total_pages: number;
  total_results: number;
}

export interface MultiSearchResults {
  page: number;
  results: MediaItem[];
  total_pages: number;
  total_results: number;
}

// Review
export interface Review {
  id: string;
  author: string;
  author_details: {
    name: string;
    username: string;
    avatar_path: string | null;
    rating: number | null;
  };
  content: string;
  created_at: string;
  updated_at: string;
  url: string;
}

export interface ReviewResults {
  page: number;
  results: Review[];
  total_pages: number;
  total_results: number;
}

// User Types (Local)
export interface WatchlistItem {
  id: number;
  media_type: 'movie' | 'tv';
  title: string;
  poster_path: string | null;
  backdrop_path: string | null;
  vote_average: number;
  addedAt: number;
}

export interface UserRating {
  id: number;
  media_type: 'movie' | 'tv';
  rating: number;
  createdAt: number;
}

export interface WatchHistory {
  id: number;
  media_type: 'movie' | 'tv';
  title: string;
  poster_path: string | null;
  progress: number; // 0-100
  lastWatched: number;
}

// Category Row Type
export interface CategoryRow {
  id: string;
  title: string;
  endpoint: string;
  mediaType?: 'movie' | 'tv' | 'all';
}