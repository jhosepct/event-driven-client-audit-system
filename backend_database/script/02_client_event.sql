-- Create client_event table for Microservice C (Consumer/Audit)
CREATE TABLE IF NOT EXISTS client_event (
    id VARCHAR(36) PRIMARY KEY,
    client_id VARCHAR(36) NOT NULL,
    event_type VARCHAR(50) NOT NULL,
    payload JSON NOT NULL,
    
    -- Mandatory audit fields
    audit_state VARCHAR(20) NOT NULL DEFAULT 'PROCESSED',
    audit_insert_date TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    audit_insert_user VARCHAR(100) NOT NULL,

    -- Indexes to improve query performance
    INDEX idx_event_client_id (client_id),
    INDEX idx_event_type (event_type)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;