-- CampusFlow schema (MySQL 8+ and MariaDB 10.4+, which XAMPP ships)
-- WARNING: running this file drops and recreates the CampusFlow tables.
CREATE DATABASE IF NOT EXISTS campusflow CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE campusflow;

DROP TABLE IF EXISTS complaint_updates;
DROP TABLE IF EXISTS complaints;
DROP TABLE IF EXISTS categories;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
  id            INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name          VARCHAR(100) NOT NULL,
  email         VARCHAR(190) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role          ENUM('student','admin') NOT NULL DEFAULT 'student',
  token_version INT UNSIGNED NOT NULL DEFAULT 0,
  created_at    TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE categories (
  id         INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name       VARCHAR(60) NOT NULL UNIQUE,
  department VARCHAR(100) NOT NULL
) ENGINE=InnoDB;

CREATE TABLE complaints (
  id                    INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  reference_no          VARCHAR(40) NOT NULL UNIQUE,
  user_id               INT UNSIGNED NOT NULL,
  category_id           INT UNSIGNED NULL,          -- NULL means Manual Review
  suggested_category_id INT UNSIGNED NULL,          -- what the rule engine proposed
  assigned_department   VARCHAR(100) NULL,          -- set only when an admin overrides it
  title                 VARCHAR(150) NOT NULL,
  description           TEXT NOT NULL,
  location              VARCHAR(150) NOT NULL,
  additional_details    TEXT NULL,
  status                ENUM('Pending','In Progress','Resolved','Rejected') NOT NULL DEFAULT 'Pending',
  matched_keywords      VARCHAR(500) NOT NULL DEFAULT '',
  explanation           VARCHAR(600) NOT NULL DEFAULT '',
  created_at            TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at            TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_complaint_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE RESTRICT,
  CONSTRAINT fk_complaint_category FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE RESTRICT,
  CONSTRAINT fk_complaint_suggested FOREIGN KEY (suggested_category_id) REFERENCES categories(id) ON DELETE SET NULL,
  INDEX idx_complaints_user (user_id, created_at),
  INDEX idx_complaints_status (status),
  INDEX idx_complaints_category (category_id),
  INDEX idx_complaints_created (created_at)
) ENGINE=InnoDB;

CREATE TABLE complaint_updates (
  id              INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  complaint_id    INT UNSIGNED NOT NULL,
  previous_status ENUM('Pending','In Progress','Resolved','Rejected') NULL,
  status          ENUM('Pending','In Progress','Resolved','Rejected') NOT NULL,
  remarks         VARCHAR(1200) NOT NULL DEFAULT '',
  updated_by      INT UNSIGNED NOT NULL,
  updated_at      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_update_complaint FOREIGN KEY (complaint_id) REFERENCES complaints(id) ON DELETE CASCADE,
  CONSTRAINT fk_update_user FOREIGN KEY (updated_by) REFERENCES users(id) ON DELETE RESTRICT,
  INDEX idx_updates_complaint (complaint_id, updated_at),
  INDEX idx_updates_status (status, updated_at)
) ENGINE=InnoDB;
