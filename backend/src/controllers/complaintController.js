import * as complaints from '../services/complaintService.js';
import { getNotifications } from '../services/notificationService.js';
import { classifyComplaint } from '../services/classificationService.js';
import { query } from '../config/database.js';
import { asyncHandler } from '../utils/http.js';

export const create = asyncHandler(async (req, res) => {
  res.status(201).json(await complaints.createComplaint(req.user.id, req.body));
});

export const listMine = asyncHandler(async (req, res) => {
  res.json(await complaints.listComplaints(req.query, req.user.id));
});

export const summary = asyncHandler(async (req, res) => {
  const rows = await query('SELECT status, COUNT(*) AS total FROM complaints WHERE user_id = ? GROUP BY status', [
    req.user.id,
  ]);
  const totals = { all: 0, Pending: 0, 'In Progress': 0, Resolved: 0, Rejected: 0 };
  rows.forEach((row) => {
    totals[row.status] = Number(row.total);
    totals.all += Number(row.total);
  });
  res.json({ totals });
});

export const getOne = asyncHandler(async (req, res) => {
  res.json({ complaint: await complaints.getComplaint(req.params.id, req.user) });
});

export const history = asyncHandler(async (req, res) => {
  res.json({ history: await complaints.getHistory(req.params.id, req.user) });
});

export const notifications = asyncHandler(async (req, res) => {
  res.json({ notifications: await getNotifications(req.user.id) });
});

export const suggest = (req, res) => res.json(classifyComplaint(req.body.title, req.body.description));
