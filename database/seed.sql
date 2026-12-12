-- Categories and starter accounts. Run after schema.sql.
-- DEMO PASSWORDS (change before any real use):
--   admin@campusflow.edu    Admin@12345
--   student@campusflow.edu  Student@123
USE campusflow;

INSERT INTO categories (id, name, department) VALUES
  (1,'IT','IT Support'),
  (2,'Hostel','Hostel Management'),
  (3,'Transport','Transport Office'),
  (4,'Accounts','Accounts Office'),
  (5,'Academic','Academic Office'),
  (6,'Maintenance','Maintenance Office'),
  (7,'Security','Security Office');

INSERT INTO users (id, name, email, password_hash, role) VALUES
  (1,'System Administrator','admin@campusflow.edu','$2b$12$5870jsZOQsEsYmOtSPdetuuRniNFD8PwwOkSDNDCDhTIXKOJkTX1y','admin'),
  (2,'Demo Student','student@campusflow.edu','$2b$12$Tar8Kj.oDiJzbJ1CGLqPkeUDNPE.qyXvesrI8avfA.jBERk8F/9ee','student');
