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

  if (loading) return <p className="p-10 text-center text-slate-500">Loading book details...</p>;
  if (error) return <div role="alert" className="alert alert-error mx-auto mt-10 max-w-xl text-center">{error}</div>;
  if (!book) return <p className="p-10 text-center text-slate-500">Book not found.</p>;

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <Link to="/" className="link mb-6 inline-block text-sm">
        &larr; Back to Catalog
      </Link>

      <article className="card border-l-4 border-l-brand-700 p-6 sm:p-8">
        <h1 className="text-3xl md:text-4xl">{book.title}</h1>
        <p className="mt-2 text-lg text-slate-600">by {book.author}</p>

        <dl className="mt-6 divide-y divide-slate-200 border-y border-slate-200 text-sm">
          <div className="flex justify-between gap-4 py-3">
            <dt className="text-slate-500">ISBN</dt>
            <dd className="font-medium text-slate-900">{book.isbn}</dd>
          </div>
          <div className="flex justify-between gap-4 py-3">
            <dt className="text-slate-500">Genre</dt>
            <dd className="font-medium text-slate-900">{book.genre?.name || 'Unknown'}</dd>
          </div>
          <div className="flex justify-between gap-4 py-3">
            <dt className="text-slate-500">Total copies</dt>
            <dd className="font-medium text-slate-900">{book.totalCopies}</dd>
          </div>
          <div className="flex justify-between gap-4 py-3">
            <dt className="text-slate-500">Available copies</dt>
            <dd className={`font-semibold ${book.availableCopies > 0 ? 'text-emerald-700' : 'text-red-700'}`}>
              {book.availableCopies}
            </dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button
            onClick={handleAddToReadingList}
            disabled={isInReadingList}
            className={`btn flex-1 py-3 ${
              isInReadingList
                ? 'border-slate-200 bg-slate-100 text-slate-600 disabled:opacity-100'
                : 'btn-primary'
            }`}
          >
            {isInReadingList ? '✓ Already in Reading List' : 'Add to Reading List'}
          </button>

          <Link to="/space-booking" className="btn btn-secondary flex-1 py-3">
            Book Study Space
          </Link>
        </div>
      </article>
    </div>
  );
}
