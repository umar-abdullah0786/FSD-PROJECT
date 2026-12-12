import fs from 'node:fs';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

export function ensureEnvFile() {
  const envPath = fileURLToPath(new URL('../.env', import.meta.url));
  if (fs.existsSync(envPath)) return;
  const example = fs.readFileSync(new URL('../.env.example', import.meta.url), 'utf8');
  const secret = crypto.randomBytes(48).toString('hex');
  fs.writeFileSync(envPath, example.replace(/^JWT_SECRET=.*$/m, `JWT_SECRET=${secret}`));
  console.log('Created backend/.env with a random JWT secret.');
}

/** Connects without selecting a database and applies DB_NAME to the SQL file. */
export async function runSqlFiles(files) {
  const { env } = await import('../src/config/env.js');
  const { default: mysql } = await import('mysql2/promise');
  const { database, ...server } = env.db;
  if (!/^\w+$/.test(database)) throw new Error('DB_NAME may contain only letters, numbers and underscores.');

  const connection = await mysql.createConnection({ ...server, multipleStatements: true, charset: 'utf8mb4' });
  try {
    await connection.query("SET time_zone = '+00:00'");
    for (const file of files) {
      const sql = fs
        .readFileSync(new URL(`../../database/${file}`, import.meta.url), 'utf8')
        .replace(/CREATE DATABASE IF NOT EXISTS campusflow/g, `CREATE DATABASE IF NOT EXISTS ${database}`)
        .replace(/USE campusflow;/g, `USE ${database};`);
      await connection.query(sql);
      console.log(`Applied database/${file}`);
    }
  } finally {
    await connection.end();
  }
}
