import crypto from 'node:crypto';
import { Op, col, fn, where as ormWhere } from 'sequelize';
import { Category, Complaint, ComplaintUpdate, User, sequelize } from '../models/index.js';
import { classifyComplaint } from './classificationService.js';
import { HttpError } from '../utils/http.js';

export async function createComplaint(userId, { title, description, location, additionalDetails }) {
  const result = classifyComplaint(title, description);

  return sequelize.transaction(async (transaction) => {
    const category = result.category
      ? await Category.findOne({ attributes: ['id'], where: { name: result.category }, transaction })
      : null;
    const complaint = await Complaint.create(
      {
        reference_no: crypto.randomUUID(),
        user_id: userId,
        category_id: category?.id ?? null,
        suggested_category_id: category?.id ?? null,
        title,
        description,
        location,
        additional_details: additionalDetails || null,
        matched_keywords: result.matchedKeywords.join(', ').slice(0, 500),
        explanation: result.explanation,
      },
      { transaction },
    );

    const reference = `CF-${new Date().getUTCFullYear()}-${String(complaint.id).padStart(6, '0')}`;
    await complaint.update({ reference_no: reference }, { transaction });
    await ComplaintUpdate.create(
      {
        complaint_id: complaint.id,
        previous_status: null,
        status: 'Pending',
        remarks: 'Complaint submitted.',
        updated_by: userId,
      },
      { transaction },
    );

    return { id: complaint.id, reference_no: reference, status: 'Pending', classification: result };
  });
}

/** Lists complaints. Pass `userId` to restrict the result to one student. */
export async function listComplaints(filters = {}, userId = null) {
  const where = {};
  const clauses = [];

  if (userId) where.user_id = userId;
  if (filters.status) where.status = filters.status;
  if (filters.categoryId === 'review') where.category_id = { [Op.is]: null };
  else if (filters.categoryId) where.category_id = Number(filters.categoryId);
  if (filters.from || filters.to) {
    where.created_at = {
      ...(filters.from ? { [Op.gte]: `${filters.from} 00:00:00` } : {}),
      ...(filters.to ? { [Op.lte]: `${filters.to} 23:59:59` } : {}),
    };
  }
  if (filters.department) {
    clauses.push(
      ormWhere(fn('COALESCE', col('Complaint.assigned_department'), col('category.department')), filters.department),
    );
  }
  if (filters.search?.trim()) {
    const like = `%${filters.search.trim().replace(/[\\%_]/g, '\\$&')}%`;
    const matches = [
      { title: { [Op.like]: like } },
      { reference_no: { [Op.like]: like } },
      { location: { [Op.like]: like } },
    ];
    if (!userId) matches.push({ '$student.name$': { [Op.like]: like } });
    clauses.push({ [Op.or]: matches });
  }

  const sort = ['created_at', 'updated_at', 'title', 'status'].includes(filters.sort) ? filters.sort : 'created_at';
  const order = filters.order === 'asc' ? 'ASC' : 'DESC';
  const limit = Math.min(Number(filters.limit) || 10, 50);
  const page = Math.max(Number(filters.page) || 1, 1);
  const { count: total, rows } = await Complaint.findAndCountAll({
    attributes: [
      'id',
      'reference_no',
      'title',
      'location',
      'status',
      'created_at',
      'updated_at',
      'category_id',
      'assigned_department',
    ],
    where: { ...where, ...(clauses.length ? { [Op.and]: clauses } : {}) },
    include: [
      { model: User, as: 'student', attributes: ['name', 'email'], required: false },
      { model: Category, as: 'category', attributes: ['name', 'department'], required: false },
    ],
    order: [[sort, order], ['id', order]],
    limit,
    offset: (page - 1) * limit,
    distinct: true,
  });
  const items = rows.map((complaint) => ({
    id: complaint.id,
    reference_no: complaint.reference_no,
    title: complaint.title,
    location: complaint.location,
    status: complaint.status,
    created_at: complaint.created_at,
    updated_at: complaint.updated_at,
    category_id: complaint.category_id,
    category: complaint.category?.name ?? null,
    department: complaint.assigned_department || complaint.category?.department || null,
    student_name: complaint.student?.name ?? null,
    student_email: complaint.student?.email ?? null,
  }));
  return { items, total, page, limit, pages: Math.max(Math.ceil(total / limit), 1) };
}

/** Returns one complaint. A student asking for someone else's gets 404. */
export async function getComplaint(id, user) {
  const ownerOnly = user.role !== 'admin';
  const complaint = await Complaint.findOne({
    where: { id, ...(ownerOnly ? { user_id: user.id } : {}) },
    attributes: [
      'id',
      'reference_no',
      'title',
      'location',
      'status',
      'created_at',
      'updated_at',
      'category_id',
      'description',
      'additional_details',
      'matched_keywords',
      'explanation',
      'suggested_category_id',
      'assigned_department',
    ],
    include: [
      { model: User, as: 'student', attributes: ['name', 'email'] },
      { model: Category, as: 'category', attributes: ['name', 'department'] },
      { model: Category, as: 'suggested_category', attributes: ['name'] },
    ],
  });
  if (!complaint) throw new HttpError(404, 'Complaint not found.');
  const record = complaint.get({ plain: true });
  return {
    id: record.id,
    reference_no: record.reference_no,
    title: record.title,
    location: record.location,
    status: record.status,
    created_at: record.created_at,
    updated_at: record.updated_at,
    category_id: record.category_id,
    category: record.category?.name ?? null,
    department: record.assigned_department || record.category?.department || null,
    student_name: record.student.name,
    student_email: record.student.email,
    description: record.description,
    additional_details: record.additional_details,
    matched_keywords: record.matched_keywords,
    explanation: record.explanation,
    suggested_category_id: record.suggested_category_id,
    suggested_category: record.suggested_category?.name ?? null,
    assigned_department: record.assigned_department,
  };
}

export async function getHistory(id, user) {
  await getComplaint(id, user);
  const updates = await ComplaintUpdate.findAll({
    where: { complaint_id: id },
    attributes: ['id', 'previous_status', 'status', 'remarks', 'updated_at'],
    include: [{ model: User, as: 'updated_by_user', attributes: ['name', 'role'] }],
    order: [['updated_at', 'ASC'], ['id', 'ASC']],
  });
  return updates.map((update) => ({
    id: update.id,
    previous_status: update.previous_status,
    status: update.status,
    remarks: update.remarks,
    updated_at: update.updated_at,
    updated_by_name: update.updated_by_user.name,
    updated_by_role: update.updated_by_user.role,
  }));
}

async function lockComplaint(transaction, id) {
  const complaint = await Complaint.findByPk(id, { transaction, lock: transaction.LOCK.UPDATE });
  if (!complaint) throw new HttpError(404, 'Complaint not found.');
  const category = complaint.category_id
    ? await Category.findByPk(complaint.category_id, {
        attributes: ['name', 'department'],
        transaction,
      })
    : null;
  return {
    complaint,
    status: complaint.status,
    category_id: complaint.category_id,
    assigned_department: complaint.assigned_department,
    category: category?.name ?? null,
    department: category?.department ?? null,
  };
}

const addHistory = (transaction, id, previous, status, remarks, adminId) =>
  ComplaintUpdate.create(
    {
      complaint_id: id,
      previous_status: previous,
      status,
      remarks: remarks.slice(0, 1200),
      updated_by: adminId,
    },
    { transaction },
  );

export async function updateStatus(id, { status, remarks = '' }, adminId) {
  await sequelize.transaction(async (transaction) => {
    const current = await lockComplaint(transaction, id);
    if (current.status === status && !remarks) {
      throw new HttpError(400, 'Change the status or add a remark before saving.');
    }
    if (status === 'Rejected' && current.status !== 'Rejected' && !remarks) {
      throw new HttpError(400, 'Add a remark explaining why the complaint is rejected.');
    }
    await current.complaint.update({ status }, { transaction });
    await addHistory(transaction, id, current.status, status, remarks, adminId);
  });
}

export async function updateCategory(id, { categoryId, department, remarks = '' }, adminId) {
  await sequelize.transaction(async (transaction) => {
    const current = await lockComplaint(transaction, id);

    let category = null;
    if (categoryId !== null) {
      category = await Category.findByPk(categoryId, { transaction });
      if (!category) throw new HttpError(400, 'That category does not exist.');
    }

    let override = null;
    if (department && department !== category?.department) {
      const known = await Category.findOne({ attributes: ['id'], where: { department }, transaction });
      if (!known) throw new HttpError(400, 'That department does not exist.');
      override = department;
    }

    if (current.category_id === (category?.id ?? null) && current.assigned_department === override) {
      throw new HttpError(400, 'The category and department are unchanged.');
    }

    await current.complaint.update(
      { category_id: category?.id ?? null, assigned_department: override },
      { transaction },
    );

    const describe = (name, dept) => `${name || 'Manual Review'}${dept ? ` (${dept})` : ''}`;
    const note = `Routing changed from ${describe(current.category, current.assigned_department || current.department)} to ${describe(category?.name, override || category?.department)}.`;
    await addHistory(
      transaction,
      id,
      current.status,
      current.status,
      remarks ? `${note} ${remarks}` : note,
      adminId,
    );
  });
}
