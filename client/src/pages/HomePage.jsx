import { useState, useEffect } from 'react';
import axios from 'axios';
import BookGrid from '../components/BookGrid';
import SearchBar from '../components/SearchBar';

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [genreId, setGenreId] = useState('');
  const [sortBy, setSortBy] = useState('');
  const [genres, setGenres] = useState([]);

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_URL}/genres`)
      .then((res) => setGenres(res.data))
      .catch((err) => console.error('Failed to load genres', err));
  }, []);

  return (
    <div>
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl">Library Catalog</h1>
          <p className="mt-2 max-w-2xl text-slate-600">
            Search the collection, check availability and save books to your reading list.
          </p>

          <div className="mt-6 flex flex-col gap-3 md:flex-row md:items-center">
        <SearchBar onSearch={setSearchQuery} />
        
        <select 
          value={genreId} 
          onChange={(e) => setGenreId(e.target.value)}
          aria-label="Filter by genre"
          className="field md:w-48"
        >
          <option value="">All Genres</option>
          {genres.map((g) => (
            <option key={g.id} value={g.id}>{g.name}</option>
          ))}
        </select>

        <select 
          value={sortBy} 
          onChange={(e) => setSortBy(e.target.value)}
          aria-label="Sort books"
          className="field md:w-48"
        >
          <option value="">Sort By...</option>
          <option value="title">Title (A-Z)</option>
          <option value="author">Author (A-Z)</option>
        </select>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <BookGrid searchQuery={searchQuery} genreId={genreId} sortBy={sortBy} />
      </div>
    </div>
  );
}
