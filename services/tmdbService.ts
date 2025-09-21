/// <reference types="vite/client" />
import { Movie, MovieDetails } from '../types';

const API_BASE_URL = 'https://api.themoviedb.org/3';
const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY;

if (!TMDB_API_KEY) {
  console.error(
    'TMDB_API_KEY environment variable not set. Please add it to your .env file.'
  );
}

async function fetchFromTMDB<T>(endpoint: string): Promise<T> {
  if (!TMDB_API_KEY) throw new Error('TMDb API Key is not configured.');

  const separator = endpoint.includes('?') ? '&' : '?';
  const fullUrl = `${API_BASE_URL}${endpoint}${separator}api_key=${TMDB_API_KEY}`;

  const response = await fetch(fullUrl);

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({
      message: 'An unknown API error occurred.',
    }));
    console.error('TMDb API Error:', errorData);
    throw new Error(
      `Failed to fetch from TMDb: ${
        errorData.status_message || response.statusText
      }`
    );
  }

  return response.json();
}

export const getPopularMovies = async (): Promise<Movie[]> => {
  const data = await fetchFromTMDB<{ results: Movie[] }>(
    '/movie/popular?language=en-US&page=1'
  );
  return data.results;
};

export const searchMovies = async (query: string): Promise<Movie[]> => {
  if (!query) return getPopularMovies();
  const data = await fetchFromTMDB<{ results: Movie[] }>(
    `/search/movie?query=${encodeURIComponent(query)}&language=en-US&page=1`
  );
  return data.results;
};

export const getMovieDetails = async (id: number): Promise<MovieDetails> => {
  return fetchFromTMDB<MovieDetails>(
    `/movie/${id}?language=en-US&append_to_response=credits`
  );
};

export const getMoviePosterUrl = (path: string | null, size = 'w500') =>
  path
    ? `https://image.tmdb.org/t/p/${size}${path}`
    : 'https://placehold.co/500x750/2d3748/ffffff?text=No+Image';
