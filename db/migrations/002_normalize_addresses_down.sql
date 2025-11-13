-- Rollback Migration: Revert Addresses Normalization
-- Description: Remove the addresses table created in migration 002
-- Date: 2025-11-13

-- Drop the addresses table
-- Note: This is a destructive operation that loses data
DROP TABLE IF EXISTS addresses;

-- Remove the trigger
DROP TRIGGER IF EXISTS update_addresses_updated_at;

-- Remove migration tracking
DELETE FROM temp_migration_tracker WHERE migration_name = '002_normalize_addresses';