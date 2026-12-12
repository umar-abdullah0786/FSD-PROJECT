import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { query } from '../config/database.js';
import { COOKIE_NAME } from '../utils/constants.js';
import { HttpError, asyncHandler } from '../utils/http.js';

export const requireAuth = asyncHandler(async (req, _res, next) => {
  const token = req.cookies?.[COOKIE_NAME];
  if (!token) throw new HttpError(401, 'Please log in to continue.');

  let payload;
  try {
    payload = jwt.verify(token, env.jwtSecret, { algorithms: ['HS256'] });
  } catch {
    throw new HttpError(401, 'Your session has expired. Please log in again.');
  }

  // The role always comes from the database, never from the client.
  const [user] = await query(
    'SELECT id, name, email, role, token_version, created_at FROM users WHERE id = ?',
    [payload.sub],
  );
  if (!user || user.token_version !== payload.ver) {
    throw new HttpError(401, 'Your session has expired. Please log in again.');
  }
  delete user.token_version;
  req.user = user;
  next();
});
