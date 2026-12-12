# CampusFlow

**AI-Based University Complaint Classification & Routing System**

Students report problems, a keyword-based rule engine suggests a category and department,
and administrators manage each complaint to resolution.

> The classifier is a transparent JavaScript rule engine, not a trained machine-learning model.

## Requirements

- Node.js 20.19 or newer (22 LTS recommended)
- MySQL 8 or MariaDB 10.4+ (XAMPP is fine)

## Run it

1. Start **MySQL** in the XAMPP Control Panel.
2. Open a terminal in the `campusflow` folder:

```bash
npm run install:all   # installs everything (needs internet the first time)
npm run db:setup      # creates backend/.env, the database, categories and accounts
npm run db:demo       # optional: sample complaints for the dashboards
npm run dev           # starts the API and the website
```

3. Open **http://localhost:5173**

`db:setup` erases existing CampusFlow data, so run it only for a fresh start.

If your MySQL has a password or another port, `db:setup` fails the first time.
Edit `backend/.env` (created by that command) and run it again.

### Demo accounts

| Role | Email | Password | Login page |
|---|---|---|---|
| Administrator | admin@campusflow.edu | Admin@12345 | /admin/login |
| Student | student@campusflow.edu | Student@123 | /login |

Change these before any real use. To create an administrator or reset a password:

```bash
npm run create-admin --prefix backend -- "Full Name" you@uni.edu "StrongPass123"
```

### Using phpMyAdmin instead

Import `database/schema.sql`, then `database/seed.sql`, then optionally `database/demo-data.sql`.
Copy `backend/.env.example` to `backend/.env` and set `JWT_SECRET` to a random string of at least 32 characters.

## Features

**Implemented**
- Public landing page
- Student registration and login, separate administrator login
- Three-step complaint form with an explainable category suggestion and reference number
- Student dashboard, complaint list, details, tracking, notifications and profile
- Admin analytics, search, filters (status, category, department, date), server-side sorting and pagination
- Sequelize models and associations for the MySQL data; complaint workflows use ORM-backed reads and transactions
- Category and department correction, status updates and remarks, all kept in history
- Layouts for desktop and mobile

**Not implemented (planned)**
- Forgot password and email notifications
- File attachments
- Priority rules, SLA tracking, PDF reports, separate audit log
- Multiple institutions or campuses, custom branding, billing
- Screens for managing categories, departments or users

## Classification rules

Defined in `backend/src/services/classificationService.js`.

1. Title and description are lowercased and punctuation is removed.
2. Whole words (and simple plurals) are matched, so "room" does not match "classroom".
3. A strong keyword scores 2 and a general word (room, water, light, lost…) scores 1.
4. The highest score wins if it is at least 2 and not tied.
5. Otherwise the complaint goes to **Manual Review**.

It does not understand meaning, spelling mistakes, negation, or languages other than English.

## Security

- bcrypt password hashing
- JWT in an HttpOnly, SameSite=Strict cookie; logout invalidates it
- Server-side role checks; students can open only their own complaints
- Parameterized SQL and server-side validation
- Rate limiting on authentication, Helmet headers, CORS, custom-header CSRF check
- Public registration can create student accounts only

## Tests

```bash
npm test
```

Needs MySQL running. API tests create and then drop a database named `campusflow_test`.
Covers classification, authentication, access control, validation, the admin workflow and statistics.

## Production

```bash
npm run build   # builds frontend/dist
npm start       # serves the website and API on http://localhost:5000
```

For a public deployment: serve over HTTPS and set `COOKIE_SECURE=true`, set `CLIENT_URL` to your domain,
use a dedicated MySQL user, change the demo passwords and do not load the demo data.
Behind a reverse proxy, also configure Express `trust proxy` so rate limiting sees real client addresses.

## Structure

```
frontend/   React + Vite + Tailwind (components/ui holds the shadcn-style components)
backend/    Express REST API and Sequelize models
database/   schema.sql, seed.sql, demo-data.sql
docs/       API reference and database design
```

## Design notes

The interface takes inspiration from Linear (landing page and ticket view), split-screen sign-in pages,
shadcn/ui (student portal) and enterprise admin dashboards. No paid or copied templates are used.
The `components/ui` files are written in the shadcn/ui style on Radix primitives.

## Troubleshooting

| Problem | Fix |
|---|---|
| `Cannot use the database` | Start MySQL, check `backend/.env`, run `npm run db:setup` |
| `Cannot reach the server` in the browser | Make sure `npm run dev` is still running |
| Port 3306 busy in XAMPP | Change MySQL's port, then set `DB_PORT` |
| Port 5000 busy | Set `PORT` in `backend/.env` and the proxy target in `frontend/vite.config.js` |
| Too many login attempts | Wait 15 minutes or restart the API |
