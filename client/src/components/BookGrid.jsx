import { useState, useEffect } from 'react';
import axios from 'axios';
import BookCard from './BookCard';

export default function BookGrid({ searchQuery, genreId, sortBy }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBooks = async () => {
      setLoading(true);
      setError(null);
      try {
        const params = {};
        if (searchQuery) params.search = searchQuery;
        if (genreId) params.genreId = genreId;

        // Fetch from backend
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/books`, { params });
        
        // Our backend returns { data: [...], meta: {...} }
        let fetchedBooks = res.data.data || res.data; 

        // Stretch Goal: Client-side sorting
        if (sortBy === 'title') {
          fetchedBooks.sort((a, b) => a.title.localeCompare(b.title));
        } else if (sortBy === 'author') {
          fetchedBooks.sort((a, b) => a.author.localeCompare(b.author));
        }

        setBooks(fetchedBooks);
      } catch (err) {
        setError('Failed to load books. Please ensure the backend is running.');
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, [searchQuery, genreId, sortBy]);

  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-44 animate-pulse rounded-xl bg-slate-200/70"></div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div role="alert" className="alert alert-error mx-auto mt-4 max-w-xl text-center">
        {error}
      </div>
    );
  }

  if (books.length === 0) {
    return (
      <div className="mx-auto mt-4 max-w-xl rounded-xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
        <p className="text-slate-600">No books found matching your criteria.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
}
