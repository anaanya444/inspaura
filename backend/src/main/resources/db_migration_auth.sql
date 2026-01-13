-- Authentication Migration Script for Inspaura
-- Run this script to add authentication tables to your existing database

-- Create users table
CREATE TABLE IF NOT EXISTS users (
    id VARCHAR(36) PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    name VARCHAR(100) NOT NULL,
    avatar VARCHAR(500),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email)
);

-- Create user_saved_images junction table
CREATE TABLE IF NOT EXISTS user_saved_images (
    id VARCHAR(36) PRIMARY KEY,
    user_id VARCHAR(36) NOT NULL,
    image_id VARCHAR(36) NOT NULL,
    saved_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (image_id) REFERENCES images(id) ON DELETE CASCADE,
    UNIQUE KEY unique_user_image (user_id, image_id),
    INDEX idx_user_id (user_id),
    INDEX idx_image_id (image_id)
);

-- Update collections table to add user ownership
-- Check if column exists before adding
SET @col_exists = (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS
                   WHERE table_schema = DATABASE()
                   AND table_name = 'collections'
                   AND column_name = 'user_id');

SET @query = IF(@col_exists = 0,
    'ALTER TABLE collections ADD COLUMN user_id VARCHAR(36)',
    'SELECT "Column user_id already exists" as info');
PREPARE stmt FROM @query;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- Create a default system user for existing collections
INSERT INTO users (id, email, password, name, avatar)
VALUES (
    'system-user-000-000-000-000000000001',
    'system@inspaura.com',
    '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewY5gyHqN/5NQr3G',  -- password: "system123"
    'System User',
    NULL
)
ON DUPLICATE KEY UPDATE email=email;

-- Assign existing collections to system user
UPDATE collections SET user_id = 'system-user-000-000-000-000000000001' WHERE user_id IS NULL;

-- Now make user_id NOT NULL and add foreign key
SET @fk_exists = (SELECT COUNT(*) FROM INFORMATION_SCHEMA.TABLE_CONSTRAINTS
                  WHERE table_schema = DATABASE()
                  AND table_name = 'collections'
                  AND constraint_name = 'fk_collection_user');

ALTER TABLE collections MODIFY user_id VARCHAR(36) NOT NULL;

SET @query = IF(@fk_exists = 0,
    'ALTER TABLE collections ADD CONSTRAINT fk_collection_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE',
    'SELECT "Foreign key fk_collection_user already exists" as info');
PREPARE stmt FROM @query;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- Verify the migration
SELECT 'Users table created' as status, COUNT(*) as count FROM users;
SELECT 'Collections updated' as status, COUNT(*) as count FROM collections WHERE user_id IS NOT NULL;
SELECT 'Migration complete!' as status;
