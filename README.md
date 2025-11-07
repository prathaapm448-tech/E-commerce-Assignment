# Simple E‑Commerce (Node + Express + MongoDB)

A minimal e-commerce application suitable as a student project or portfolio piece.

## Features
- Browse products (responsive grid)
- Add to cart (localStorage)
- Checkout (authenticated; creates order and decrements stock)
- Login / Signup (JWT auth)
- Admin dashboard: add/edit/delete products (admin-only)

## Tech
- Backend: Node.js, Express.js, Mongoose
- Database: MongoDB
- Frontend: Vanilla HTML/CSS/JS (served from /public)

## Quick start
1. Copy `.env.example` to `.env` and set `MONGODB_URI` and `JWT_SECRET`.
2. Install:
```bash
npm install
```
3. Seed sample data (creates admin `admin@example.com` / `admin123`):
```bash
npm run seed
```
4. Run:
```bash
npm run dev
```
Open `http://localhost:4000`

## Notes
- Cart is stored in browser localStorage.
- For production, improve password rules, validation, image uploads, HTTPS, and add payments.
