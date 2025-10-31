-- Create database and user (run with a privileged MySQL account)
CREATE DATABASE IF NOT EXISTS expenzo_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Ensure user exists and has privileges
CREATE USER IF NOT EXISTS 'gaurish'@'localhost' IDENTIFIED BY 'Iamgolu@0205';
GRANT ALL PRIVILEGES ON expenzo_db.* TO 'gaurish'@'localhost';
FLUSH PRIVILEGES;



