import { z } from 'zod';

const email = z.string().trim().email('Enter a valid email address.');
export const newPassword = z
  .string()
  .min(8, 'Use at least 8 characters.')
  .max(72, 'Use at most 72 characters.')
  .regex(/^(?=.*[A-Za-z])(?=.*\d)/, 'Include at least one letter and one number.');
const name = z.string().trim().min(2, 'Enter your full name.').max(100);

export const loginSchema = z.object({ email, password: z.string().min(1, 'Enter your password.') });

export const registerSchema = z
  .object({ name, email, password: newPassword, confirm: z.string() })
  .refine((data) => data.password === data.confirm, { path: ['confirm'], message: 'Passwords do not match.' });

export const profileSchema = z
  .object({ name, currentPassword: z.string(), newPassword: z.union([z.literal(''), newPassword]) })
  .refine((data) => !data.newPassword || data.currentPassword, {
    path: ['currentPassword'],
    message: 'Enter your current password.',
  });
