CREATE DATABASE IF NOT EXISTS mm_fraud_platform;
CREATE USER IF NOT EXISTS 'mmfp'@'%' IDENTIFIED BY 'mmfp_password';
GRANT ALL PRIVILEGES ON mm_fraud_platform.* TO 'mmfp'@'%';
FLUSH PRIVILEGES;
