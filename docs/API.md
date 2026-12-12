# API reference

Base path `/api`. JSON in and out. The session is an HttpOnly cookie.
Every `POST` and `PATCH` must send the header `X-Requested-With: CampusFlow` (add it in Postman).
Errors look like `{ "message": "...", "details": [] }`.

| Method | Path | Access | Body / query |
|---|---|---|---|
| POST | /auth/register | Public | name, email, password |
| POST | /auth/login | Public | email, password, portal (`student` or `admin`) |
| POST | /auth/logout | Logged in | |
| GET | /auth/me | Logged in | |
| PATCH | /auth/profile | Logged in | name, currentPassword, newPassword |
| GET | /categories | Logged in | |
| POST | /classification/suggest | Logged in | title, description |
| POST | /complaints | Student | title, description, location, additionalDetails |
| GET | /complaints/my | Student | list query |
| GET | /complaints/summary | Student | |
| GET | /complaints/:id | Owner or admin | |
| GET | /complaints/:id/history | Owner or admin | |
| GET | /notifications | Student | |
| GET | /admin/dashboard | Admin | |
| GET | /admin/complaints | Admin | list query |
| GET | /admin/complaints/:id | Admin | |
| PATCH | /admin/complaints/:id/category | Admin | categoryId (number or null), department, remarks |
| PATCH | /admin/complaints/:id/status | Admin | status, remarks (required when rejecting) |

**List query:** `search, status, categoryId (number or review), department, from, to (YYYY-MM-DD, UTC),
sort (created_at, updated_at, title, status), order (asc, desc), page, limit (max 50)`
