-- Rollback Migration: Remove Unique Constraints
-- Description: Remove the unique constraints added in migration 001
-- Date: 2025-11-13

-- Drop unique index on shops name
DROP INDEX IF EXISTS shops_name_unique;

-- Drop unique index on products SKU and shop
DROP INDEX IF EXISTS products_sku_shop_unique;

-- Remove the sku column from products (only if no dependencies)
-- Note: This is a destructive operation that loses data
-- ALTER TABLE products DROP COLUMN sku; -- Not supported in SQLite

-- Remove migration tracking
DELETE FROM temp_migration_tracker WHERE migration_name = '001_add_unique_constraints';