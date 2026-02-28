# Travel Agency Website (Node + Express + MongoDB + React)

Full-stack travel agency web app with a modern React frontend and Express/MongoDB backend.

## Features

- Modern responsive UI with:
  - Sticky navbar
  - Hero section
  - Package catalog + featured section
  - Services, testimonials, FAQ, contact, and footer
- Package discovery:
  - Search
  - Category filter
  - Budget slider
  - Sorting (featured, rating, price)
- Booking inquiry workflow:
  - Inquiry modal with traveler details and budget
  - Inquiry persistence in MongoDB
  - Inquiry status update API
- Business features:
  - Contact form API
  - Newsletter subscription API
  - Testimonials API with seeding

## Project structure

- `server/`: Express API + MongoDB models/routes/controllers
- `client/`: React + Vite frontend

## Setup

1. Install dependencies
   - `npm install`
   - `npm install --prefix server`
   - `npm install --prefix client`

2. Configure backend env
   - Copy `server/.env.example` to `server/.env`
   - Configure `MONGO_URI`

3. Start both apps
   - `npm run dev`

4. Open
   - Frontend: `http://localhost:5173`
   - API health: `http://localhost:5000/api/health`

## Main API endpoints

- `GET /api/packages`
- `GET /api/packages/featured/list`
- `GET /api/packages/:id`
- `POST /api/packages`
- `POST /api/packages/seed/default`
- `GET /api/inquiries`
- `POST /api/inquiries`
- `PATCH /api/inquiries/:id/status`
- `GET /api/testimonials`
- `POST /api/testimonials/seed/default`
- `POST /api/contact`
- `POST /api/newsletter/subscribe`
