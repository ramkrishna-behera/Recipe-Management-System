# Frontend Deployment Notes

This frontend is configured to call `VITE_API_BASE_URL` and defaults to `/api`.

## Environment

Create `frontend/.env` if you need a custom API host:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

For same-origin production hosting, the default `/api` value is enough.

## Build

```bash
npm run build
```

The build output is written to `frontend/dist`.

## Hosting Flow

1. Build the frontend from `frontend/`.
2. Start the backend from `backend/` with `NODE_ENV=production`.
3. The backend will serve `frontend/dist` and handle React Router routes with an SPA fallback.
