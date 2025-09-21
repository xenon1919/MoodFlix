
import React, { useMemo } from 'react';
import { useMoodboard } from '../context/MoodboardContext';
import { PinnedMovie, MOODS } from '../types';
import { getMoviePosterUrl } from '../services/tmdbService';
import { PinnedIcon } from '../components/icons';

const PinnedMovieCard: React.FC<{ pinnedMovie: PinnedMovie; onUpdateMood: (movieId: number, newMood: string) => void; onUnpin: (movieId: number) => void }> = ({ pinnedMovie, onUpdateMood, onUnpin }) => {
  const { movie, mood } = pinnedMovie;

  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg overflow-hidden relative group">
        <img src={getMoviePosterUrl(movie.poster_path)} alt={movie.title} className="w-full aspect-[2/3] object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent p-4 flex flex-col justify-end">
            <h3 className="font-bold text-white text-lg leading-tight">{movie.title}</h3>
            <div className="mt-2">
                <select 
                    value={mood}
                    onChange={(e) => onUpdateMood(movie.id, e.target.value)}
                    className="w-full text-sm p-1 rounded bg-slate-100/80 dark:bg-slate-700/80 text-slate-800 dark:text-slate-200 border-transparent focus:ring-2 focus:ring-brand-primary focus:border-transparent"
                >
                    {MOODS.map(m => <option key={m} value={m}>{m}</option>)}
                </select>
            </div>
             <button 
                onClick={() => onUnpin(movie.id)}
                className="absolute top-2 right-2 p-1.5 rounded-full bg-red-600/80 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                title="Unpin movie"
            >
                <PinnedIcon className="w-5 h-5" />
            </button>
        </div>
    </div>
  );
};


const MoodboardPage: React.FC = () => {
  const { pinnedMovies, updateMood, unpinMovie } = useMoodboard();

  const moviesByMood = useMemo(() => {
    return pinnedMovies.reduce((acc, current) => {
      (acc[current.mood] = acc[current.mood] || []).push(current);
      return acc;
    }, {} as Record<string, PinnedMovie[]>);
  }, [pinnedMovies]);

  const sortedMoods = Object.keys(moviesByMood).sort();

  if (pinnedMovies.length === 0) {
    return (
      <div className="text-center py-20">
        <PinnedIcon className="w-24 h-24 mx-auto text-slate-300 dark:text-slate-600 mb-4" />
        <h1 className="text-3xl font-bold text-slate-800 dark:text-white">Your Moodboard is Empty</h1>
        <p className="text-slate-600 dark:text-slate-400 mt-2">Go explore and pin some movies to get started!</p>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8 text-slate-800 dark:text-white">My Moodboard</h1>
      <div className="space-y-12">
        {sortedMoods.map(mood => (
          <section key={mood}>
            <h2 className="text-2xl font-semibold mb-4 pb-2 border-b-2 border-brand-primary/50 text-slate-700 dark:text-slate-300">{mood}</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
              {moviesByMood[mood].map(pinnedMovie => (
                <PinnedMovieCard 
                  key={pinnedMovie.movie.id} 
                  pinnedMovie={pinnedMovie}
                  onUpdateMood={updateMood}
                  onUnpin={unpinMovie}
                />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};

export default MoodboardPage;
