   # Team Contributions - Week 6 Capstone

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