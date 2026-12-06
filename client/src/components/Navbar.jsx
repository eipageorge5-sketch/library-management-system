import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext';

const navLinkClass = ({ isActive }) =>
  `border-b-2 py-1 text-sm font-medium transition-colors ${
    isActive
      ? 'border-brass-400 text-white'
      : 'border-transparent text-brand-100 hover:text-white'
  }`;

export default function Navbar() {
  const { readingList } = useReadingList();
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  // ✅ Detect librarian/admin role defensively
  const userRole = (user?.role || '').toUpperCase();
  const isAdmin = userRole === 'LIBRARIAN' || userRole === 'ADMIN';

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <nav className="bg-brand-900 shadow-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex min-h-16 flex-wrap items-center justify-between gap-x-6 gap-y-2 py-3">
          <Link to="/" className="flex items-center gap-2.5 text-white">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-6 w-6 text-brass-400"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
            </svg>
            <span className="font-serif text-xl font-semibold tracking-tight">
              Library Catalog
            </span>
          </Link>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 sm:gap-x-6">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>

            <NavLink to="/reading-list" className={navLinkClass}>
              Reading List
              {readingList.length > 0 && (
                <span className="ml-2 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-brass-400 px-1.5 text-xs font-semibold text-brand-900">
                  {readingList.length}
                </span>
              )}
            </NavLink>

            <NavLink to="/space-booking" className={navLinkClass}>
              Book Space
            </NavLink>

            {/* ✅ Admin link appears ONLY for librarians */}
            {token && isAdmin && (
              <NavLink to="/admin" className={navLinkClass}>
                Admin
              </NavLink>
            )}

            {token ? (
              <div className="flex items-center gap-4 sm:border-l sm:border-brand-700 sm:pl-6">
                <span className="text-sm text-brand-200">
                  {user?.name || user?.email}
                  {isAdmin && (
                    <span className="ml-2 inline-flex items-center rounded-full bg-brass-400 px-2 py-0.5 text-xs font-semibold text-brand-900">
                      LIBRARIAN
                    </span>
                  )}
                </span>
                <button
                  onClick={handleLogout}
                  className="text-sm font-medium text-brand-100 transition-colors hover:text-white"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-brand-900 transition-colors hover:bg-brand-50"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}