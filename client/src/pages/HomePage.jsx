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
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Library Catalog</h1>
      
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <SearchBar onSearch={setSearchQuery} />
        
        <select 
          value={genreId} 
          onChange={(e) => setGenreId(e.target.value)}
          className="p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 md:w-48"
        >
          <option value="">All Genres</option>
          {genres.map((g) => (
            <option key={g.id} value={g.id}>{g.name}</option>
          ))}
        </select>

        <select 
          value={sortBy} 
          onChange={(e) => setSortBy(e.target.value)}
          className="p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 md:w-48"
        >
          <option value="">Sort By...</option>
          <option value="title">Title (A-Z)</option>
          <option value="author">Author (A-Z)</option>
        </select>
      </div>

      <BookGrid searchQuery={searchQuery} genreId={genreId} sortBy={sortBy} />
    </div>
  );
}