# Project Setup

This repository contains a blog application with a **client** (frontend) and **server** (backend).

## Prerequisites

- Node.js (>=14.x)
- npm (comes with Node)

## Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/webPeralTech/mini_blog_app.git
   cd <repo-directory>
   ```

2. **Install dependencies**
   - Server:
     ```bash
     cd server
     npm install
     ```
   - Client:
     ```bash
     cd ../client/blog-frontend
     npm install
     ```

3. **Environment Configuration**
   - Create a `.env` file in the `server` folder with necessary variables such as:
     ```env
     PORT=5000
     MONGO_URI=mongodb://localhost:27017/blogdb
     JWT_SECRET=your_jwt_secret
     ```

4. **Database Setup**
   - Ensure MongoDB is running locally or update `MONGO_URI` to point to your database.
   - The server code will handle creating collections when models are used.

5. **Running the Application**
   - Start the server:
     ```bash
     cd server
     npm start
     ```
   - Start the client (in a separate terminal):
     ```bash
     cd client/blog-frontend
     npm run dev
     ```
   - Open `http://localhost:5173` (or port displayed by Vite) in your browser.

## Additional Notes

- Backend routes are defined in `server/routes`.
- Frontend components live in `client/blog-frontend/src/components`.
- For contributions, follow coding standards and document changes.

---

Feel free to update this file with more specific instructions or project details.