import { Link } from 'react-router-dom';

export default function BookCard({ book }) {
  const inStock = book.availableCopies > 0;

  return (
    <Link
      to={`/books/${book.id}`}
      className="group flex h-full flex-col rounded-xl border border-l-4 border-slate-200 border-l-brand-700 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
    >
      <h3 className="line-clamp-2 font-serif text-lg font-semibold leading-snug text-slate-900 group-hover:text-brand-700">
        {book.title}
      </h3>
      <p className="mt-1 text-sm text-slate-600">by {book.author}</p>

      <div className="mb-4 mt-3">
        <span className="pill">{book.genre?.name || 'Unknown Genre'}</span>
      </div>

      <p className="mt-auto flex items-center gap-2 border-t border-slate-100 pt-4 text-sm text-slate-500">
        <span
          aria-hidden="true"
          className={`h-2 w-2 rounded-full ${inStock ? 'bg-emerald-500' : 'bg-red-500'}`}
        />
        {book.availableCopies} / {book.totalCopies} available
      </p>
    </Link>
  );
}
