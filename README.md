# FSD-PROJECT - CampusFlow

**AI-Based University Complaint Classification & Routing System**

Students report problems, a keyword-based rule engine suggests a category and department,
and administrators manage each complaint to resolution.

> The classifier is a transparent JavaScript rule engine, not a trained machine-learning model.

## Requirements

- Node.js 20.19 or newer (22 LTS recommended)
- MySQL 8 or MariaDB 10.4+ (XAMPP is fine)

## Run it

1. Start **MySQL** in the XAMPP Control Panel.
2. Open a terminal in the `campusFlow` folder:

```bash
npm run install:all   # installs everything (needs internet the first time)
npm run db:setup      # creates backend/.env, the database, categories and accounts
npm run db:demo       # optional: sample complaints for the dashboards
npm run dev           # starts the API and the website