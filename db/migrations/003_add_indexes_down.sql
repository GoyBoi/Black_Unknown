-- Rollback Migration: Remove Performance Indexes
-- Description: Remove the indexes added in migration 003
-- Date: 2025-11-13

-- Drop indexes created in migration 003
DROP INDEX IF EXISTS idx_products_category;
DROP INDEX IF EXISTS idx_products_shop_id;
DROP INDEX IF EXISTS idx_products_featured;
DROP INDEX IF EXISTS idx_products_price;
DROP INDEX IF EXISTS idx_orders_user_id;
DROP INDEX IF EXISTS idx_orders_status;
DROP INDEX IF EXISTS idx_orders_created_at;
DROP INDEX IF EXISTS idx_cart_items_user_id;
DROP INDEX IF EXISTS idx_cart_items_product_id;
DROP INDEX IF EXISTS idx_products_shop_category;
DROP INDEX IF EXISTS idx_orders_user_status;
DROP INDEX IF EXISTS idx_orders_status_created_at;
DROP INDEX IF EXISTS idx_products_shop_featured;
DROP INDEX IF EXISTS idx_order_items_order_product;
DROP INDEX IF EXISTS idx_products_category_price;

-- Remove migration tracking
DELETE FROM temp_migration_tracker WHERE migration_name = '003_add_indexes';