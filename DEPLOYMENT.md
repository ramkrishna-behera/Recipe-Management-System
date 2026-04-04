# Deployment Guide

This project is set up to be hosted as one Express app serving both the API and the React build.

## Required Environment Variables

Backend:

```env
PORT=5000
NODE_ENV=production
CLIENT_URL=
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
SPOONACULAR_API_KEY=your_spoonacular_key
```

Frontend:

```env
VITE_API_BASE_URL=/api
```

If the frontend and backend are deployed on different domains, set `VITE_API_BASE_URL` to the full backend URL and set `CLIENT_URL` on the backend to the frontend origin.

## Install

```bash
cd frontend && npm install
cd ../backend && npm install
```

## Build

```bash
cd frontend && npm run build
```

## Start

```bash
cd backend && npm start
```

## Notes

- Do not use `npm run dev` for production hosting.
- In production mode, Express serves the built frontend from `frontend/dist`.
- React client-side routes are redirected to `index.html`.
