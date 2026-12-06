import { useState, useEffect } from 'react';

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    // Schedule the search after 400ms
    const timer = setTimeout(() => {
      onSearch(query);
    }, 400);

    // Cleanup: cancel the previous timer if the user types again
    return () => clearTimeout(timer);
  }, [query, onSearch]);

  return (
    <div className="relative w-full md:max-w-md md:flex-1">
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
      <input
        type="text"
        placeholder="Search by title or author..."
        aria-label="Search by title or author"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="field pl-10"
      />
    </div>
  );
}
