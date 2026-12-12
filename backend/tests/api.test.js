// API and security tests. They need MySQL and use a separate "campusflow_test" database.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';

process.env.DB_NAME = 'campusflow_test';
process.env.AUTH_RATE_LIMIT = '1000';
process.env.JWT_SECRET = crypto.randomBytes(48).toString('hex');

const { runSqlFiles } = await import('../scripts/shared.js');
const { app } = await import('../src/app.js');
const { pool, query } = await import('../src/config/database.js');
const { sequelize } = await import('../src/models/index.js');

let server;
let base;

before(async () => {
  await runSqlFiles(['schema.sql', 'seed.sql']);
  server = app.listen(0);
  base = `http://127.0.0.1:${server.address().port}/api`;
});

after(async () => {
  server?.close();
  await sequelize.close();
  await pool.query('DROP DATABASE IF EXISTS campusflow_test');
  await pool.end();
});

function client() {
  let cookie = '';
  const call = async (method, path, body, headers = { 'X-Requested-With': 'CampusFlow' }) => {
    const response = await fetch(base + path, {
      method,
      headers: { 'Content-Type': 'application/json', Cookie: cookie, ...headers },
      body: body ? JSON.stringify(body) : undefined,
    });
    const set = response.headers.get('set-cookie');
    if (set) cookie = set.split(';')[0];
    return { status: response.status, body: await response.json(), set };
  };
  call.cookie = () => cookie;
  call.useCookie = (value) => { cookie = value; };
  return call;
}

const alice = client();
const bob = client();
const admin = client();
let complaintId;

test('registration creates a student only, with a hashed password', async () => {
  const res = await alice('POST', '/auth/register', {
    name: 'Alice', email: 'alice@test.edu', password: 'Secret123', role: 'admin',
  });
  assert.equal(res.status, 201);
  assert.equal(res.body.user.role, 'student');
  assert.match(res.set, /HttpOnly/);
  assert.match(res.set, /SameSite=Strict/);
  const [row] = await query('SELECT password_hash FROM users WHERE email = ?', ['alice@test.edu']);
  assert.match(row.password_hash, /^\$2[aby]\$/);
});

test('duplicate email and invalid input are rejected', async () => {
  const duplicate = await client()('POST', '/auth/register', { name: 'A2', email: 'alice@test.edu', password: 'Secret123' });
  assert.equal(duplicate.status, 409);
  const weak = await client()('POST', '/auth/register', { name: 'X', email: 'bad', password: '1' });
  assert.equal(weak.status, 400);
  const short = await alice('POST', '/complaints', { title: 'Hi', description: 'short', location: '' });
  assert.equal(short.status, 400);
});

test('unauthenticated and cross-site requests are blocked', async () => {
  const anonymous = client();
  for (const path of ['/complaints/my', '/admin/dashboard', '/admin/complaints', '/categories', '/auth/me']) {
    assert.equal((await anonymous('GET', path)).status, 401, path);
  }
  assert.equal((await alice('POST', '/complaints', {}, {})).status, 403);
});

test('student submits a complaint that is classified and stored as Pending', async () => {
  const res = await alice('POST', '/complaints', {
    title: 'WiFi is down', description: 'The internet in the library has not worked all week.', location: 'Library',
  });
  assert.equal(res.status, 201);
  assert.match(res.body.reference_no, /^CF-\d{4}-\d{6}$/);
  assert.equal(res.body.status, 'Pending');
  assert.equal(res.body.classification.category, 'IT');
  complaintId = res.body.id;

  const mine = await alice('GET', '/complaints/my?search=wifi&status=Pending&sort=title&order=asc');
  assert.equal(mine.body.total, 1);
  assert.equal(mine.body.items[0].department, 'IT Support');
  assert.equal((await alice('GET', '/complaints/my?from=2000-01-01&to=2000-01-02')).body.total, 0);
  assert.equal((await alice('GET', '/complaints/my?from=yesterday')).status, 400);
});

test("a student cannot see another student's complaint or admin data", async () => {
  await bob('POST', '/auth/register', { name: 'Bob', email: 'bob@test.edu', password: 'Secret123' });
  assert.equal((await bob('GET', `/complaints/${complaintId}`)).status, 404);
  assert.equal((await bob('GET', `/complaints/${complaintId}/history`)).status, 404);
  assert.equal((await bob('GET', '/complaints/my')).body.total, 0);
  assert.equal((await bob('GET', '/admin/dashboard')).status, 403);
  assert.equal((await bob('PATCH', `/admin/complaints/${complaintId}/status`, { status: 'Resolved' })).status, 403);
});

test('portals are separated by role', async () => {
  const wrong = await client()('POST', '/auth/login', { email: 'alice@test.edu', password: 'Secret123', portal: 'admin' });
  assert.equal(wrong.status, 401);
  const ok = await admin('POST', '/auth/login', { email: 'admin@campusflow.edu', password: 'Admin@12345', portal: 'admin' });
  assert.equal(ok.status, 200);
});

test('search input is treated as data, not SQL', async () => {
  const res = await admin('GET', `/admin/complaints?search=${encodeURIComponent("' OR 1=1 --")}`);
  assert.equal(res.status, 200);
  assert.equal(res.body.total, 0);
  assert.equal((await admin('GET', '/admin/complaints?search=%25')).body.total, 0);
  assert.equal((await admin('GET', '/admin/complaints?sort=password_hash')).status, 400);
});

test('admin corrects routing, updates status and history records every change', async () => {
  const path = `/admin/complaints/${complaintId}`;
  const category = await admin('PATCH', `${path}/category`, { categoryId: 6, remarks: 'Cabling fault.' });
  assert.equal(category.status, 200);
  assert.equal(category.body.complaint.department, 'Maintenance Office');
  assert.equal(category.body.complaint.suggested_category, 'IT');

  const override = await admin('PATCH', `${path}/category`, { categoryId: 6, department: 'IT Support' });
  assert.equal(override.body.complaint.department, 'IT Support');

  assert.equal((await admin('PATCH', `${path}/status`, { status: 'Rejected' })).status, 400);
  assert.equal((await admin('PATCH', `${path}/status`, { status: 'Closed' })).status, 400);

  await admin('PATCH', `${path}/status`, { status: 'In Progress', remarks: 'Team assigned.' });
  const done = await admin('PATCH', `${path}/status`, { status: 'Resolved', remarks: 'Fixed.' });
  assert.equal(done.body.history.length, 5);
  assert.equal(done.body.history.at(-1).previous_status, 'In Progress');

  const view = await alice('GET', `/complaints/${complaintId}/history`);
  assert.equal(view.body.history.at(-1).remarks, 'Fixed.');
  assert.equal((await alice('GET', '/notifications')).body.notifications.length, 4);
});

test('dashboard figures come from the stored records', async () => {
  const { body } = await admin('GET', '/admin/dashboard');
  assert.equal(body.totals.all, 1);
  assert.equal(body.totals.Resolved, 1);
  assert.equal(body.byCategory.find((c) => c.name === 'Maintenance').total, 1);
  assert.equal(body.byDepartment[0].name, 'IT Support');
  assert.equal(body.trends.at(-1).submitted, 1);
  assert.equal(body.trends.at(-1).resolved, 1);
});

test('profile can be renamed, and a password change needs the current password', async () => {
  const rename = await bob('PATCH', '/auth/profile', { name: 'Robert', currentPassword: '', newPassword: '' });
  assert.equal(rename.status, 200);
  assert.equal(rename.body.user.name, 'Robert');
  assert.equal((await bob('PATCH', '/auth/profile', { name: 'Robert', newPassword: 'short' })).status, 400);
  const wrong = await bob('PATCH', '/auth/profile', { name: 'Robert', currentPassword: 'nope', newPassword: 'Another123' });
  assert.equal(wrong.status, 400);
  const ok = await bob('PATCH', '/auth/profile', { name: 'Robert', currentPassword: 'Secret123', newPassword: 'Another123' });
  assert.equal(ok.status, 200);
});

test('complaints sharing a department are counted in one group', async () => {
  const created = await bob('POST', '/complaints', {
    title: 'Printer broken', description: 'The printer and computer in the lab do not work.', location: 'Lab 1',
  });
  assert.equal(created.status, 201);

  const firstPage = await admin('GET', '/admin/complaints?sort=created_at&order=asc&page=1&limit=1');
  const secondPage = await admin('GET', '/admin/complaints?sort=created_at&order=asc&page=2&limit=1');
  assert.equal(firstPage.body.total, 2);
  assert.equal(firstPage.body.items[0].id, complaintId);
  assert.equal(secondPage.body.items[0].id, created.body.id);
  assert.equal(secondPage.body.pages, 2);

  const { body } = await admin('GET', '/admin/dashboard');
  assert.deepEqual(body.byDepartment, [{ name: 'IT Support', total: 2 }]);
});

test('logout invalidates the old token', async () => {
  const stolen = alice.cookie();
  assert.equal((await alice('POST', '/auth/logout')).status, 200);
  alice.useCookie(stolen);
  assert.equal((await alice('GET', '/auth/me')).status, 401);
});
