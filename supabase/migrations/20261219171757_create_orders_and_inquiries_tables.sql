/*
# Create restaurant tables (single-tenant, no auth)

1. New Tables
- `orders` — pizza orders placed from the checkout page
  - `id` (uuid, primary key)
  - `customer_name` (text, not null)
  - `phone` (text, not null)
  - `email` (text, not null)
  - `address` (text, not null)
  - `items` (jsonb, not null) — array of {name, size, qty, price}
  - `total` (integer, not null) — order total in rupees
  - `payment_method` (text, not null) — 'cod' or 'card'
  - `payment_status` (text, not null, default 'pending')
  - `notes` (text, nullable)
  - `created_at` (timestamptz, default now())
- `contact_messages` — messages from the contact form
  - `id`, `name`, `email`, `message`, `created_at`
- `newsletter_subscribers` — email signups
  - `id`, `email` (unique), `created_at`
2. Security
- Enable RLS on all three tables.
- Grant SELECT/INSERT to anon + authenticated (public, no-sign-in app).
- Policies: anon may insert and read only what the app needs.
*/

CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name text NOT NULL,
  phone text NOT NULL,
  email text NOT NULL,
  address text NOT NULL,
  items jsonb NOT NULL,
  total integer NOT NULL,
  payment_method text NOT NULL DEFAULT 'cod',
  payment_status text NOT NULL DEFAULT 'pending',
  notes text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE newsletter_subscribers ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT ON orders TO anon, authenticated;
GRANT SELECT, INSERT ON contact_messages TO anon, authenticated;
GRANT SELECT, INSERT ON newsletter_subscribers TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can place an order" ON orders;
CREATE POLICY "Anyone can place an order" ON orders
FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "Anyone can view orders" ON orders;
CREATE POLICY "Anyone can view orders" ON orders
FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Anyone can send a message" ON contact_messages;
CREATE POLICY "Anyone can send a message" ON contact_messages
FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "Anyone can subscribe" ON newsletter_subscribers;
CREATE POLICY "Anyone can subscribe" ON newsletter_subscribers
FOR INSERT TO anon, authenticated WITH CHECK (true);
