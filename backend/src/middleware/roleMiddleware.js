import { HttpError } from '../utils/http.js';

export const requireRole = (role) => (req, _res, next) =>
  next(req.user?.role === role ? undefined : new HttpError(403, 'You do not have access to this resource.'));
