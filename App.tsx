
import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import MoodboardPage from './pages/MoodboardPage';
import { MoodboardProvider } from './context/MoodboardContext';

function App() {
  return (
    <HashRouter>
      <MoodboardProvider>
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 transition-colors duration-300">
          <Header />
          <main className="container mx-auto px-4 py-8">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/moodboard" element={<MoodboardPage />} />
            </Routes>
          </main>
        </div>
      </MoodboardProvider>
    </HashRouter>
  );
}

export default App;
