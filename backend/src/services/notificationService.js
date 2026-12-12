import { query } from '../config/database.js';

/** Notifications are the administrator updates on a student's own complaints. */
export const getNotifications = (userId) =>
  query(
    `SELECT h.id, h.complaint_id, h.previous_status, h.status, h.remarks, h.updated_at,
            c.reference_no, c.title
     FROM complaint_updates h JOIN complaints c ON c.id = h.complaint_id
     WHERE c.user_id = ? AND h.updated_by <> ?
     ORDER BY h.updated_at DESC, h.id DESC LIMIT 15`,
    [userId, userId],
  );
