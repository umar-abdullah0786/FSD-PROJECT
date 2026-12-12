// Creates the tables and accounts. WARNING: existing CampusFlow data is erased.
import { ensureEnvFile, runSqlFiles } from './shared.js';

ensureEnvFile();
try {
  await runSqlFiles(['schema.sql', 'seed.sql']);
  console.log('Database ready. Optional sample complaints: npm run db:demo');
} catch (error) {
  console.error(`Database setup failed: ${error.message || error.code}`);
  console.error('Check that MySQL is running and backend/.env has the correct DB_ settings.');
  process.exit(1);
}
