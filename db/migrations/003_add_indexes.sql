-- Migration: Add Performance Indexes
-- Description: Add essential indexes to improve query performance
-- Date: 2025-11-13

-- This migration adds critical indexes for performance optimization

-- Products table indexes
-- Index on category for filtering products by category
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);

-- Index on shop_id for fetching products by shop
CREATE INDEX IF NOT EXISTS idx_products_shop_id ON products(shop_id);

-- Index on featured for fetching featured products
CREATE INDEX IF NOT EXISTS idx_products_featured ON products(featured);

-- Index on price for price-based filtering
CREATE INDEX IF NOT EXISTS idx_products_price ON products(price);

-- Orders table indexes
-- Index on user_id for fetching user orders history
CREATE INDEX IF NOT EXISTS idx_orders_user_id ON orders(user_id);

-- Index on status for filtering orders by status
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);

-- Index on created_at for time-based queries and analytics
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at);

-- Cart items table indexes
-- Index on user_id for fetching user's cart items
CREATE INDEX IF NOT EXISTS idx_cart_items_user_id ON cart_items(user_id);

-- Index on product_id for finding cart items by product
CREATE INDEX IF NOT EXISTS idx_cart_items_product_id ON cart_items(product_id);

-- Composite indexes
-- Index on shop_id and category for shop category browsing
CREATE INDEX IF NOT EXISTS idx_products_shop_category ON products(shop_id, category);

-- Index on user_id and status for getting user orders by status
CREATE INDEX IF NOT EXISTS idx_orders_user_status ON orders(user_id, status);

-- Index on status and created_at for order management
CREATE INDEX IF NOT EXISTS idx_orders_status_created_at ON orders(status, created_at);

-- Additional composite indexes
-- Index on shop_id and featured for featured shop products
CREATE INDEX IF NOT EXISTS idx_products_shop_featured ON products(shop_id, featured);

-- Index on order_id and product_id for order detail queries
CREATE INDEX IF NOT EXISTS idx_order_items_order_product ON order_items(order_id, product_id);

-- Index on category and price for price sorting in categories
CREATE INDEX IF NOT EXISTS idx_products_category_price ON products(category, price);

-- Track this migration
INSERT INTO temp_migration_tracker (migration_name) VALUES ('003_add_indexes');