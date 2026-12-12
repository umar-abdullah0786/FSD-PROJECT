import { query } from '../config/database.js';
import { STATUSES } from '../utils/constants.js';

const TREND_DAYS = 30;

function dailySeries(rows) {
  const counts = new Map(rows.map((row) => [row.day, Number(row.total)]));
  const today = new Date();
  return Array.from({ length: TREND_DAYS }, (_, index) => {
    const date = new Date(today);
    date.setUTCDate(date.getUTCDate() - (TREND_DAYS - 1 - index));
    const day = date.toISOString().slice(0, 10);
    return { day, total: counts.get(day) || 0 };
  });
}

/** Every figure here is calculated from database records. */
export async function getDashboard() {
  const since = `UTC_DATE() - INTERVAL ${TREND_DAYS - 1} DAY`;
  const [statusRows, categoryRows, departmentRows, submitted, resolved, [average], [review]] = await Promise.all([
    query('SELECT status, COUNT(*) AS total FROM complaints GROUP BY status'),
    query(`SELECT name, total FROM (
             SELECT cat.id, cat.name, COUNT(c.id) AS total
             FROM categories cat LEFT JOIN complaints c ON c.category_id = cat.id
             GROUP BY cat.id, cat.name) t ORDER BY id`),
    query(`SELECT COALESCE(c.assigned_department, cat.department, 'Manual Review') AS department_name, COUNT(*) AS total
           FROM complaints c LEFT JOIN categories cat ON cat.id = c.category_id
           GROUP BY department_name ORDER BY total DESC`),
    query(`SELECT DATE_FORMAT(created_at, '%Y-%m-%d') AS day, COUNT(*) AS total
           FROM complaints WHERE created_at >= ${since} GROUP BY day`),
    query(`SELECT DATE_FORMAT(updated_at, '%Y-%m-%d') AS day, COUNT(DISTINCT complaint_id) AS total
           FROM complaint_updates
           WHERE status = 'Resolved' AND previous_status <> 'Resolved' AND updated_at >= ${since}
           GROUP BY day`),
    query(`SELECT AVG(TIMESTAMPDIFF(MINUTE, c.created_at, h.resolved_at)) / 60 AS hours
           FROM complaints c
           JOIN (SELECT complaint_id, MAX(updated_at) AS resolved_at FROM complaint_updates
                 WHERE status = 'Resolved' AND previous_status <> 'Resolved' GROUP BY complaint_id) h
             ON h.complaint_id = c.id
           WHERE c.status = 'Resolved'`),
    query("SELECT COUNT(*) AS total FROM complaints WHERE category_id IS NULL AND status IN ('Pending','In Progress')"),
  ]);

  const byStatus = STATUSES.map((status) => ({
    name: status,
    total: Number(statusRows.find((row) => row.status === status)?.total || 0),
  }));
  const submissions = dailySeries(submitted);
  const resolutions = dailySeries(resolved);

  return {
    totals: {
      all: byStatus.reduce((sum, row) => sum + row.total, 0),
      ...Object.fromEntries(byStatus.map((row) => [row.name, row.total])),
    },
    needsReview: Number(review.total),
    averageResolutionHours: average.hours === null ? null : Math.round(Number(average.hours) * 10) / 10,
    byStatus,
    byCategory: categoryRows.map((row) => ({ name: row.name, total: Number(row.total) })),
    byDepartment: departmentRows.map((row) => ({ name: row.department_name, total: Number(row.total) })),
    trends: submissions.map((row, i) => ({ day: row.day, submitted: row.total, resolved: resolutions[i].total })),
  };
}
