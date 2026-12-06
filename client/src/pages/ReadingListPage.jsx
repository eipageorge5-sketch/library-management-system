import { Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext';

export default function ReadingListPage() {
  const { readingList, dispatch } = useReadingList();

  const handleRemove = (bookId) => {
    dispatch({ type: 'REMOVE_BOOK', payload: { id: bookId } });
  };

  const handleClear = () => {
    dispatch({ type: 'CLEAR_LIST' });
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <Link to="/" className="link mb-6 inline-block text-sm">
        &larr; Back to Catalog
      </Link>
      
      <div className="mb-6 flex items-center justify-between gap-4">
        <h1 className="text-3xl">My Reading List</h1>
        {readingList.length > 0 && (
          <button
            onClick={handleClear}
            className="btn btn-danger btn-sm"
          >
            Clear All
          </button>
        )}
      </div>

      {readingList.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
          <p className="mb-3 text-lg text-slate-600">Your reading list is empty.</p>
          <Link to="/" className="link">
            Browse the catalog to add books
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {readingList.map((book) => (
            <div
              key={book.id}
              className="flex items-center justify-between gap-4 rounded-xl border border-l-4 border-slate-200 border-l-brand-700 bg-white p-5 shadow-sm"
            >
              <div className="min-w-0">
                <h3 className="font-serif text-lg font-semibold text-slate-900">{book.title}</h3>
                <p className="text-sm text-slate-600">by {book.author}</p>
                <span className="pill mt-2">
                  {book.genre?.name || 'Unknown Genre'}
                </span>
              </div>
              <button
                onClick={() => handleRemove(book.id)}
                className="btn btn-danger btn-sm shrink-0"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
