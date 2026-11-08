-- ==============================================================================
-- Student Care Test - Initial Database Schema (PostgreSQL)
-- ==============================================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Schools Table
CREATE TABLE IF NOT EXISTS schools (
    id VARCHAR(64) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    code VARCHAR(32) UNIQUE NOT NULL,
    address TEXT,
    city VARCHAR(100),
    state VARCHAR(50),
    phone VARCHAR(30),
    principal_name VARCHAR(150),
    active_academic_year VARCHAR(30) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Users Table
CREATE TABLE IF NOT EXISTS users (
    id VARCHAR(64) PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    role VARCHAR(30) NOT NULL CHECK (role IN ('ADMIN', 'TEACHER', 'CAREGIVER', 'STUDENT')),
    school_id VARCHAR(64) REFERENCES schools(id) ON DELETE CASCADE,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Classrooms Table
CREATE TABLE IF NOT EXISTS classrooms (
    id VARCHAR(64) PRIMARY KEY,
    school_id VARCHAR(64) REFERENCES schools(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    grade VARCHAR(20) NOT NULL,
    section VARCHAR(20) NOT NULL,
    teacher_id VARCHAR(64) REFERENCES users(id) ON DELETE SET NULL,
    capacity INT DEFAULT 30
);

-- Seed Initial Demo Record
INSERT INTO schools (id, name, code, address, city, state, phone, principal_name, active_academic_year)
VALUES ('sch_01', 'Oakridge Demonstration Academy', 'ODA-001', '123 Education Blvd', 'Metro City', 'CA', '+1 555-019-2834', 'Dr. Evelyn Reed', '2026-2027')
ON CONFLICT (id) DO NOTHING;

INSERT INTO users (id, email, first_name, last_name, role, school_id, is_active)
VALUES 
    ('usr_01', 'admin@studentcare.local', 'Sarah', 'Connor', 'ADMIN', 'sch_01', TRUE),
    ('usr_02', 'teacher@studentcare.local', 'John', 'Keating', 'TEACHER', 'sch_01', TRUE)
ON CONFLICT (id) DO NOTHING;

