# My API

A production-ready Express API structure with layered architecture.

## Structure

- `server.js`: entry point
- `app.js`: express config
- `src/`: source code
  - `config/`: environment and DB config
  - `routes/`: API routes
  - `controllers/`: request handlers
  - `services/`: business logic
  - `repositories/`: data access
  - `middlewares/`: custom middlewares
  - `validators/`: Zod schemas
  - `utils/`: helpers
- `tests/`: test suites

## Getting Started

1. `npm install`
2. `cp .env.example .env`
3. `npm run dev` (require adding script to package.json)

## Scripts

- `npm start`: Start production server
- `dev`: Start with nodemon (add to package.json)
