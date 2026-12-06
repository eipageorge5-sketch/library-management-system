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

  // Note: If you have an AuthContext, import it here and use it to get the current user!
  // For now, we pass null, which will safely show the "Please log in" message in the reviews component.
    const currentUser = (() => {
    try {
      const raw =
        localStorage.getItem('user') ||
        localStorage.getItem('authUser') ||
        localStorage.getItem('currentUser');
      if (!raw) return null;
      const u = JSON.parse(raw);
      const id = u.id ?? u.userId ?? u.sub;
      return id ? { ...u, id } : null;
    } catch {
      return null;
    }
  })();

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

      {/* Main Book Card */}
      <article className="card border-l-4 border-l-brand-700 p-6 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h1 className="text-3xl font-serif font-semibold tracking-tight text-slate-900 md:text-4xl">
              {book.title}
            </h1>
            <p className="mt-2 text-lg text-slate-600">by {book.author}</p>
          </div>
          
          {/* Brass Accent Pill for Genre */}
          {book.genre?.name && (
            <span className="pill bg-brass-50 text-brass-600 ring-brass-100 whitespace-nowrap">
              {book.genre.name}
            </span>
          )}
        </div>

        <dl className="mt-8 divide-y divide-slate-200 border-y border-slate-200 text-sm">
          <div className="flex justify-between gap-4 py-3">
            <dt className="text-slate-500">ISBN</dt>
            <dd className="font-medium text-slate-900">{book.isbn}</dd>
          </div>
          <div className="flex justify-between gap-4 py-3">
            <dt className="text-slate-500">Total copies</dt>
            <dd className="font-medium text-slate-900">{book.totalCopies}</dd>
          </div>
          <div className="flex justify-between gap-4 py-3">
            <dt className="text-slate-500">Available copies</dt>
            <dd className={`font-semibold ${book.availableCopies > 0 ? 'text-emerald-700' : 'text-red-700'}`}>
              {book.availableCopies} {book.availableCopies === 1 ? 'copy' : 'copies'}
            </dd>
          </div>
        </dl>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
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

          <Link to="/space-booking" className="btn btn-secondary flex-1 py-3 text-center">
            Book Study Space
          </Link>
        </div>
      </article>

      {/* 🌟 ADVANCED FEATURE: Book Reviews Section 🌟 */}
      <div className="mt-8">
        <BookReviews bookId={book.id} user={currentUser} />
      </div>
    </div>
  );
}