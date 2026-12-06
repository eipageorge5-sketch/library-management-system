// @ts-nocheck
import React, { useState, useEffect } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function BookReviews({ bookId, user }) {
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(false);

    useEffect(() => {
    let active = true;
    fetch(API_URL + '/reviews/' + bookId)
      .then((res) => {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then((data) => {
        if (active) setReviews(Array.isArray(data) ? data : []);
      })
      .catch((err) => {
        console.error('Failed to fetch reviews:', err);
        if (active) setReviews([]);
      });
    return () => { active = false; };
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
    <section className="mt-10">
      <h3 className="mb-5 border-b border-slate-200 pb-3 text-2xl">Reviews & Ratings</h3>

      {user ? (
        <form onSubmit={handleSubmit} className="card mb-6 p-5">
          <h4 className="mb-4 font-serif text-lg font-semibold text-slate-900">Leave a Review</h4>
          <div className="mb-4">
            <label htmlFor="review-rating" className="label">Rating (1-5)</label>
            <select id="review-rating" value={rating} onChange={(e) => setRating(e.target.value)} className="field">
              <option value="5">5 Stars</option>
              <option value="4">4 Stars</option>
              <option value="3">3 Stars</option>
              <option value="2">2 Stars</option>
              <option value="1">1 Star</option>
            </select>
          </div>
          <div className="mb-4">
            <label htmlFor="review-comment" className="label">Comment</label>
            <textarea
              id="review-comment"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              required
              className="field"
              rows="3"
              placeholder="What did you think of this book?"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary"
          >
            {loading ? 'Submitting...' : 'Submit Review'}
          </button>
        </form>
      ) : (
        <p className="alert mb-6 border-slate-200 bg-white text-slate-600">Please log in to leave a review.</p>
      )}

      <div className="space-y-4">
        {reviews.length === 0 ? (
          <p className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-8 text-center text-slate-500">No reviews yet. Be the first to review!</p>
        ) : (
          reviews.map((review) => (
            <div key={review.id} className="card p-5">
              <div className="mb-2 flex items-center">
                <span className="text-lg tracking-wider text-brass-500" aria-label={`${review.rating} out of 5 stars`}>
                  {renderStars(review.rating)}
                </span>
                <span className="ml-3 text-xs text-slate-500">
                  {new Date(review.createdAt).toLocaleDateString()}
                </span>
              </div>
              <p className="text-slate-700">{review.comment}</p>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
