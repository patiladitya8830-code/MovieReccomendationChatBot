import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Film } from 'lucide-react';

export default function Header() {
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold tracking-tight hover:opacity-80 transition-opacity">
          <Film className="w-6 h-6 text-primary" />
          <span>Cine<span className="text-primary">AI</span></span>
        </Link>
        
        <nav className="flex items-center gap-6 text-sm font-medium">
          <Link 
            to="/" 
            className={`transition-colors hover:text-white ${location.pathname === '/' ? 'text-white' : 'text-gray-400'}`}
          >
            Home
          </Link>
        </nav>
      </div>
    </header>
  );
}
