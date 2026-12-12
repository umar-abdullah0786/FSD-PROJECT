// Creates an administrator, or resets the password of an existing one.
// Usage: npm run create-admin -- "Full Name" admin@uni.edu "StrongPass123"
import bcrypt from 'bcrypt';
import { pool, query } from '../src/config/database.js';

const [name, email, password] = process.argv.slice(2);
if (!name || !email || !password || password.length < 8) {
  console.error('Usage: npm run create-admin -- "Full Name" email@uni.edu "password (8+ characters)"');
  process.exit(1);
}
const [existing] = await query('SELECT role FROM users WHERE email = ?', [email.toLowerCase()]);
if (existing && existing.role !== 'admin') {
  console.error('That email belongs to a student account.');
  process.exit(1);
}
const hash = await bcrypt.hash(password, 12);
await query(
  `INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, 'admin')
   ON DUPLICATE KEY UPDATE name = VALUES(name), password_hash = VALUES(password_hash),
     token_version = token_version + 1`,
  [name, email.toLowerCase(), hash],
);
console.log(`Administrator ready: ${email.toLowerCase()}`);
await pool.end();
