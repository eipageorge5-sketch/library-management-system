# Team Contributions - Week 6 Capstone

This document outlines the individual contributions of each team member to the Library Management System capstone project.

---

## 👤 George Eipa (Team Lead / PM / Integration)

**Role:** Team Lead, Project Manager, Integration Lead

**Contributions:**
- Set up the shared GitHub repository and established the Git branching workflow (feature branches → pull requests → code review)
- Managed the `feature/george-integration` branch and coordinated code merges from team members
- Updated the Prisma database schema to add the `Review` model for the advanced feature
- Ran database migrations and ensured schema consistency across the team
- Wrote comprehensive unit tests for the `RolesGuard` to verify role-based access control (4 passing tests covering: guard initialization, no-role-required access, authorized access, and unauthorized access denial)
- Integrated all team members' code into the final application
- Wrote the `README.md`, `DEPLOYMENT.md`, and `CONTRIBUTIONS.md` documentation
- Prepared the application for deployment and ensured all features work end-to-end
- Aligned the project with **UN SDG 4: Quality Education** by emphasizing equal access to learning resources

**Technical Focus:** Database schema design, test coverage, project coordination, documentation, and final integration.


---

## 👤 Mark (UI/UX & Styling Lead)

**Role:** UI/UX & Styling Developer

**Contributions:**
- Overhauled the entire application's visual design to create a professional, production-ready user interface
- Implemented a comprehensive custom design system in `client/src/index.css` using Tailwind CSS `@layer` directives, creating reusable utility classes (`.btn`, `.card`, `.field`, `.alert`, and `.pill`)
- Configured a custom, thematic color palette in `client/tailwind.config.js`, introducing a deep teal "brand" color and warm "brass" accents to align with the library theme
- Integrated custom typography (Public Sans and Newsreader fonts) to enhance readability and establish a strong visual hierarchy
- Applied consistent, responsive styling across all core components, including the navigation bar, book catalog cards, and the new Book Reviews section
- Pushed 14 commits directly to the `main` branch to rapidly iterate, refine, and finalize the UI before the final deployment

**Technical Focus:** Tailwind CSS, UI/UX design, custom design systems, responsive styling, and frontend visual architecture.

---

## 👤 Kenndiki02 (Backend Lead)

**Role:** Backend Developer

**Contributions:**
- Built the complete backend implementation for the **Book Reviews & Ratings** advanced feature
- Created `api/src/reviews/reviews.service.ts` with business logic for creating reviews and fetching reviews by book ID
- Created `api/src/reviews/reviews.controller.ts` with two endpoints:
  - `POST /reviews` (authenticated) - allows patrons to submit reviews with ratings and comments
  - `GET /reviews/:bookId` (public) - retrieves all reviews for a specific book
- Created `api/src/reviews/reviews.module.ts` to wire the service and controller into the NestJS application
- Ensured proper integration with Prisma ORM for database operations
- Followed NestJS best practices with dependency injection and modular architecture
- Opened pull request from `feature/kenndiki-backend` to `feature/george-integration` for code review

**Technical Focus:** Backend API development, NestJS services and controllers, database integration, and RESTful endpoint design.

---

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

---

## 🤝 Collaboration & Workflow

**Git Workflow Used:**
- `main` branch: Always-deployable production code
- `feature/george-integration`: Integration branch managed by Team Lead (George)
- `feature/kenndiki-backend`: Backend feature branch (Kenndiki02)
- `feature/icardio-frontend`: Frontend feature branch (Icardio Owen)

**Process:**
1. Each team member worked on their assigned feature branch
2. Code was committed with clear, descriptive commit messages
3. Pull requests were opened to merge into `feature/george-integration`
4. Team Lead reviewed all PRs before merging to ensure code quality and consistency
5. Final integration branch was merged into `main` for deployment

**Communication:**
- Daily coordination via team chat
- Clear task assignment based on individual strengths (backend vs frontend)
- Code review process to maintain quality standards

---

## 📊 Summary of Advanced Feature: Book Reviews & Ratings

**What it does:** Allows patrons to leave star ratings (1-5) and text reviews on books, creating a community-driven knowledge-sharing platform.

**Why it matters:** This feature directly supports **UN SDG 4: Quality Education** by enabling readers to share insights, recommend books, and help others make informed learning choices. It transforms the library from a simple book repository into an interactive learning community.

**Technical implementation:**
- Backend: NestJS service/controller with Prisma ORM for data persistence
- Frontend: React component with real-time review fetching and submission
- Database: New `Review` model with relationships to `User` and `Book`
- Security: JWT authentication required for submitting reviews (read access is public)

---

*Last updated: December 5, 2026*