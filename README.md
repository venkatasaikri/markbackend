# Library Management System - Backend

A RESTful backend application for a Library Management System built with Node.js, Express.js, and MongoDB. 
It supports role-based authentication (Librarian, Member) where members can borrow/return books, and librarians manage books and members.

## Tech Stack
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose)
- **Authentication:** JWT (JSON Web Tokens)
- **Password Hashing:** bcryptjs
- **Validation:** Joi

## Prerequisites
- Node.js (v14+ recommended)
- MongoDB (Local or MongoDB Atlas)

## Project Setup & Installation

1. **Clone the repository:**
   \`\`\`bash
   git clone <repository-url>
   cd <repository-directory>
   \`\`\`

2. **Install dependencies:**
   \`\`\`bash
   npm install
   \`\`\`

3. **Environment Variables:**
   Copy the `.env.example` file to `.env` and configure your settings:
   \`\`\`bash
   cp .env.example .env
   \`\`\`
   
   Example `.env` configuration:
   \`\`\`env
   PORT=5000
   DATABASE_URL=mongodb://localhost:27017/library_management
   JWT_SECRET=your_super_secret_jwt_key
   NODE_ENV=development
   \`\`\`

## Database Setup

Make sure your MongoDB instance is running. The application will connect to the `DATABASE_URL` specified in your `.env` file.

To create an initial Librarian account (since users can only register as members via the API), run the seed script:

\`\`\`bash
npm run seed
\`\`\`

**Default Librarian Credentials:**
- **Email:** admin@library.com
- **Password:** admin123

## How to Run the Project

- **Development Mode:**
  \`\`\`bash
  npm run dev
  \`\`\`
  
- **Production Mode:**
  \`\`\`bash
  npm start
  \`\`\`

The server will start on `http://localhost:5000`.

## API Documentation

### Authentication (`/api/auth`)
| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| POST | `/api/auth/register` | Register a new member | Public |
| POST | `/api/auth/login` | Login and get JWT | Public |

### Members (`/api/members`)
| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| GET | `/api/members` | Get all members | Librarian |
| DELETE | `/api/members/:id` | Delete a member | Librarian |
| GET | `/api/members/me/books` | Get my borrowed books | Member |

### Books (`/api/books`)
| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| GET | `/api/books` | Get all books (Supports `?search=`, `?category=`, `?page=`, `?limit=`) | Authenticated |
| GET | `/api/books/:id` | Get book details | Authenticated |
| POST | `/api/books` | Add a new book | Librarian |
| PUT | `/api/books/:id` | Update a book | Librarian |
| DELETE | `/api/books/:id` | Delete a book | Librarian |
| POST | `/api/books/:id/borrow` | Borrow a book | Member |
| POST | `/api/books/:id/return` | Return a book | Member |

## Bonus Features Implemented
- Pagination for `GET /api/books` using `?page=X&limit=Y`
- Search books by title or author using `?search=query`
- Filter books by category using `?category=fiction`
