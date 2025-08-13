-- ========================================
-- DATABASE: tracknnotify
-- ========================================

CREATE DATABASE IF NOT EXISTS tracknnotify;
USE tracknnotify;

-- ========================================
-- TABLE: users (Login system)
-- ========================================
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'faculty') DEFAULT 'faculty',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ========================================
-- TABLE: faculty (Faculty information)
-- ========================================
CREATE TABLE faculty (
    faculty_id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    department VARCHAR(100),
    telegram_chat_id VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ========================================
-- TABLE: attendance (Faculty attendance logs)
-- ========================================
CREATE TABLE attendance (
    id INT PRIMARY KEY AUTO_INCREMENT,
    faculty_id VARCHAR(50) NOT NULL,
    date DATE NOT NULL,
    time_in TIME NOT NULL,
    time_out TIME,
    FOREIGN KEY (faculty_id) REFERENCES faculty(faculty_id) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ========================================
-- TABLE: notifications (Sent notifications)
-- ========================================
CREATE TABLE notifications (
    id INT PRIMARY KEY AUTO_INCREMENT,
    faculty_id VARCHAR(50) NOT NULL,
    message TEXT NOT NULL,
    method ENUM('telegram', 'phpmailer') NOT NULL,
    status ENUM('success', 'failed') NOT NULL,
    sent_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (faculty_id) REFERENCES faculty(faculty_id) ON DELETE CASCADE
);

-- ========================================
-- INDEXES for performance
-- ========================================
CREATE INDEX idx_faculty_email ON faculty(email);
CREATE INDEX idx_attendance_date ON attendance(date);
CREATE INDEX idx_notifications_faculty ON notifications(faculty_id);
