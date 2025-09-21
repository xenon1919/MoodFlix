
import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { MoonIcon, SunIcon, WandIcon } from './icons';
import { generateRandomMoodboard } from '../services/geminiService';
import { searchMovies, getMovieDetails } from '../services/tmdbService';
import { useMoodboard } from '../context/MoodboardContext';
import Spinner from './Spinner';

const Header: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(() => document.documentElement.classList.contains('dark'));
  const [isGenerating, setIsGenerating] = useState(false);
  const { addBatchToMoodboard } = useMoodboard();
  const navigate = useNavigate();

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

  const handleSurpriseMe = async () => {
    setIsGenerating(true);
    try {
        const { moodName, movies: geminiMovies } = await generateRandomMoodboard();
        
        const moviePromises = geminiMovies.map(async (geminiMovie) => {
            const searchResults = await searchMovies(`${geminiMovie.title} ${geminiMovie.year}`);
            if (searchResults.length > 0) {
                // Find the best match, simple logic for now
                const bestMatch = searchResults.find(m => m.title.toLowerCase().includes(geminiMovie.title.toLowerCase())) || searchResults[0];
                return getMovieDetails(bestMatch.id);
            }
            return null;
        });

        const movieDetails = (await Promise.all(moviePromises)).filter(Boolean);
        
        if (movieDetails.length > 0) {
            addBatchToMoodboard(movieDetails as any, moodName);
            navigate('/moodboard');
        } else {
            alert("Could not find movies for the generated mood. Please try again!");
        }

    } catch (error) {
        console.error("Failed to generate and fetch surprise moodboard:", error);
        alert("An error occurred while creating your surprise. Please try again.");
    } finally {
        setIsGenerating(false);
    }
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
      isActive
        ? 'bg-brand-primary text-white'
        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
    }`;

  return (
    <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm sticky top-0 z-40 shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <NavLink to="/" className="text-2xl font-bold text-brand-primary">
              Moodflix
            </NavLink>
            <nav className="hidden md:flex items-center space-x-4">
              <NavLink to="/" className={navLinkClass}>
                Explore
              </NavLink>
              <NavLink to="/moodboard" className={navLinkClass}>
                My Moodboard
              </NavLink>
            </nav>
          </div>
          <div className="flex items-center space-x-4">
            <button
                onClick={handleSurpriseMe}
                disabled={isGenerating}
                className="flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium bg-gradient-to-r from-purple-500 to-indigo-600 text-white hover:from-purple-600 hover:to-indigo-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-wait"
            >
                {isGenerating ? <Spinner /> : <WandIcon className="w-5 h-5" />}
                <span>{isGenerating ? 'Generating...' : 'Surprise Me'}</span>
            </button>

            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              aria-label="Toggle dark mode"
            >
              {isDarkMode ? <SunIcon className="w-6 h-6 text-yellow-400" /> : <MoonIcon className="w-6 h-6 text-slate-600" />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
