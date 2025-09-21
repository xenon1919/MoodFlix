
import React from 'react';
import { Movie } from '../types';
import { getMoviePosterUrl } from '../services/tmdbService';

interface MovieCardProps {
  movie: Movie;
  onCardClick: (movie: Movie) => void;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie, onCardClick }) => {
  const posterUrl = getMoviePosterUrl(movie.poster_path);
  const releaseYear = movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A';

  return (
    <div
      className="bg-white dark:bg-slate-800 rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 cursor-pointer group"
      onClick={() => onCardClick(movie)}
    >
      <div className="relative">
        <img src={posterUrl} alt={movie.title} className="w-full h-auto aspect-[2/3] object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      <div className="p-4">
        <h3 className="font-bold text-lg truncate text-slate-800 dark:text-white">{movie.title}</h3>
        <p className="text-sm text-slate-500 dark:text-slate-400">{releaseYear}</p>
      </div>
    </div>
  );
};

export default MovieCard;
