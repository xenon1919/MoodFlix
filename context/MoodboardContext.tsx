
import React, { createContext, useContext, ReactNode, useCallback } from 'react';
import { PinnedMovie, MovieDetails } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';

interface MoodboardContextType {
  pinnedMovies: PinnedMovie[];
  pinMovie: (movie: MovieDetails, mood: string) => void;
  unpinMovie: (movieId: number) => void;
  isMoviePinned: (movieId: number) => boolean;
  updateMood: (movieId: number, newMood: string) => void;
  addBatchToMoodboard: (movies: MovieDetails[], mood: string) => void;
}

const MoodboardContext = createContext<MoodboardContextType | undefined>(undefined);

export const MoodboardProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [pinnedMovies, setPinnedMovies] = useLocalStorage<PinnedMovie[]>('pinnedMovies', []);

  const isMoviePinned = useCallback((movieId: number): boolean => {
    return pinnedMovies.some(p => p.movie.id === movieId);
  }, [pinnedMovies]);

  const pinMovie = useCallback((movie: MovieDetails, mood: string): void => {
    if (!isMoviePinned(movie.id)) {
      setPinnedMovies(prev => [...prev, { movie, mood }]);
    }
  }, [isMoviePinned, setPinnedMovies]);

  const unpinMovie = useCallback((movieId: number): void => {
    setPinnedMovies(prev => prev.filter(p => p.movie.id !== movieId));
  }, [setPinnedMovies]);

  const updateMood = useCallback((movieId: number, newMood: string): void => {
    setPinnedMovies(prev => 
      prev.map(p => p.movie.id === movieId ? { ...p, mood: newMood } : p)
    );
  }, [setPinnedMovies]);

  const addBatchToMoodboard = useCallback((movies: MovieDetails[], mood: string): void => {
    const newPinnedMovies = movies
      .filter(movie => !isMoviePinned(movie.id))
      .map(movie => ({ movie, mood }));
    
    if (newPinnedMovies.length > 0) {
      setPinnedMovies(prev => [...prev, ...newPinnedMovies]);
    }
  }, [isMoviePinned, setPinnedMovies]);

  return (
    <MoodboardContext.Provider value={{ pinnedMovies, pinMovie, unpinMovie, isMoviePinned, updateMood, addBatchToMoodboard }}>
      {children}
    </MoodboardContext.Provider>
  );
};

export const useMoodboard = (): MoodboardContextType => {
  const context = useContext(MoodboardContext);
  if (context === undefined) {
    throw new Error('useMoodboard must be used within a MoodboardProvider');
  }
  return context;
};
