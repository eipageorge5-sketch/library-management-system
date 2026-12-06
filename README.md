# 📚 Library Management System

A comprehensive, full-stack Library Management System built to promote **UN Sustainable Development Goal 4: Quality Education** by providing equal, organized access to learning resources, study spaces, and community knowledge sharing.

## 🌐 Live Application URLs
- **Frontend**: https://library-management-system-f4pl.vercel.app 
- **Backend**: https://library-management-system-t52g.onrender.com 

---

## 🌟 Features

### Core Features (Weeks 1-5)
- **📖 Catalog & Search**: Browse and search books with genre filtering
- **🔐 Authentication & Authorization**: JWT-based login with role-based access control (PATRON/LIBRARIAN)
- **📚 Reading List**: Patrons can save books to a personal reading list
- **📅 Borrow Tracking**: Request books, track due dates, and auto-calculated overdue fines
- **🏢 Space Booking**: Reserve library study rooms with real-time conflict detection (prevents double-booking)
- **👨‍💼 Admin Dashboard**: Librarian-only routes to approve requests, manage books, and view all bookings

### ⭐ Advanced Feature (Week 6)
- **Book Reviews & Star Ratings**: Patrons can leave star ratings (1-5) and text reviews on books to share knowledge with the community. This feature directly supports **SDG 4: Quality Education** by enabling readers to share insights, recommend books, and help others make informed learning choices.

---

## 🛠️ Tech Stack

### Backend
- **Framework**: NestJS (Node.js)
- **Language**: TypeScript
- **Database**: PostgreSQL (Supabase)
- **ORM**: Prisma
- **Authentication**: JWT (JSON Web Tokens) with Role-Based Access Control (RBAC)
- **Testing**: Jest (Unit tests for security and business logic)

### Frontend
- **Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router
- **HTTP Client**: Fetch API

### Deployment
- **Backend Hosting**: Render.com
- **Frontend Hosting**: Vercel
- **Database**: Supabase (PostgreSQL)

---

## 🚀 Setup Instructions

### Prerequisites
- Node.js 18+ installed
- PostgreSQL database (or Supabase account)
- npm or yarn package manager

### 1. Clone the Repository
```bash
git clone https://github.com/eipageorge5-sketch/library-management-system.git
cd library-management-system