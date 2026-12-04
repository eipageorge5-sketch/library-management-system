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
    <div className="p-6 max-w-4xl mx-auto">
      <Link to="/" className="text-blue-600 hover:underline mb-4 inline-block">
        &larr; Back to Catalog
      </Link>
      
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">My Reading List</h1>
        {readingList.length > 0 && (
          <button
            onClick={handleClear}
            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
          >
            Clear All
          </button>
        )}
      </div>

      {readingList.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg mb-4">Your reading list is empty.</p>
          <Link to="/" className="text-blue-600 hover:underline">
            Browse the catalog to add books
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {readingList.map((book) => (
            <div
              key={book.id}
              className="bg-white p-4 rounded-lg shadow-md border border-gray-200 flex justify-between items-center"
            >
              <div>
                <h3 className="text-lg font-bold text-gray-800">{book.title}</h3>
                <p className="text-gray-600">by {book.author}</p>
                <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full mt-1">
                  {book.genre?.name || 'Unknown Genre'}
                </span>
              </div>
              <button
                onClick={() => handleRemove(book.id)}
                className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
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