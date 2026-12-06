import { useState, useEffect } from 'react';
import axios from 'axios';

const STATUS_STYLES = {
  PENDING: 'bg-brass-50 text-brass-600 ring-brass-100',
  APPROVED: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  RETURNED: 'bg-slate-100 text-slate-600 ring-slate-200',
  REJECTED: 'bg-red-50 text-red-700 ring-red-200',
};

export default function AdminDashboard() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const token = localStorage.getItem('token');

  const fetchRequests = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/borrow-requests`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setRequests(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error('Failed to fetch borrow requests:', err);
      setError(err.response?.status === 403
        ? 'Access denied. You must be logged in as a LIBRARIAN.'
        : 'Could not load borrow requests.');
      setRequests([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchRequests(); }, []);

  const updateStatus = async (id, status) => {
    try {
      await axios.patch(`${import.meta.env.VITE_API_URL}/borrow-requests/${id}`,
        { status },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchRequests();
    } catch (err) {
      console.error('Failed to update status:', err);
      alert('Could not update request. Check that the status value matches your backend enum.');
    }
  };

  if (loading) return <p className="p-10 text-center text-slate-500">Loading borrow requests...</p>;
  if (error) return <div role="alert" className="alert alert-error mx-auto mt-10 max-w-xl text-center">{error}</div>;

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <header className="mb-6">
        <h1 className="text-3xl font-serif font-semibold tracking-tight text-slate-900">
          Borrow Tracking Dashboard
        </h1>
        <p className="mt-1 text-slate-600">
          Review, approve, and track all patron borrow requests.
        </p>
      </header>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3">#</th>
                <th className="px-4 py-3">Book</th>
                <th className="px-4 py-3">Patron</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {requests.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-4 py-10 text-center text-slate-500">
                    No borrow requests yet.
                  </td>
                </tr>
              ) : (
                requests.map((r) => (
                  <tr key={r.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-medium text-slate-500">{r.id}</td>
                    <td className="px-4 py-3 font-medium text-slate-900">
                      {r.book?.title || `Book #${r.bookId}`}
                    </td>
                    <td className="px-4 py-3 text-slate-700">
                      {r.user?.name || r.user?.email || `User #${r.userId}`}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`pill ${STATUS_STYLES[r.status] || 'bg-slate-100 text-slate-600 ring-slate-200'}`}>
                        {r.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button onClick={() => updateStatus(r.id, 'APPROVED')} className="btn btn-sm btn-primary">Approve</button>
                        <button onClick={() => updateStatus(r.id, 'RETURNED')} className="btn btn-sm btn-secondary">Return</button>
                        <button onClick={() => updateStatus(r.id, 'REJECTED')} className="btn btn-sm btn-danger">Reject</button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}