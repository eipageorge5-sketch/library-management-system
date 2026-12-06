import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function SpaceBookingPage() {
  const [form, setForm] = useState({
    spaceId: '',
    date: '',
    startTime: '',
    endTime: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // For now, just show a success message
    // Next week, this will POST to your NestJS backend
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ spaceId: '', date: '', startTime: '', endTime: '' });
    }, 3000);
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
      <Link to="/" className="link mb-6 inline-block text-sm">
        &larr; Back to Catalog
      </Link>
      
      <h1 className="mb-6 text-3xl">Book a Study Space</h1>
      
      {submitted && (
        <div role="status" className="alert alert-success mb-6">
          Booking request submitted successfully! (Backend integration coming next week)
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="card space-y-6 p-6 sm:p-8">
        <div>
          <label htmlFor="spaceId" className="label">
            Select Study Space
          </label>
          <select
            id="spaceId"
            name="spaceId"
            value={form.spaceId}
            onChange={handleChange}
            required
            className="field"
          >
            <option value="">Choose a space...</option>
            <option value="1">Room A - 4 seats available</option>
            <option value="2">Room B - 6 seats available</option>
            <option value="3">Quiet Zone - 2 seats available</option>
            <option value="4">Group Study Room - 8 seats available</option>
          </select>
        </div>

        <div>
          <label htmlFor="date" className="label">
            Date
          </label>
          <input
            type="date"
            id="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            required
            className="field"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="startTime" className="label">
              Start Time
            </label>
            <input
              type="time"
              id="startTime"
              name="startTime"
              value={form.startTime}
              onChange={handleChange}
              required
              className="field"
            />
          </div>

          <div>
            <label htmlFor="endTime" className="label">
              End Time
            </label>
            <input
              type="time"
              id="endTime"
              name="endTime"
              value={form.endTime}
              onChange={handleChange}
              required
              className="field"
            />
          </div>
        </div>

        <button
          type="submit"
          className="btn btn-primary w-full py-3"
        >
          Request Booking
        </button>
      </form>
    </div>
  );
}
