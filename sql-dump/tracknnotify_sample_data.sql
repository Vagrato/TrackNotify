USE tracknnotify;

-- Sample users
INSERT INTO users (username, password, role)
VALUES
('admin', '$2b$10$hashedpasswordhere', 'admin'),
('faculty1', '$2b$10$hashedpasswordhere', 'faculty');

-- Sample faculty
INSERT INTO faculty (faculty_id, name, email, department, telegram_chat_id)
VALUES
('FAC-001', 'John Doe', 'johndoe@example.com', 'IT Department', '123456789'),
('FAC-002', 'Jane Smith', 'janesmith@example.com', 'Engineering', '987654321');

-- Sample attendance
INSERT INTO attendance (faculty_id, date, time_in, time_out)
VALUES
('FAC-001', '2025-08-10', '08:05:00', '17:15:00'),
('FAC-002', '2025-08-10', '08:10:00', NULL);

-- Sample notifications
INSERT INTO notifications (faculty_id, message, method, status)
VALUES
('FAC-001', 'Attendance recorded successfully', 'telegram', 'success'),
('FAC-002', 'Attendance recorded successfully', 'phpmailer', 'success');
