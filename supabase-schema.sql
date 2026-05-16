-- REAL-DOLL E-commerce Database Schema
-- Run this in Supabase SQL Editor: https://supabase.com/dashboard/project/eberhuaumjgmcdnvevaq/sql/new

CREATE TABLE IF NOT EXISTS rd_categories (
  id SERIAL PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS rd_products (
  id SERIAL PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  price INTEGER NOT NULL,
  original_price INTEGER,
  category TEXT REFERENCES rd_categories(slug) ON DELETE CASCADE,
  material TEXT,
  height TEXT,
  description TEXT NOT NULL,
  features TEXT[] DEFAULT '{}',
  rating NUMERIC(2,1) DEFAULT 0,
  review_count INTEGER DEFAULT 0,
  stock_status TEXT DEFAULT 'in_stock',
  is_new BOOLEAN DEFAULT false,
  limited BOOLEAN DEFAULT false,
  sizing TEXT,
  size_desc TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS rd_product_specs (
  id SERIAL PRIMARY KEY,
  product_slug TEXT REFERENCES rd_products(slug) ON DELETE CASCADE,
  label TEXT NOT NULL,
  value TEXT NOT NULL,
  category TEXT CHECK (category IN ('material', 'measurements', 'features', 'options')),
  sort_order INTEGER DEFAULT 0
);

CREATE TABLE IF NOT EXISTS rd_price_tiers (
  id SERIAL PRIMARY KEY,
  product_slug TEXT REFERENCES rd_products(slug) ON DELETE CASCADE,
  label TEXT NOT NULL,
  price INTEGER NOT NULL,
  description TEXT,
  popular BOOLEAN DEFAULT false
);

CREATE TABLE IF NOT EXISTS rd_product_galleries (
  id SERIAL PRIMARY KEY,
  product_slug TEXT REFERENCES rd_products(slug) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  sort_order INTEGER DEFAULT 0
);

CREATE TABLE IF NOT EXISTS rd_faqs (
  id SERIAL PRIMARY KEY,
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  category TEXT,
  sort_order INTEGER DEFAULT 0
);

CREATE INDEX IF NOT EXISTS idx_rd_products_category ON rd_products(category);
CREATE INDEX IF NOT EXISTS idx_rd_products_slug ON rd_products(slug);
CREATE INDEX IF NOT EXISTS idx_rd_specs_product ON rd_product_specs(product_slug);
CREATE INDEX IF NOT EXISTS idx_rd_tiers_product ON rd_price_tiers(product_slug);
CREATE INDEX IF NOT EXISTS idx_rd_galleries_product ON rd_product_galleries(product_slug);

ALTER TABLE rd_products ENABLE ROW LEVEL SECURITY;
ALTER TABLE rd_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE rd_product_specs ENABLE ROW LEVEL SECURITY;
ALTER TABLE rd_price_tiers ENABLE ROW LEVEL SECURITY;
ALTER TABLE rd_product_galleries ENABLE ROW LEVEL SECURITY;
ALTER TABLE rd_faqs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "anon_read_products" ON rd_products FOR SELECT USING (true);
CREATE POLICY "anon_read_categories" ON rd_categories FOR SELECT USING (true);
CREATE POLICY "anon_read_specs" ON rd_product_specs FOR SELECT USING (true);
CREATE POLICY "anon_read_tiers" ON rd_price_tiers FOR SELECT USING (true);
CREATE POLICY "anon_read_galleries" ON rd_product_galleries FOR SELECT USING (true);
CREATE POLICY "anon_read_faqs" ON rd_faqs FOR SELECT USING (true);

-- Contact form submissions
CREATE TABLE IF NOT EXISTS rd_contacts (
  id SERIAL PRIMARY KEY,
  name TEXT DEFAULT '',
  email TEXT NOT NULL,
  subject TEXT DEFAULT 'General Inquiry',
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Newsletter subscribers
CREATE TABLE IF NOT EXISTS rd_newsletter_subscribers (
  id SERIAL PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  subscribed BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE rd_contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE rd_newsletter_subscribers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "service_insert_contacts" ON rd_contacts FOR INSERT WITH CHECK (true);
CREATE POLICY "service_upsert_subscribers" ON rd_newsletter_subscribers FOR INSERT WITH CHECK (true);
CREATE POLICY "service_update_subscribers" ON rd_newsletter_subscribers FOR UPDATE USING (true);
