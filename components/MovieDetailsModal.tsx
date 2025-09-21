
import React, { useState, useEffect } from 'react';
import { Movie, MovieDetails, MOODS } from '../types';
import { getMovieDetails, getMoviePosterUrl } from '../services/tmdbService';
import { useMoodboard } from '../context/MoodboardContext';
import { CloseIcon, PinIcon, PinnedIcon } from './icons';
import Spinner from './Spinner';

interface MovieDetailsModalProps {
  movie: Movie;
  onClose: () => void;
}

const MovieDetailsModal: React.FC<MovieDetailsModalProps> = ({ movie, onClose }) => {
  const [details, setDetails] = useState<MovieDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const { pinMovie, unpinMovie, isMoviePinned } = useMoodboard();
  const [selectedMood, setSelectedMood] = useState(MOODS[0]);

  useEffect(() => {
    const fetchDetails = async () => {
      setLoading(true);
      try {
        const movieDetails = await getMovieDetails(movie.id);
        setDetails(movieDetails);
      } catch (error) {
        console.error("Failed to fetch movie details:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [movie.id]);

  const handlePin = () => {
    if (details) {
      pinMovie(details, selectedMood);
    }
  };

  const handleUnpin = () => {
    if (details) {
      unpinMovie(details.id);
    }
  };

  const isPinned = details ? isMoviePinned(details.id) : false;

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 animate-fade-in" onClick={onClose}>
      <div
        className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-500 hover:text-slate-800 dark:hover:text-white transition-colors z-10"
        >
          <CloseIcon className="w-8 h-8" />
        </button>
        {loading ? (
          <div className="flex justify-center items-center h-96">
            <Spinner className="w-12 h-12 border-4" />
          </div>
        ) : !details ? (
          <div className="text-center p-8">Failed to load movie details.</div>
        ) : (
          <div className="md:flex">
            <div className="md:w-1/3">
              <img
                src={getMoviePosterUrl(details.poster_path)}
                alt={details.title}
                className="w-full h-full object-cover rounded-l-xl"
              />
            </div>
            <div className="md:w-2/3 p-6 md:p-8">
              <h2 className="text-3xl md:text-4xl font-bold mb-2 text-slate-900 dark:text-white">{details.title}</h2>
              <div className="flex items-center space-x-4 mb-4 text-sm text-slate-500 dark:text-slate-400">
                <span>{details.release_date.split('-')[0]}</span>
                <span>•</span>
                <span>{details.genres.map(g => g.name).join(', ')}</span>
                <span>•</span>
                <span className="font-bold text-yellow-500">★ {details.vote_average.toFixed(1)}</span>
              </div>
              <p className="mb-6">{details.overview}</p>

              <h3 className="font-semibold text-lg mb-2">Top Cast</h3>
              <div className="flex flex-wrap gap-4 mb-6">
                {details.credits.cast.slice(0, 5).map(actor => (
                  <div key={actor.name} className="text-center">
                    <img
                      src={getMoviePosterUrl(actor.profile_path, 'w185')}
                      alt={actor.name}
                      className="w-20 h-20 rounded-full object-cover mx-auto mb-1 shadow-md"
                    />
                    <span className="text-xs">{actor.name}</span>
                  </div>
                ))}
              </div>

              <div className="mt-auto pt-6 border-t border-slate-200 dark:border-slate-700">
                {isPinned ? (
                  <button
                    onClick={handleUnpin}
                    className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-lg font-semibold bg-red-600 text-white hover:bg-red-700 transition-colors"
                  >
                    <PinnedIcon />
                    <span>Remove from Moodboard</span>
                  </button>
                ) : (
                  <div className="flex flex-col sm:flex-row gap-4">
                    <select
                      value={selectedMood}
                      onChange={(e) => setSelectedMood(e.target.value)}
                      className="flex-grow px-4 py-3 rounded-lg bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 focus:outline-none focus:ring-2 focus:ring-brand-primary"
                    >
                      {MOODS.map(mood => (
                        <option key={mood} value={mood}>{mood}</option>
                      ))}
                    </select>
                    <button
                      onClick={handlePin}
                      className="flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-lg font-semibold bg-brand-primary text-white hover:bg-brand-secondary transition-colors"
                    >
                      <PinIcon />
                      <span>Pin to Moodboard</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieDetailsModal;
