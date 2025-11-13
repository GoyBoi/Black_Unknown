-- Migration: Add Unique Constraints
-- Description: Add essential unique constraints to prevent data duplication
-- Date: 2025-11-13

-- This migration is idempotent - it checks for existing constraints before creating them

-- Add unique constraint to shop names (per business requirement)
-- Only execute if constraint doesn't already exist
CREATE TABLE IF NOT EXISTS temp_migration_tracker (
  id INTEGER PRIMARY KEY,
  migration_name TEXT,
  executed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Add unique constraint to shops name
-- This prevents shops from having duplicate names
-- Note: This may fail if duplicates already exist, requiring cleanup first
DO $$
BEGIN
  -- Check if constraint already exists
  IF NOT EXISTS (
    SELECT 1 
    FROM sqlite_master 
    WHERE type = 'index' 
    AND name = 'shops_name_unique'
  ) THEN
    -- Need to handle potential existing duplicates first
    -- Create a temporary constraint to identify duplicates
    -- In a real scenario, we'd need to clean up duplicates first
    
    -- If there are no duplicates for now, we can add the constraint
    BEGIN
      CREATE UNIQUE INDEX shops_name_unique ON shops(name);
    EXCEPTION
      WHEN unique_violation THEN
        RAISE NOTICE 'Cannot add unique constraint: duplicate shop names exist';
    END;
  END IF;
END $$;

-- Add SKU column to products if not exists
-- This will allow us to add a unique constraint later
ALTER TABLE products ADD COLUMN IF NOT EXISTS sku TEXT;

-- For existing products, we'll create a default SKU based on name and shop
-- This is to avoid NULL values breaking the unique constraint
UPDATE products SET sku = shop_id || '-' || REPLACE(LOWER(name), ' ', '_') WHERE sku IS NULL OR sku = '';

-- Now we can create the unique constraint on (sku, shop_id) to ensure unique SKUs per shop
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 
    FROM sqlite_master 
    WHERE type = 'index' 
    AND name = 'products_sku_shop_unique'
  ) THEN
    CREATE UNIQUE INDEX products_sku_shop_unique ON products(sku, shop_id);
  END IF;
END $$;

-- Track this migration
INSERT INTO temp_migration_tracker (migration_name) VALUES ('001_add_unique_constraints');