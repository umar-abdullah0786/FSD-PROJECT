-- Optional sample complaints for demonstrations. Run once, after seed.sql.
USE campusflow;
SET @now = UTC_TIMESTAMP();

INSERT INTO complaints (reference_no, user_id, category_id, suggested_category_id, title, description, location, status, matched_keywords, explanation, created_at, updated_at)
VALUES (CONCAT('CF-DEMO-', '0001'), 2, 1, 1, 'WiFi keeps disconnecting', 'The wifi network in the library drops every few minutes and the internet is unusable.', 'Central Library, 2nd floor', 'Resolved', 'wifi, internet, network', 'Suggested IT (IT Support) because the complaint mentions: wifi, internet, network.', @now - INTERVAL 24 DAY, @now - INTERVAL 22 DAY);
SET @id = LAST_INSERT_ID();
INSERT INTO complaint_updates (complaint_id, previous_status, status, remarks, updated_by, updated_at)
VALUES (@id, NULL, 'Pending', 'Complaint submitted.', 2, @now - INTERVAL 24 DAY);
INSERT INTO complaint_updates (complaint_id, previous_status, status, remarks, updated_by, updated_at)
VALUES (@id, 'Pending', 'Resolved', 'Access point replaced and tested.', 1, @now - INTERVAL 22 DAY);

INSERT INTO complaints (reference_no, user_id, category_id, suggested_category_id, title, description, location, status, matched_keywords, explanation, created_at, updated_at)
VALUES (CONCAT('CF-DEMO-', '0002'), 2, 3, 3, 'Bus arrives late every morning', 'The university bus on our route reaches the pickup point 30 minutes late.', 'Gulshan pickup point', 'In Progress', 'bus, pickup, route', 'Suggested Transport (Transport Office) because the complaint mentions: bus, pickup, route.', @now - INTERVAL 18 DAY, @now - INTERVAL 16 DAY);
SET @id = LAST_INSERT_ID();
INSERT INTO complaint_updates (complaint_id, previous_status, status, remarks, updated_by, updated_at)
VALUES (@id, NULL, 'Pending', 'Complaint submitted.', 2, @now - INTERVAL 18 DAY);
INSERT INTO complaint_updates (complaint_id, previous_status, status, remarks, updated_by, updated_at)
VALUES (@id, 'Pending', 'In Progress', 'Transport office is reviewing the schedule.', 1, @now - INTERVAL 16 DAY);

INSERT INTO complaints (reference_no, user_id, category_id, suggested_category_id, title, description, location, status, matched_keywords, explanation, created_at, updated_at)
VALUES (CONCAT('CF-DEMO-', '0003'), 2, 4, 4, 'Fee challan shows wrong amount', 'My fee challan includes dues that I already paid last semester.', 'Accounts counter', 'Resolved', 'fee, challan, dues', 'Suggested Accounts (Accounts Office) because the complaint mentions: fee, challan, dues.', @now - INTERVAL 16 DAY, @now - INTERVAL 14 DAY);
SET @id = LAST_INSERT_ID();
INSERT INTO complaint_updates (complaint_id, previous_status, status, remarks, updated_by, updated_at)
VALUES (@id, NULL, 'Pending', 'Complaint submitted.', 2, @now - INTERVAL 16 DAY);
INSERT INTO complaint_updates (complaint_id, previous_status, status, remarks, updated_by, updated_at)
VALUES (@id, 'Pending', 'Resolved', 'Challan corrected and reissued.', 1, @now - INTERVAL 14 DAY);

INSERT INTO complaints (reference_no, user_id, category_id, suggested_category_id, title, description, location, status, matched_keywords, explanation, created_at, updated_at)
VALUES (CONCAT('CF-DEMO-', '0004'), 2, 2, 2, 'No water in hostel washroom', 'There has been no water in the hostel washroom since yesterday.', 'Boys Hostel, Block B', 'Resolved', 'hostel, washroom, water', 'Suggested Hostel (Hostel Management) because the complaint mentions: hostel, washroom, water.', @now - INTERVAL 12 DAY, @now - INTERVAL 10 DAY);
SET @id = LAST_INSERT_ID();
INSERT INTO complaint_updates (complaint_id, previous_status, status, remarks, updated_by, updated_at)
VALUES (@id, NULL, 'Pending', 'Complaint submitted.', 2, @now - INTERVAL 12 DAY);
INSERT INTO complaint_updates (complaint_id, previous_status, status, remarks, updated_by, updated_at)
VALUES (@id, 'Pending', 'Resolved', 'Water pump repaired.', 1, @now - INTERVAL 10 DAY);

INSERT INTO complaints (reference_no, user_id, category_id, suggested_category_id, title, description, location, status, matched_keywords, explanation, created_at, updated_at)
VALUES (CONCAT('CF-DEMO-', '0005'), 2, 5, 5, 'Attendance not updated', 'My attendance for the database course is not updated on record.', 'CS Department', 'Pending', 'attendance, course', 'Suggested Academic (Academic Office) because the complaint mentions: attendance, course.', @now - INTERVAL 9 DAY, @now - INTERVAL 9 DAY);
SET @id = LAST_INSERT_ID();
INSERT INTO complaint_updates (complaint_id, previous_status, status, remarks, updated_by, updated_at)
VALUES (@id, NULL, 'Pending', 'Complaint submitted.', 2, @now - INTERVAL 9 DAY);

INSERT INTO complaints (reference_no, user_id, category_id, suggested_category_id, title, description, location, status, matched_keywords, explanation, created_at, updated_at)
VALUES (CONCAT('CF-DEMO-', '0006'), 2, 6, 6, 'Broken fan in classroom', 'Two ceiling fans are not working and need repair before the next lectures week.', 'Room 204, Block C', 'In Progress', 'fan, repair, classroom', 'Suggested Maintenance (Maintenance Office) because the complaint mentions: fan, repair, classroom.', @now - INTERVAL 7 DAY, @now - INTERVAL 5 DAY);
SET @id = LAST_INSERT_ID();
INSERT INTO complaint_updates (complaint_id, previous_status, status, remarks, updated_by, updated_at)
VALUES (@id, NULL, 'Pending', 'Complaint submitted.', 2, @now - INTERVAL 7 DAY);
INSERT INTO complaint_updates (complaint_id, previous_status, status, remarks, updated_by, updated_at)
VALUES (@id, 'Pending', 'In Progress', 'Electrician assigned.', 1, @now - INTERVAL 5 DAY);

INSERT INTO complaints (reference_no, user_id, category_id, suggested_category_id, title, description, location, status, matched_keywords, explanation, created_at, updated_at)
VALUES (CONCAT('CF-DEMO-', '0007'), 2, 7, 7, 'Laptop stolen from cafeteria', 'My bag with a laptop was stolen and the guard was not present.', 'Main cafeteria', 'In Progress', 'stolen, guard', 'Suggested Security (Security Office) because the complaint mentions: stolen, guard.', @now - INTERVAL 5 DAY, @now - INTERVAL 3 DAY);
SET @id = LAST_INSERT_ID();
INSERT INTO complaint_updates (complaint_id, previous_status, status, remarks, updated_by, updated_at)
VALUES (@id, NULL, 'Pending', 'Complaint submitted.', 2, @now - INTERVAL 5 DAY);
INSERT INTO complaint_updates (complaint_id, previous_status, status, remarks, updated_by, updated_at)
VALUES (@id, 'Pending', 'In Progress', 'Security is checking camera footage.', 1, @now - INTERVAL 3 DAY);

INSERT INTO complaints (reference_no, user_id, category_id, suggested_category_id, title, description, location, status, matched_keywords, explanation, created_at, updated_at)
VALUES (CONCAT('CF-DEMO-', '0008'), 2, 1, 1, 'Printer not working', 'The lab printer shows a software error and prints nothing.', 'Computer Lab 3', 'Pending', 'printer, software', 'Suggested IT (IT Support) because the complaint mentions: printer, software.', @now - INTERVAL 3 DAY, @now - INTERVAL 3 DAY);
SET @id = LAST_INSERT_ID();
INSERT INTO complaint_updates (complaint_id, previous_status, status, remarks, updated_by, updated_at)
VALUES (@id, NULL, 'Pending', 'Complaint submitted.', 2, @now - INTERVAL 3 DAY);

INSERT INTO complaints (reference_no, user_id, category_id, suggested_category_id, title, description, location, status, matched_keywords, explanation, created_at, updated_at)
VALUES (CONCAT('CF-DEMO-', '0009'), 2, NULL, NULL, 'Request for a quiet study space', 'Students need somewhere calm to sit between classes during the day.', 'Block A', 'Pending', '', 'No category keywords were found, so an administrator will review this complaint.', @now - INTERVAL 2 DAY, @now - INTERVAL 2 DAY);
SET @id = LAST_INSERT_ID();
INSERT INTO complaint_updates (complaint_id, previous_status, status, remarks, updated_by, updated_at)
VALUES (@id, NULL, 'Pending', 'Complaint submitted.', 2, @now - INTERVAL 2 DAY);

INSERT INTO complaints (reference_no, user_id, category_id, suggested_category_id, title, description, location, status, matched_keywords, explanation, created_at, updated_at)
VALUES (CONCAT('CF-DEMO-', '0010'), 2, 4, 4, 'Scholarship payment delayed', 'My scholarship payment for this term has not arrived yet.', 'Accounts Office', 'Rejected', 'payment, scholarship', 'Suggested Accounts (Accounts Office) because the complaint mentions: payment, scholarship.', @now - INTERVAL 10 DAY, @now - INTERVAL 8 DAY);
SET @id = LAST_INSERT_ID();
INSERT INTO complaint_updates (complaint_id, previous_status, status, remarks, updated_by, updated_at)
VALUES (@id, NULL, 'Pending', 'Complaint submitted.', 2, @now - INTERVAL 10 DAY);
INSERT INTO complaint_updates (complaint_id, previous_status, status, remarks, updated_by, updated_at)
VALUES (@id, 'Pending', 'Rejected', 'Duplicate of an earlier request already being processed.', 1, @now - INTERVAL 8 DAY);

INSERT INTO complaints (reference_no, user_id, category_id, suggested_category_id, title, description, location, status, matched_keywords, explanation, created_at, updated_at)
VALUES (CONCAT('CF-DEMO-', '0011'), 2, 7, 7, 'Street light off near gate', 'The light near the back gate is off and the area feels unsafe at night.', 'Back gate', 'Pending', 'unsafe', 'Suggested Security (Security Office) because the complaint mentions: unsafe.', @now - INTERVAL 1 DAY, @now - INTERVAL 1 DAY);
SET @id = LAST_INSERT_ID();
INSERT INTO complaint_updates (complaint_id, previous_status, status, remarks, updated_by, updated_at)
VALUES (@id, NULL, 'Pending', 'Complaint submitted.', 2, @now - INTERVAL 1 DAY);
