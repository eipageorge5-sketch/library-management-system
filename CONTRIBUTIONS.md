# Team Contributions - Week 6 Capstone

## 👤 Icardio Owen (Frontend Lead)

**Role:** Frontend Developer

**Contributions:**
- Built the complete frontend implementation for the **Book Reviews & Ratings** advanced feature
- Created `client/src/components/BookReviews.jsx` - a fully functional React component that:
  - Displays all reviews for a book with star ratings (★/☆ visual representation)
  - Provides a form for authenticated users to submit new reviews (rating 1-5 + comment)
  - Fetches reviews from the backend API using `useEffect` hook
  - Handles form submission with loading states and error handling
  - Shows appropriate messages for unauthenticated users
- Integrated the `BookReviews` component into `client/src/pages/BookDetail.jsx` so reviews appear on every book's detail page
- Ensured the component is responsive and styled consistently with the rest of the application using Tailwind CSS
- Managed API communication with proper authentication headers (JWT token)
- Opened pull request from `feature/icardio-frontend` to `feature/george-integration` for code review

**Technical Focus:** React component development, API integration, state management, user authentication handling, and responsive UI design.