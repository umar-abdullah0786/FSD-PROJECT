import { query } from '../config/database.js';
import { asyncHandler } from '../utils/http.js';

export const list = asyncHandler(async (_req, res) => {
  res.json({ categories: await query('SELECT id, name, department FROM categories ORDER BY id') });
});
