# Frontend Overview

This frontend uses React, Vite, and React Router with a small API layer over the backend quiz platform.

## Folder Roles

- `src/components/` contains reusable UI pieces and quiz-specific blocks.
- `src/pages/` contains route-level screens for students and teachers.
- `src/routes/` defines public and protected routing.
- `src/context/` stores the auth session and login/register/logout flows.
- `src/services/` centralizes API calls to the Express backend.
- `src/hooks/` contains reusable behavior like the quiz timer.
- `src/utils/` contains formatting and constants.
- `src/styles/` defines the global visual system.

## Run

1. Copy `.env.example` to `.env`.
2. Install dependencies with `npm install`.
3. Start the app with `npm run dev`.
