# Board Game Collection Manager

A full-stack web application to manage your personal board game collection — built with the **MERN stack** (MongoDB, Express.js, React, Node.js).

---

## Features

- Add, edit, and delete board games from your collection
- Track details: title, genre, number of players, play time, rating, and status (owned / wishlist / played)
- Search and filter games by genre, rating, or status
- User authentication (register / login)
- Responsive UI with Tailwind CSS

---

## Tech Stack

| Layer     | Technology                          |
|-----------|-------------------------------------|
| Frontend  | React 18, React Router v6, Axios    |
| Backend   | Node.js 20+, Express.js 4           |
| Database  | MongoDB 7+, Mongoose 8              |
| Auth      | JSON Web Tokens (JWT), bcryptjs     |
| Styling   | Tailwind CSS v3                     |
| Bundler   | Vite 5                              |

---

## Project Structure

```
Board_Game_Collection_Manager/
├── client/                        # React frontend (Vite)
│   ├── index.html
│   ├── vite.config.js             # Vite + /api proxy to :5000
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── package.json
│   └── src/
│       ├── main.jsx
│       ├── App.jsx                # Routes definition
│       ├── index.css              # Tailwind directives
│       ├── components/
│       │   ├── Navbar.jsx
│       │   ├── PrivateRoute.jsx
│       │   └── SearchFilter.jsx
│       ├── pages/
│       │   ├── Login.jsx
│       │   ├── Register.jsx
│       │   ├── GameList.jsx
│       │   ├── GameForm.jsx       # Add & Edit (shared)
│       │   └── GameDetail.jsx
│       ├── context/
│       │   └── AuthContext.jsx
│       ├── hooks/
│       │   └── useGames.js
│       └── services/
│           ├── api.js             # Axios instance + JWT interceptor
│           ├── authService.js
│           └── gameService.js
├── server/                        # Express backend
│   ├── server.js
│   ├── package.json
│   ├── config/
│   │   └── db.js                  # Mongoose connection
│   ├── controllers/
│   │   ├── authController.js
│   │   └── gameController.js
│   ├── middleware/
│   │   ├── auth.js                # JWT protect middleware
│   │   └── errorHandler.js
│   ├── models/
│   │   ├── User.js
│   │   └── Game.js
│   └── routes/
│       ├── auth.js
│       └── games.js
├── .env.example
└── README.md
```

---

## Development Plan

### Phase 1 — Project Setup
- [x] Initialise Git repository
- [x] Scaffold `server/` with `npm init`, install Express, Mongoose, dotenv, cors, bcryptjs, jsonwebtoken
- [x] Scaffold `client/` with Vite (React + JS), install Axios, React Router v6, Tailwind CSS v3

### Phase 2 — Backend
- [x] Connect MongoDB via Mongoose (`server/config/db.js`)
- [x] Define `User` model (name, email, passwordHash)
- [x] Define `Game` model (title, genre, players, playTime, rating, status, owner ref)
- [x] Auth routes: `POST /api/auth/register`, `POST /api/auth/login` (returns JWT)
- [x] Game CRUD routes (protected): `GET /api/games`, `POST /api/games`, `PUT /api/games/:id`, `DELETE /api/games/:id`
- [x] JWT auth middleware to protect game routes
- [x] Global error-handling middleware

### Phase 3 — Frontend
- [x] Configure Axios base URL and attach JWT via request interceptor
- [x] Auth pages: `Register.jsx`, `Login.jsx`
- [x] Auth Context (`AuthContext.jsx`) to store token and user state
- [x] Protected `<PrivateRoute>` component using React Router v6
- [x] Game pages: `GameList.jsx`, `GameForm.jsx` (add/edit), `GameDetail.jsx`
- [x] Search & filter bar component (`SearchFilter.jsx`)
- [x] Tailwind CSS styling

### Phase 4 — Integration & Polish
- [x] Wire frontend API calls to backend endpoints
- [x] Form validation (client-side + server-side)
- [x] Loading states and error messages
- [x] Responsive layout

### Phase 5 — Deployment (optional)
- [ ] Backend: Railway or Render (Node.js service)
- [ ] Frontend: Vercel (static site)
- [ ] MongoDB: MongoDB Atlas (free tier)

---

## Getting Started

### Prerequisites

- Node.js 20+
- MongoDB Atlas account **or** MongoDB installed locally

### 1. Clone the repo

```bash
git clone <repo-url>
cd Board_Game_Collection_Manager
```

### 2. Configure environment variables

```bash
cp .env.example server/.env
```

Open `server/.env` and fill in your values (see database options below).

---

## Database Setup

> ⚠️ **Local MongoDB is not configured.** Use MongoDB Atlas (free, no install) or set up local MongoDB later using Option B below.

---

### Option A — MongoDB Atlas ✅ (recommended)

**Step 1 — Create a free account**
- Go to https://cloud.mongodb.com and sign up or log in

**Step 2 — Create a free cluster**
- Click **Create** → choose **M0 Free** tier
- Select any cloud provider and region closest to you
- Give it a name (e.g. `board-game-cluster`) and click **Create Deployment**

**Step 3 — Create a database user**
- In the left sidebar go to **Security → Database Access**
- Click **Add New Database User**
- Choose **Password** authentication
- Set a username (e.g. `admin`) and a strong password — save these, you'll need them
- Under **Database User Privileges** select **Atlas admin** or **Read and write to any database**
- Click **Add User**

**Step 4 — Allow network access**
- In the left sidebar go to **Security → Network Access**
- Click **Add IP Address**
- For development click **Allow Access from Anywhere** (`0.0.0.0/0`)
- Click **Confirm**

**Step 5 — Get your connection string**
- Go to **Database → Connect** on your cluster
- Choose **Drivers**
- Select **Node.js** and version **5.5 or later**
- Copy the connection string — it looks like:
  ```
  mongodb+srv://<user>:<password>@<cluster>.mongodb.net/?retryWrites=true&w=majority
  ```

**Step 6 — Update `server/.env`**
```env
PORT=5000
MONGO_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/board_game_manager?retryWrites=true&w=majority
JWT_SECRET=your_jwt_secret_here
```
Replace `<user>`, `<password>`, and `<cluster>` with your actual values.  
The database name `board_game_manager` at the end will be created automatically.

---

### Option B — Local MongoDB (set up later)

> Requires MongoDB Community Edition installed and `mongod` running on port 27017.
> Install guide: https://www.mongodb.com/docs/manual/installation/

Once installed and running, update `server/.env`:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/board_game_manager
JWT_SECRET=your_jwt_secret_here
```

---

### 3. Install dependencies

```bash
# Backend
cd server && npm install

# Frontend
cd ../client && npm install
```

### 4. Run in development

```bash
# Terminal 1 — backend
cd server && npm run dev

# Terminal 2 — frontend
cd client && npm run dev
```

Frontend: http://localhost:5173  
Backend API: http://localhost:5000/api

> Vite proxies all `/api` requests to `http://localhost:5000` — no CORS issues in development.

---

## API Reference

| Method | Endpoint                | Auth | Description          |
|--------|-------------------------|------|----------------------|
| POST   | /api/auth/register      | No   | Create account       |
| POST   | /api/auth/login         | No   | Login, receive JWT   |
| GET    | /api/games              | Yes  | Get all user's games |
| POST   | /api/games              | Yes  | Add a game           |
| PUT    | /api/games/:id          | Yes  | Update a game        |
| DELETE | /api/games/:id          | Yes  | Delete a game        |

### Query parameters for `GET /api/games`

| Param  | Example   | Description              |
|--------|-----------|--------------------------|
| genre  | Strategy  | Filter by genre          |
| status | owned     | Filter by status         |
| rating | 7         | Minimum rating (1–10)    |

---

## Environment Variables

| Variable    | Description                                                              |
|-------------|--------------------------------------------------------------------------|
| PORT        | Express server port (default 5000)                                       |
| MONGO_URI   | Atlas: `mongodb+srv://<user>:<pass>@<cluster>.mongodb.net/...` or Local: `mongodb://localhost:27017/board_game_manager` |
| JWT_SECRET  | Secret key for signing JWTs — use a long random string in production     |

---

## License

MIT
