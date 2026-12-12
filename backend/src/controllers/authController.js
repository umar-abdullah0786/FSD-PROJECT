import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { query } from '../config/database.js';
import { COOKIE_NAME } from '../utils/constants.js';
import { HttpError, asyncHandler } from '../utils/http.js';

const ROUNDS = 12;
// Compared against when an email is unknown, so response time does not reveal it.
const DUMMY_HASH = bcrypt.hashSync('campusflow-dummy-password', ROUNDS);

const cookieOptions = { httpOnly: true, sameSite: 'strict', secure: env.cookieSecure, path: '/' };

function startSession(res, user) {
  const token = jwt.sign({ sub: String(user.id), ver: user.token_version }, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn,
  });
  res.cookie(COOKIE_NAME, token, { ...cookieOptions, maxAge: 8 * 60 * 60 * 1000 });
}

const publicUser = ({ id, name, email, role, created_at }) => ({ id, name, email, role, created_at });

const findById = async (id) => (await query('SELECT * FROM users WHERE id = ?', [id]))[0];

export const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  const hash = await bcrypt.hash(password, ROUNDS);
  let result;
  try {
    // The role is fixed here: public registration can only create students.
    result = await query(
      "INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, 'student')",
      [name, email, hash],
    );
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') throw new HttpError(409, 'An account with this email already exists.');
    throw error;
  }
  const user = await findById(result.insertId);
  startSession(res, user);
  res.status(201).json({ user: publicUser(user) });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password, portal } = req.body;
  const [user] = await query('SELECT * FROM users WHERE email = ?', [email]);
  const matches = await bcrypt.compare(password, user?.password_hash || DUMMY_HASH);
  if (!user || !matches || user.role !== portal) {
    throw new HttpError(401, 'Incorrect email or password for this portal.');
  }
  startSession(res, user);
  res.json({ user: publicUser(user) });
});

export const logout = asyncHandler(async (req, res) => {
  // Bumping the version invalidates every token issued earlier for this user.
  await query('UPDATE users SET token_version = token_version + 1 WHERE id = ?', [req.user.id]);
  res.clearCookie(COOKIE_NAME, cookieOptions);
  res.json({ message: 'Logged out.' });
});

export const me = (req, res) => res.json({ user: publicUser(req.user) });

export const updateProfile = asyncHandler(async (req, res) => {
  const { name, currentPassword, newPassword } = req.body;
  const user = await findById(req.user.id);

  if (newPassword) {
    if (!(await bcrypt.compare(currentPassword, user.password_hash))) {
      throw new HttpError(400, 'Your current password is incorrect.');
    }
    const hash = await bcrypt.hash(newPassword, ROUNDS);
    await query(
      'UPDATE users SET name = ?, password_hash = ?, token_version = token_version + 1 WHERE id = ?',
      [name, hash, user.id],
    );
  } else {
    await query('UPDATE users SET name = ? WHERE id = ?', [name, user.id]);
  }

  const updated = await findById(user.id);
  startSession(res, updated);
  res.json({ user: publicUser(updated) });
});
