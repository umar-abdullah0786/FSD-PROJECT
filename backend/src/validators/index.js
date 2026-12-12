import { body, param, query } from 'express-validator';
import { STATUSES } from '../utils/constants.js';

const text = (field, label, min, max) =>
  body(field)
    .isString().withMessage(`${label} is required.`).bail()
    .trim()
    .isLength({ min, max }).withMessage(`${label} must be ${min} to ${max} characters.`);

const optionalText = (field, label, max) =>
  body(field)
    .optional({ values: 'falsy' })
    .isString().withMessage(`${label} must be text.`).bail()
    .trim()
    .isLength({ max }).withMessage(`${label} must be at most ${max} characters.`);

const password = (field) =>
  body(field)
    .isString().withMessage('Password is required.').bail()
    .isLength({ min: 8, max: 72 }).withMessage('Password must be 8 to 72 characters.').bail()
    .matches(/^(?=.*[A-Za-z])(?=.*\d)/).withMessage('Password needs at least one letter and one number.');

const email = body('email')
  .isString().withMessage('Email is required.').bail()
  .trim().toLowerCase()
  .isEmail().withMessage('Enter a valid email address.')
  .isLength({ max: 190 }).withMessage('Email is too long.');

export const registerRules = [text('name', 'Name', 2, 100), email, password('password')];

export const loginRules = [
  email,
  body('password').isString().notEmpty().withMessage('Password is required.'),
  body('portal').isIn(['student', 'admin']).withMessage('Unknown login portal.'),
];

export const profileRules = [
  text('name', 'Name', 2, 100),
  body('newPassword')
    .optional({ values: 'falsy' })
    .isString().isLength({ min: 8, max: 72 }).withMessage('Password must be 8 to 72 characters.').bail()
    .matches(/^(?=.*[A-Za-z])(?=.*\d)/).withMessage('Password needs at least one letter and one number.'),
  body('currentPassword')
    .if(body('newPassword').notEmpty())
    .isString().notEmpty().withMessage('Enter your current password to set a new one.'),
];

export const complaintRules = [
  text('title', 'Title', 5, 150),
  text('description', 'Description', 20, 3000),
  text('location', 'Location', 3, 150),
  optionalText('additionalDetails', 'Additional details', 1000),
];

export const suggestRules = [
  optionalText('title', 'Title', 150),
  optionalText('description', 'Description', 3000),
];

export const idRule = [param('id').isInt({ min: 1 }).withMessage('Invalid complaint id.').toInt()];

export const listRules = [
  query('search').optional().isString().isLength({ max: 100 }).withMessage('Search is too long.'),
  query('status').optional({ values: 'falsy' }).isIn(STATUSES).withMessage('Unknown status.'),
  query('categoryId').optional({ values: 'falsy' }).matches(/^(review|\d+)$/).withMessage('Unknown category.'),
  query('department').optional().isString().isLength({ max: 100 }).withMessage('Unknown department.'),
  query(['from', 'to']).optional({ values: 'falsy' }).isDate({ format: 'YYYY-MM-DD', strictMode: true }).withMessage('Use a valid date.'),
  query('sort').optional().isIn(['created_at', 'updated_at', 'title', 'status']).withMessage('Unknown sort field.'),
  query('order').optional().isIn(['asc', 'desc']).withMessage('Order must be asc or desc.'),
  query('page').optional().isInt({ min: 1, max: 100000 }).withMessage('Invalid page.'),
  query('limit').optional().isInt({ min: 1, max: 50 }).withMessage('Limit must be 1 to 50.'),
];

export const categoryRules = [
  ...idRule,
  body('categoryId')
    .custom((value) => value === null || (Number.isInteger(value) && value > 0))
    .withMessage('Choose a category or Manual Review.'),
  optionalText('department', 'Department', 100),
  optionalText('remarks', 'Remarks', 1000),
];

export const statusRules = [
  ...idRule,
  body('status').isIn(STATUSES).withMessage('Choose a valid status.'),
  optionalText('remarks', 'Remarks', 1000),
];
