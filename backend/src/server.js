import { env } from './config/env.js';
import { pool } from './config/database.js';
import { app } from './app.js';

if (env.jwtSecret.length < 32) {
  console.error('JWT_SECRET in backend/.env must be at least 32 characters. Run "npm run db:setup" first.');
  process.exit(1);
}

try {
  await pool.query('SELECT 1 FROM users LIMIT 1');
} catch (error) {
  console.error(`Cannot use the database: ${error.message || error.code}`);
  console.error('Start MySQL (XAMPP), check backend/.env, then run "npm run db:setup".');
  process.exit(1);
}

app.listen(env.port, () => console.log(`CampusFlow API running on http://localhost:${env.port}`));
