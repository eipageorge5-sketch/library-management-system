import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { useReadingList } from '../context/ReadingListContext';
import BookReviews from '../components/BookReviews';

export default function BookDetail() {
  const { id } = useParams();
  const { readingList, dispatch } = useReadingList();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/books/${id}`);
        setBook(res.data);
      } catch (err) {
        setError('Book not found or failed to load.');
      } finally {
        setLoading(false);
      }
    };
    fetchBook();
  }, [id]);

  const isInReadingList = readingList.some((b) => b.id === book?.id);

  const handleAddToReadingList = () => {
    dispatch({ type: 'ADD_BOOK', payload: book });
  };

  if (loading) return <p className="p-6 text-center">Loading book details...</p>;
  if (error) return <p className="p-6 text-center text-red-500">{error}</p>;
  if (!book) return <p className="p-6 text-center">Book not found.</p>;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <Link to="/" className="text-blue-600 hover:underline mb-4 inline-block">
        &larr; Back to Catalog
      </Link>
      
      <h1 className="text-4xl font-bold text-gray-900 mb-2">{book.title}</h1>
      <p className="text-xl text-gray-600 mb-6">by {book.author}</p>
      
      <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 space-y-3 mb-6">
        <p><strong>ISBN:</strong> {book.isbn}</p>
        <p><strong>Genre:</strong> {book.genre?.name || 'Unknown'}</p>
        <p><strong>Total Copies:</strong> {book.totalCopies}</p>
        <p><strong>Available Copies:</strong> <span className="text-green-600 font-semibold">{book.availableCopies}</span></p>
      </div>

      <div className="flex gap-4">
        <button
          onClick={handleAddToReadingList}
          disabled={isInReadingList}
          className={`flex-1 py-3 px-6 rounded-lg font-medium transition-colors ${
            isInReadingList
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-blue-600 text-white hover:bg-blue-700'
          }`}
        >
          {isInReadingList ? '✓ Already in Reading List' : 'Add to Reading List'}
        </button>

        <Link
          to="/space-booking"
          className="flex-1 py-3 px-6 rounded-lg font-medium text-center bg-green-600 text-white hover:bg-green-700 transition-colors"
        >
          Book Study Space
        </Link>
      </div>
    </div>
  );
}