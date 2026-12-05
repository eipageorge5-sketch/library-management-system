// @ts-nocheck
import React, { useState, useEffect } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function BookReviews({ bookId, user }) {
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch(API_URL + '/reviews/' + bookId)
      .then((res) => res.json())
      .then((data) => setReviews(data))
      .catch((err) => console.error('Failed to fetch reviews:', err));
  }, [bookId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user || !user.id) {
      alert('Please log in to leave a review.');
      return;
    }
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(API_URL + '/reviews', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer ' + token,
        },
        body: JSON.stringify({
          userId: user.id,
          bookId: bookId,
          rating: Number(rating),
          comment: comment,
        }),
      });
      if (response.ok) {
        setComment('');
        setRating(5);
        const updatedReviews = await fetch(API_URL + '/reviews/' + bookId).then((res) => res.json());
        setReviews(updatedReviews);
      } else {
        alert('Failed to submit review.');
      }
    } catch (error) {
      console.error('Error submitting review:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderStars = (num) => {
    let stars = '';
    for (let i = 0; i < num; i++) stars += '★';
    for (let i = num; i < 5; i++) stars += '☆';
    return stars;
  };

  return (
    <div className="mt-8 p-6 bg-gray-50 rounded-lg shadow">
      <h3 className="text-xl font-bold mb-4">Reviews & Ratings</h3>

      {user ? (
        <form onSubmit={handleSubmit} className="mb-6 p-4 bg-white rounded border">
          <h4 className="font-semibold mb-2">Leave a Review</h4>
          <div className="mb-3">
            <label className="block text-sm font-medium mb-1">Rating (1-5)</label>
            <select value={rating} onChange={(e) => setRating(e.target.value)} className="w-full p-2 border rounded">
              <option value="5">5 Stars</option>
              <option value="4">4 Stars</option>
              <option value="3">3 Stars</option>
              <option value="2">2 Stars</option>
              <option value="1">1 Star</option>
            </select>
          </div>
          <div className="mb-3">
            <label className="block text-sm font-medium mb-1">Comment</label>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              required
              className="w-full p-2 border rounded"
              rows="3"
              placeholder="What did you think of this book?"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? 'Submitting...' : 'Submit Review'}
          </button>
        </form>
      ) : (
        <p className="mb-6 text-gray-600 italic">Please log in to leave a review.</p>
      )}

      <div className="space-y-4">
        {reviews.length === 0 ? (
          <p className="text-gray-500">No reviews yet. Be the first to review!</p>
        ) : (
          reviews.map((review) => (
            <div key={review.id} className="p-4 bg-white rounded border">
              <div className="flex items-center mb-2">
                <span className="text-yellow-500 font-bold text-lg">
                  {renderStars(review.rating)}
                </span>
                <span className="text-xs text-gray-500 ml-2">
                  {new Date(review.createdAt).toLocaleDateString()}
                </span>
              </div>
              <p className="text-gray-800">{review.comment}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}