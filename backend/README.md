# Backend Overview

This backend uses Express, MongoDB, and JWT authentication for a scalable quiz platform.

## Folder Roles

- `src/config/` stores database and environment configuration.
- `src/controllers/` contains request handlers.
- `src/routes/` maps API URLs to controllers.
- `src/models/` defines MongoDB schemas with Mongoose.
- `src/middleware/` handles authentication, roles, validation, and errors.
- `src/validators/` defines request validation rules.
- `src/utils/` stores shared helpers such as token and response utilities.

## Run

1. Copy `.env.example` to `.env`.
2. Install dependencies with `npm install`.
3. Start development server with `npm run dev`.
