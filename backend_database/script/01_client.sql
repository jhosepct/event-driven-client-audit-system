-- Create client table for Microservice A (Producer)
CREATE TABLE IF NOT EXISTS client (
    id VARCHAR(36) PRIMARY KEY,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    phone_number VARCHAR(20) NOT NULL,
    document_number VARCHAR(20) NOT NULL UNIQUE,
    
    -- Mandatory audit fields
    audit_state VARCHAR(20) NOT NULL DEFAULT 'ACTIVE',
    audit_insert_date TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    audit_insert_user VARCHAR(100) NOT NULL,

    -- Indexes to improve query performance
    INDEX idx_client_email (email),
    INDEX idx_client_document (document_number)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;