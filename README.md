# LocalSite — Website Store

A marketplace where local businesses browse ready-to-launch websites, try them live, and request one for their business.

## Structure

- `frontend/` — Next.js (App Router), TypeScript, Tailwind. No database keys.
- `backend/` — Node, Express, TypeScript. Owns `POST /api/requests`, validation, honeypot, rate limiting, CORS, and Supabase.
- `supabase/schema.sql` — Database table and RLS setup (no anonymous access).

## Setup & Run

### 1. Supabase
Run `supabase/schema.sql` in your Supabase SQL Editor.

### 2. Backend
```bash
cd backend
cp .env.example .env
# Fill in SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in backend/.env
npm install
npm run dev
```
The backend runs on `http://localhost:4000`.

### 3. Frontend
```bash
cd frontend
cp .env.example .env.local
# NEXT_PUBLIC_BACKEND_URL=http://localhost:4000
npm install
npm run dev
```
The frontend runs on `http://localhost:3000`.
