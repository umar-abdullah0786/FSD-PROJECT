import mysql from 'mysql2/promise';
import { env } from './env.js';

export const pool = mysql.createPool({
  ...env.db,
  connectionLimit: 10,
  timezone: 'Z',
  charset: 'utf8mb4',
});

// Keep database timestamps in UTC; the browser converts them to local time.
pool.pool.on('connection', (connection) => connection.query("SET time_zone = '+00:00'"));

/** Runs a parameterised query and returns the rows. */
export async function query(sql, params = []) {
  const [rows] = await pool.execute(sql, params);
  return rows;
}

/** Runs `work(connection)` inside a transaction. */
export async function transaction(work) {
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();
    const result = await work(connection);
    await connection.commit();
    return result;
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}
