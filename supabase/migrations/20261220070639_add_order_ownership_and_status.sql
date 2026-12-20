/*
# Add customer accounts to orders + kitchen status

1. Modified Tables
- `orders`
  - `user_id` (uuid, nullable, references auth.users) — the signed-in customer
    who placed the order. Null for guest (not signed in) orders. Defaults to
    the current user's id automatically when someone is signed in.
  - `order_status` (text, not null, default 'Pending') — kitchen flow status:
    Pending, Confirmed, Preparing, Ready or Completed.
2. Security changes
- The previous blanket "anyone can view all orders" policy is REMOVED so
  customers can only ever read their own orders.
- New policies:
  - Guests (anon) may still place orders, but only anonymous ones
    (user_id must be empty).
  - Signed-in customers may place orders that belong to themselves.
  - Signed-in customers may read only their own order history.
- New index on user_id for fast history lookups.
3. Notes
- Grants stay unchanged (SELECT/INSERT already granted to anon + authenticated).
- Sign-up uses Supabase email/password with email confirmation off.
*/

ALTER TABLE orders
  ADD COLUMN IF NOT EXISTS user_id uuid DEFAULT auth.uid()
  REFERENCES auth.users(id) ON DELETE SET NULL;

ALTER TABLE orders
  ADD COLUMN IF NOT EXISTS order_status text NOT NULL DEFAULT 'Pending';

CREATE INDEX IF NOT EXISTS idx_orders_user_id ON orders (user_id);

DROP POLICY IF EXISTS "Anyone can place an order" ON orders;
DROP POLICY IF EXISTS "Anyone can view orders" ON orders;

CREATE POLICY "Guests can place orders"
ON orders FOR INSERT
TO anon
WITH CHECK (user_id IS NULL);

CREATE POLICY "Customers can place own orders"
ON orders FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Customers can view own orders"
ON orders FOR SELECT
TO authenticated
USING (auth.uid() = user_id);
