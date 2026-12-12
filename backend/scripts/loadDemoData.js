// Adds sample complaints so the dashboards have records to show.
import { runSqlFiles } from './shared.js';

try {
  await runSqlFiles(['demo-data.sql']);
} catch (error) {
  console.error(error.code === 'ER_DUP_ENTRY' ? 'Demo data is already loaded.' : `Failed: ${error.message || error.code}`);
  process.exit(1);
}
