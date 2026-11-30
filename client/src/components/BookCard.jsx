import { Link } from 'react-router-dom';

export default function BookCard({ book }) {
  return (
    <Link to={`/books/${book.id}`} className="block bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow p-4 border border-gray-200">
      <h3 className="text-lg font-bold text-gray-800 mb-1 truncate">{book.title}</h3>
      <p className="text-gray-600 mb-2">by {book.author}</p>
      <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
        {book.genre?.name || 'Unknown Genre'}
      </span>
      <p className="text-sm text-gray-500 mt-2">
        {book.availableCopies} / {book.totalCopies} available
      </p>
    </Link>
  );
}