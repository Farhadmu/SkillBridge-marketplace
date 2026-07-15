# SkillBridge — Freelance Services Marketplace

A full-stack TypeScript marketplace where clients discover freelance services and freelancers publish, manage, and get reviewed on their listings.

**Stack:** Next.js 14 (App Router) + TypeScript + Tailwind CSS on the frontend, Express + TypeScript + MongoDB (Mongoose) + JWT auth on the backend.

---

## 1. Project structure

```
A3/
├── client/     Next.js frontend (TypeScript, Tailwind, Recharts, React Query)
└── server/     Express API (TypeScript, Mongoose, JWT)
```

## 2. Requirements

- Node.js 18+ and npm
- A MongoDB database — either local (`mongod`) or a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster

## 3. Local setup

### 3.1 Install dependencies (from the project root, workspaces install both apps)

```bash
npm install
```

### 3.2 Configure environment variables

**Server** — copy `server/.env.example` to `server/.env` and fill in your values:

```
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/skillbridge
JWT_SECRET=replace-with-a-long-random-string
CLIENT_ORIGIN=http://localhost:3000
```

**Client** — copy `client/.env.example` to `client/.env.local`:

```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### 3.3 Seed the database (demo users + ~12 real services + reviews)

```bash
cd server
npm run seed
```

This wipes and repopulates the `users`, `services`, and `reviews` collections. It prints the demo credentials to the console when finished (also listed below).

### 3.4 Run both apps

From the project root:

```bash
npm run dev
```

This runs the client on **http://localhost:3000** and the API on **http://localhost:5000** concurrently. (You can also run `npm run dev` inside `client/` or `server/` separately.)

---

## 4. Demo credentials

After running `npm run seed`:

| Role  | Email                        | Password  |
|-------|-------------------------------|-----------|
| User  | demo.user@skillbridge.com     | Demo@123  |
| Admin | demo.admin@skillbridge.com    | Demo@123  |

The login page also has **"Demo User"** and **"Demo Admin"** buttons that auto-fill and sign in with these credentials.

The admin account can access `/admin` to view platform-wide stats and moderate any user or listing. A regular user only sees their own dashboard and listings.

---

## 4.1 Enabling Google sign-in (optional)

The app has a working **"Continue with Google"** button on `/login` and `/register`. It's optional — if you skip this, the button simply shows a small "not configured" note and everything else (email/password + demo login) keeps working.

1. Go to [Google Cloud Console → Credentials](https://console.cloud.google.com/apis/credentials).
2. Create a project (or use an existing one), then **Create Credentials → OAuth client ID → Web application**.
3. Under **Authorized JavaScript origins**, add:
   - `http://localhost:3000` (local dev)
   - your deployed Vercel URL, e.g. `https://skillbridge.vercel.app`
4. Copy the generated **Client ID**.
5. Set it in **both**:
   - `client/.env.local` → `NEXT_PUBLIC_GOOGLE_CLIENT_ID=<client-id>`
   - `server/.env` → `GOOGLE_CLIENT_ID=<client-id>` (same value — the backend verifies the token against it)
6. Restart both apps (or redeploy). The Google button will now sign a user in, creating an account automatically on first use.



## 5. Feature overview

- **Public pages:** Home (9 sections), Explore (search + category & price filters + sort + pagination), Services (category browse), Service details (gallery, specs, reviews, related items), About, Contact (working form), Privacy, Terms.
- **Auth:** Register/Login with validation, JWT stored client-side, demo login buttons.
- **Protected pages:** `/items/add` (publish a service, optional cover + gallery image URLs), `/items/manage` (view/delete your own listings), `/dashboard` (your stats + category chart from real data).
- **Admin-only:** `/admin` — platform stats, user list (remove non-admin accounts), full service list (remove any listing).
- **Backend:** REST API with JWT auth middleware, admin middleware, MongoDB models for Users/Services/Reviews/Contact/Newsletter, aggregation-based stats endpoint.

## 6. API summary

| Method | Route                     | Auth        | Description                          |
|--------|----------------------------|-------------|--------------------------------------|
| POST   | /api/auth/register         | Public      | Create account                       |
| POST   | /api/auth/login            | Public      | Log in, returns JWT                  |
| GET    | /api/auth/profile          | User        | Current user profile                 |
| GET    | /api/services              | Public      | List/search/filter/sort services     |
| GET    | /api/services/:id          | Public      | Service details                      |
| GET    | /api/services/mine         | User        | Your own listings                    |
| POST   | /api/services               | User        | Create a listing                     |
| DELETE | /api/services/:id           | Owner/Admin | Delete a listing                     |
| GET    | /api/reviews/:serviceId     | Public      | Reviews for a service                |
| POST   | /api/reviews                | User        | Submit a review                      |
| POST   | /api/contact                | Public      | Submit contact form                  |
| POST   | /api/newsletter             | Public      | Subscribe to newsletter              |
| GET    | /api/stats                  | Public      | Platform stats (used on homepage)    |
| GET    | /api/admin/*                | Admin       | Users/services list + delete, stats  |

---

## 7. Full deployment process (GitHub → Vercel + Render + Atlas)

### Step 0 — Open the project in VS Code
1. Unzip this project and open the `A3` folder in VS Code.
2. Open a terminal in VS Code (`` Ctrl+` ``) and run `npm install` from the root once to confirm everything installs cleanly.

### Step 1 — Push to GitHub
1. If the folder isn't already a git repo: `git init`
2. `git add .`
3. `git commit -m "Complete SkillBridge marketplace"`
4. Create a new (or use your existing) GitHub repository, then:
   ```bash
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git branch -M main
   git push -u origin main
   ```
   (If a remote already exists from before, use `git remote set-url origin <url>` instead of `add`.)

### Step 2 — Database: MongoDB Atlas (free tier)
1. Sign up at https://www.mongodb.com/atlas and create a free (M0) cluster.
2. **Database Access** → add a database user with a username/password.
3. **Network Access** → add IP `0.0.0.0/0` (allow access from anywhere) so Render/Vercel can connect.
4. **Connect → Drivers** → copy the connection string, it looks like:
   `mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/skillbridge?retryWrites=true&w=majority`
   This is your `MONGODB_URI`.

### Step 3 — Backend: Render
1. Go to https://render.com → **New → Web Service** → connect your GitHub repo.
2. Set:
   - **Root Directory:** `server`
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npm start`
3. Add environment variables (Render dashboard → Environment):
   - `MONGODB_URI` = the Atlas string from Step 2
   - `JWT_SECRET` = any long random string
   - `CLIENT_ORIGIN` = (leave as `http://localhost:3000` for now — you'll update this in Step 5)
   - `GOOGLE_CLIENT_ID` = only if you set up Google sign-in (see section 4.1)
4. Deploy. Render gives you a URL like `https://skillbridge-api.onrender.com`.
5. **Seed production data**: from your local machine, temporarily set `MONGODB_URI` in `server/.env` to the Atlas string, then run:
   ```bash
   cd server
   npm run seed
   ```
   This populates demo users/services directly in your Atlas database. Switch `server/.env` back to your local Mongo URI afterward if you still develop locally.

### Step 4 — Frontend: Vercel
1. Go to https://vercel.com → **Add New → Project** → import the same GitHub repo.
2. Set **Root Directory** to `client`.
3. Vercel auto-detects Next.js — leave build settings as default.
4. Add environment variable:
   - `NEXT_PUBLIC_API_URL` = `https://skillbridge-api.onrender.com/api` (your Render URL + `/api`)
   - `NEXT_PUBLIC_GOOGLE_CLIENT_ID` = only if using Google sign-in
5. Deploy. Vercel gives you a URL like `https://skillbridge.vercel.app`.

### Step 5 — Connect the two (CORS)
1. Go back to your Render service → Environment.
2. Update `CLIENT_ORIGIN` to your actual Vercel URL from Step 4 (e.g. `https://skillbridge.vercel.app`).
3. Save — Render redeploys automatically. This lets your backend accept requests from the live frontend.
4. If you set up Google sign-in, also add the Vercel URL to **Authorized JavaScript origins** in Google Cloud Console (section 4.1).

### Step 6 — Final checklist
- [ ] Open the Vercel URL — homepage, explore page, and a service details page all load real data.
- [ ] Log in with both demo accounts (or the Demo User/Demo Admin buttons) — `/dashboard` and `/admin` work.
- [ ] Visiting `/items/add` while logged out redirects to `/login`; while logged in, publishing a service works.
- [ ] The contact form on `/contact` shows a success message after submitting.
- [ ] (If configured) "Continue with Google" successfully signs a user in.

---

## 8. Notes on data

All service listings, freelancer names, and reviews inserted by `npm run seed` are original example content written for this project (not Lorem Ipsum), and images are royalty-free placeholder photography served from `picsum.photos` seeded by category so each listing has a distinct, consistent image.
