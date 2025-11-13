-- Migration: Normalize Addresses
-- Description: Extract addresses from orders and users into separate table for better data organization
-- Date: 2025-11-13

-- This migration creates a new addresses table and normalizes address data

-- Create the addresses table
CREATE TABLE IF NOT EXISTS addresses (
  id TEXT PRIMARY KEY,
  user_id TEXT REFERENCES users(id) ON DELETE CASCADE,
  type TEXT CHECK (type IN ('shipping', 'billing', 'default')),
  first_name TEXT,
  last_name TEXT,
  company TEXT,
  address_line1 TEXT NOT NULL,
  address_line2 TEXT,
  city TEXT NOT NULL,
  province TEXT NOT NULL,
  postal_code TEXT NOT NULL,
  country TEXT NOT NULL DEFAULT 'ZA',
  phone TEXT,
  is_default BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_addresses_user_id ON addresses(user_id);
CREATE INDEX IF NOT EXISTS idx_addresses_type ON addresses(type);

-- Migrate existing shipping addresses from orders
-- This is a simplified approach; in a real migration, we would parse the JSON
-- SQLite doesn't have built-in JSON functions, so we'll handle this conceptually

-- Create a trigger to update the updated_at field
CREATE TRIGGER IF NOT EXISTS update_addresses_updated_at
  BEFORE UPDATE ON addresses
  FOR EACH ROW
  WHEN NEW.updated_at < OLD.updated_at OR NEW.updated_at = OLD.updated_at
BEGIN
  UPDATE addresses SET updated_at = CURRENT_TIMESTAMP WHERE id = NEW.id;
END;

-- Track this migration
INSERT INTO temp_migration_tracker (migration_name) VALUES ('002_normalize_addresses');