# 🌉 SkillBridge — Freelance Services Marketplace

A full-stack TypeScript marketplace where clients discover freelance services and freelancers publish, manage, and get reviewed on their listings.

Built as a complete production-style assignment project demonstrating frontend development, backend development, database management, authentication, authorization, API design, and professional UI/UX.

---

## 🔗 Live Links

| | Link |
|---|---|
| 🌐 Live Website | [https://your-client-url.onrender.com](https://your-client-url.onrender.com) |
| ⚙️ Live API | [https://your-api-url.onrender.com/api/health](https://your-api-url.onrender.com/api/health) |
| 💻 GitHub Repository | [https://github.com/your-username/your-repo](https://github.com/your-username/your-repo) |

> Replace the placeholder links above with your actual deployed URLs before submitting.

---

## 🔑 Demo Credentials

| Role | Email | Password |
|---|---|---|
| 👤 User | `demo.user@skillbridge.com` | `Demo@123` |
| 🛡️ Admin | `demo.admin@skillbridge.com` | `Demo@123` |

The login page also has one-click **"Demo User"** and **"Demo Admin"** buttons that auto-fill and sign in with these credentials.

- **User** can browse, register/login, publish services, manage their own listings, and see their dashboard.
- **Admin** additionally gets access to `/admin` — platform-wide stats, and the ability to remove any user or listing.

---

## 🧰 Tech Stack

**Frontend**
- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- Recharts (dashboard charts)
- TanStack React Query (data fetching/caching)
- `@react-oauth/google` (Google sign-in)

**Backend**
- Node.js + Express + TypeScript
- MongoDB with Mongoose
- JWT authentication + bcrypt password hashing
- `google-auth-library` (Google ID token verification)

---

## ✨ Features

### Public
- **Home** — hero, categories, featured services, how-it-works, why-choose-us, platform stats, testimonials, FAQ, newsletter signup
- **Explore** — search, filter by category **and** price range, sort, pagination, skeleton loaders
- **Services** — quick category browse with consistent cards (image, title, description, price/rating, "View Details")
- **Service Details** — image gallery, specs, reviews & ratings, related services
- **About / Contact (working form) / Privacy / Terms** — real, original content

### Authentication
- Register & login with validation and error handling
- Demo login buttons (auto-fill + auto-submit)
- Optional **Google sign-in** (see setup below)

### Protected (logged-in users)
- `/items/add` — publish a service (with optional cover + gallery image URLs); redirects to `/login` if not authenticated
- `/items/manage` — view/delete your own listings
- `/dashboard` — your real stats (total services, average rating/price, category breakdown chart)

### Admin-only
- `/admin` — platform stats, full user list (remove non-admin accounts), full service list (remove any listing)

---

## 📁 Project Structure

```
├── client/     Next.js frontend (TypeScript, Tailwind, Recharts, React Query)
└── server/     Express API (TypeScript, Mongoose, JWT)
```

---

## ⚙️ Local Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment variables

**`server/.env`** (copy from `server/.env.example`):
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/skillbridge
JWT_SECRET=replace-with-a-long-random-string
CLIENT_ORIGIN=http://localhost:3000
GOOGLE_CLIENT_ID=            # optional, see Google sign-in section
```

**`client/.env.local`** (copy from `client/.env.example`):
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_GOOGLE_CLIENT_ID=   # optional, see Google sign-in section
```

### 3. Seed the database
```bash
cd server
npm run seed
```
Wipes and repopulates `users`, `services`, and `reviews` with the demo accounts above plus ~12 original service listings.

### 4. Run both apps
```bash
npm run dev
```
Client → **http://localhost:3000**, API → **http://localhost:5000**

---

## 🔐 Enabling Google Sign-In (optional)

The "Continue with Google" button works out of the box once configured — until then it just shows a small "not configured" note, and email/password + demo login keep working normally.

1. [Google Cloud Console → Credentials](https://console.cloud.google.com/apis/credentials) → **Create Credentials → OAuth client ID → Web application**
2. Add **Authorized JavaScript origins**: `http://localhost:3000` and your deployed frontend URL
3. Copy the **Client ID** into:
   - `client/.env.local` → `NEXT_PUBLIC_GOOGLE_CLIENT_ID`
   - `server/.env` → `GOOGLE_CLIENT_ID` (same value)
4. Restart/redeploy both apps

---

## 📡 API Reference

| Method | Route | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Create account |
| POST | `/api/auth/login` | Public | Log in, returns JWT |
| POST | `/api/auth/google` | Public | Google sign-in |
| GET | `/api/auth/profile` | User | Current user profile |
| GET | `/api/services` | Public | List/search/filter/sort services |
| GET | `/api/services/:id` | Public | Service details |
| GET | `/api/services/mine` | User | Your own listings |
| POST | `/api/services` | User | Create a listing |
| DELETE | `/api/services/:id` | Owner/Admin | Delete a listing |
| GET | `/api/reviews/:serviceId` | Public | Reviews for a service |
| POST | `/api/reviews` | User | Submit a review |
| POST | `/api/contact` | Public | Submit contact form |
| POST | `/api/newsletter` | Public | Subscribe to newsletter |
| GET | `/api/stats` | Public | Platform stats (used on homepage) |
| GET/DELETE | `/api/admin/*` | Admin | Users/services list + delete, admin stats |

---

## 🚀 Deployment (Render + MongoDB Atlas)

### 1. Database — MongoDB Atlas
1. Create a free (M0) cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. **Database Access** → add a user (username + password)
3. **Network Access** → allow `0.0.0.0/0`
4. Copy the connection string as `MONGODB_URI` (don't forget to add your database name, e.g. `/skillbridge`, before the `?`)

### 2. Backend — Render Web Service
- **Root Directory:** `server`
- **Build Command:** `npm install && npm run build`
- **Start Command:** `npm start`
- **Env vars:** `MONGODB_URI`, `JWT_SECRET`, `CLIENT_ORIGIN`, `GOOGLE_CLIENT_ID` (optional)

### 3. Frontend — Render Web Service (or Vercel)
- **Root Directory:** `client`
- **Build Command:** `npm install && npm run build`
- **Start Command:** `npm start`
- **Env vars:** `NEXT_PUBLIC_API_URL` (backend URL + `/api`), `NEXT_PUBLIC_GOOGLE_CLIENT_ID` (optional)

### 4. Connect the two
Set the backend's `CLIENT_ORIGIN` to the deployed frontend URL so CORS allows requests from it, then redeploy.

### 5. Seed production data
Point `MONGODB_URI` in your local `server/.env` at the Atlas connection string temporarily and run:
```bash
cd server && npm run seed
```

---

## ✅ Pre-Submission Checklist

- [ ] Homepage, Explore, and Service Details all load real data
- [ ] Demo User / Demo Admin login buttons work
- [ ] `/dashboard`, `/items/add`, `/items/manage` work when logged in
- [ ] `/items/add` redirects to `/login` when logged out
- [ ] `/admin` works for the admin account (view/delete users & services)
- [ ] Contact form submits successfully
- [ ] Live URLs and GitHub link updated at the top of this README

---

## 📝 Notes

All service listings, freelancer names, and reviews inserted by `npm run seed` are original example content (not Lorem Ipsum). Images are royalty-free stock photography served from `picsum.photos`, seeded per category for visual consistency.