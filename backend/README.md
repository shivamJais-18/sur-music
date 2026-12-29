# Sur

A music streaming app (Spotify-style). Listeners play and search songs and albums; artists upload tracks and build albums.

**Stack:** React, React Router, Vite, Node.js, Express 5, MongoDB (Mongoose), JWT in httpOnly cookies, Multer, ImageKit.

## Run locally

1. Copy `.env.example` to `.env` and fill in the values (your old `.env` works as it is).
2. Backend: `npm install`, then `npm run dev` (port 3000).
3. Frontend, in a second terminal: `cd frontend`, `npm install`, `npm run dev`.
4. Open the address Vite prints (usually http://localhost:5173).

Register one artist account to upload songs and one listener account to play them.

## Deploy as one service (for example on Render)

- Build command: `npm install && npm run build`
- Start command: `npm start`
- Environment variables: `MONGO_URI`, `JWT_SECRET`, `IMAGEKIT_PRIVATE_KEY`, `NODE_ENV=production`

## API

| Method | Route | Who |
|---|---|---|
| POST | /api/auth/register, /login, /logout | anyone |
| GET | /api/auth/me | logged in |
| GET | /api/music?page&limit&search&mine | logged in |
| GET | /api/music/albums, /albums/:id | logged in |
| POST | /api/music/upload, /album | artist |
