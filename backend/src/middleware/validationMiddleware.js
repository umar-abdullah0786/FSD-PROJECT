import { validationResult } from 'express-validator';
import { HttpError } from '../utils/http.js';

export const validate = (rules) => [
  ...rules,
  (req, _res, next) => {
    const result = validationResult(req);
    if (result.isEmpty()) return next();
    const details = result.array({ onlyFirstError: true }).map((e) => ({ field: e.path, message: e.msg }));
    return next(new HttpError(400, details[0].message, details));
  },
];
