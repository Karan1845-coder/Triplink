import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { MoonIcon, SunIcon } from '@heroicons/react/24/solid';
import './index.css';

import Landing from './pages/Landing.jsx';
import Auth from './pages/Auth.jsx';
import Onboarding from './pages/Onboarding.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Profile from './pages/Profile.jsx';
import Requests from './pages/Requests.jsx';
import Chat from './pages/Chat.jsx';
import AiMatch from './pages/AiMatch.jsx';
import Safety from './pages/Safety.jsx';
import Admin from './pages/Admin.jsx';

function ThemeToggle() {
  const [dark, setDark] = useState(() => localStorage.getItem('theme') === 'dark');
  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [dark]);
  return (
    <button
      aria-label="Toggle theme"
      onClick={() => setDark((v) => !v)}
      className="inline-flex items-center gap-2 rounded-full px-3 py-2 glass hover:scale-105 transition transform"
    >
      {dark ? <SunIcon className="h-5 w-5" /> : <MoonIcon className="h-5 w-5" />}
      <span className="text-sm">{dark ? 'Light' : 'Dark'}</span>
    </button>
  );
}

function Shell() {
  return (
    <div className="min-h-screen">
      <header className="flex items-center justify-between p-4">
        <Link to="/" className="text-2xl font-bold">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-400 to-sky-500">TripLink</span>
        </Link>
        <nav className="flex items-center gap-3">
          <Link to="/dashboard" className="hover:underline">Dashboard</Link>
          <Link to="/requests" className="hover:underline">Requests</Link>
          <Link to="/chat" className="hover:underline">Chat</Link>
          <ThemeToggle />
        </nav>
      </header>
      <main className="p-4">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profile/:id" element={<Profile />} />
          <Route path="/requests" element={<Requests />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/ai-match" element={<AiMatch />} />
          <Route path="/safety" element={<Safety />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Toaster position="top-center" />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Shell />
    </BrowserRouter>
  );
}
