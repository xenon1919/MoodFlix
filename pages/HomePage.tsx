
import React, { useState, useEffect, useCallback } from 'react';
import { Movie } from '../types';
import { getPopularMovies, searchMovies } from '../services/tmdbService';
import MovieCard from '../components/MovieCard';
import MovieDetailsModal from '../components/MovieDetailsModal';
import SearchBar from '../components/SearchBar';
import Spinner from '../components/Spinner';
import { useDebounce } from '../hooks/useDebounce';

const HomePage: React.FC = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  const fetchMovies = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const moviesData = debouncedSearchTerm
        ? await searchMovies(debouncedSearchTerm)
        : await getPopularMovies();
      setMovies(moviesData);
    } catch (err) {
      setError('Failed to fetch movies. Please check your TMDb API key and network connection.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [debouncedSearchTerm]);

  useEffect(() => {
    fetchMovies();
  }, [fetchMovies]);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-2 text-center text-slate-800 dark:text-white">Discover Movies</h1>
      <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 text-center">Find your next favorite film.</p>
      
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <Spinner className="w-16 h-16 border-4" />
        </div>
      ) : error ? (
        <div className="text-center text-red-500 bg-red-100 dark:bg-red-900/50 p-4 rounded-lg">{error}</div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          {movies.map(movie => (
            <MovieCard key={movie.id} movie={movie} onCardClick={setSelectedMovie} />
          ))}
        </div>
      )}

      {selectedMovie && (
        <MovieDetailsModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}
    </div>
  );
};

export default HomePage;
