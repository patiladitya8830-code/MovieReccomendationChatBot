import React from 'react';

export default function Footer() {
  return (
    <footer className="w-full border-t border-white/10 bg-background py-6 mt-auto">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
        <p>&copy; {new Date().getFullYear()} CineAI. All rights reserved.</p>
        <p>Built for Movie Recommendations</p>
      </div>
    </footer>
  );
}
