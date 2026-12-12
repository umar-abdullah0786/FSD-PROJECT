import * as complaints from '../services/complaintService.js';
import { getDashboard } from '../services/analyticsService.js';
import { asyncHandler } from '../utils/http.js';

export const dashboard = asyncHandler(async (_req, res) => res.json(await getDashboard()));

export const list = asyncHandler(async (req, res) => res.json(await complaints.listComplaints(req.query)));

const detail = async (id, user) => ({
  complaint: await complaints.getComplaint(id, user),
  history: await complaints.getHistory(id, user),
});

export const getOne = asyncHandler(async (req, res) => res.json(await detail(req.params.id, req.user)));

export const changeCategory = asyncHandler(async (req, res) => {
  await complaints.updateCategory(req.params.id, req.body, req.user.id);
  res.json(await detail(req.params.id, req.user));
});

export const changeStatus = asyncHandler(async (req, res) => {
  await complaints.updateStatus(req.params.id, req.body, req.user.id);
  res.json(await detail(req.params.id, req.user));
});
