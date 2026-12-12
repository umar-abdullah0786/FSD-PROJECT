import { DataTypes, Sequelize } from 'sequelize';
import { env } from '../config/env.js';

export const sequelize = new Sequelize(env.db.database, env.db.user, env.db.password, {
  dialect: 'mysql',
  host: env.db.host,
  port: env.db.port,
  timezone: '+00:00',
  logging: false,
  pool: { max: 5, min: 0, idle: 10000 },
});

const modelOptions = { timestamps: false, freezeTableName: true };

export const User = sequelize.define(
  'User',
  {
    id: { type: DataTypes.INTEGER.UNSIGNED, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING(100), allowNull: false },
    email: { type: DataTypes.STRING(190), allowNull: false, unique: true },
    password_hash: { type: DataTypes.STRING(255), allowNull: false },
    role: { type: DataTypes.ENUM('student', 'admin'), allowNull: false, defaultValue: 'student' },
    token_version: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false, defaultValue: 0 },
    created_at: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
  },
  { ...modelOptions, tableName: 'users' },
);

export const Category = sequelize.define(
  'Category',
  {
    id: { type: DataTypes.INTEGER.UNSIGNED, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING(60), allowNull: false, unique: true },
    department: { type: DataTypes.STRING(100), allowNull: false },
  },
  { ...modelOptions, tableName: 'categories' },
);

export const Complaint = sequelize.define(
  'Complaint',
  {
    id: { type: DataTypes.INTEGER.UNSIGNED, primaryKey: true, autoIncrement: true },
    reference_no: { type: DataTypes.STRING(40), allowNull: false, unique: true },
    user_id: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
    category_id: { type: DataTypes.INTEGER.UNSIGNED, allowNull: true },
    suggested_category_id: { type: DataTypes.INTEGER.UNSIGNED, allowNull: true },
    assigned_department: { type: DataTypes.STRING(100), allowNull: true },
    title: { type: DataTypes.STRING(150), allowNull: false },
    description: { type: DataTypes.TEXT, allowNull: false },
    location: { type: DataTypes.STRING(150), allowNull: false },
    additional_details: { type: DataTypes.TEXT, allowNull: true },
    status: {
      type: DataTypes.ENUM('Pending', 'In Progress', 'Resolved', 'Rejected'),
      allowNull: false,
      defaultValue: 'Pending',
    },
    matched_keywords: { type: DataTypes.STRING(500), allowNull: false, defaultValue: '' },
    explanation: { type: DataTypes.STRING(600), allowNull: false, defaultValue: '' },
    created_at: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
    updated_at: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
  },
  { ...modelOptions, tableName: 'complaints' },
);

export const ComplaintUpdate = sequelize.define(
  'ComplaintUpdate',
  {
    id: { type: DataTypes.INTEGER.UNSIGNED, primaryKey: true, autoIncrement: true },
    complaint_id: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
    previous_status: { type: DataTypes.ENUM('Pending', 'In Progress', 'Resolved', 'Rejected'), allowNull: true },
    status: {
      type: DataTypes.ENUM('Pending', 'In Progress', 'Resolved', 'Rejected'),
      allowNull: false,
    },
    remarks: { type: DataTypes.STRING(1200), allowNull: false, defaultValue: '' },
    updated_by: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
    updated_at: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
  },
  { ...modelOptions, tableName: 'complaint_updates' },
);

Complaint.belongsTo(User, { as: 'student', foreignKey: 'user_id' });
Complaint.belongsTo(Category, { as: 'category', foreignKey: 'category_id' });
Complaint.belongsTo(Category, { as: 'suggested_category', foreignKey: 'suggested_category_id' });
Complaint.hasMany(ComplaintUpdate, { as: 'history', foreignKey: 'complaint_id' });
ComplaintUpdate.belongsTo(Complaint, { as: 'complaint', foreignKey: 'complaint_id' });
ComplaintUpdate.belongsTo(User, { as: 'updated_by_user', foreignKey: 'updated_by' });
User.hasMany(Complaint, { as: 'complaints', foreignKey: 'user_id' });
User.hasMany(ComplaintUpdate, { as: 'complaint_updates', foreignKey: 'updated_by' });
Category.hasMany(Complaint, { as: 'complaints', foreignKey: 'category_id' });
Category.hasMany(Complaint, { as: 'suggested_complaints', foreignKey: 'suggested_category_id' });
