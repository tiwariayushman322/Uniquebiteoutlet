/*
# Add coupon fields to orders

1. Modified Tables
- `orders`
  - `coupon_code` (text, nullable) — the coupon code applied to the order, if any
  - `discount` (integer, not null, default 0) — amount saved in rupees from the coupon
2. Security
- No policy changes: existing anon/authenticated grants already cover the new columns.
*/

ALTER TABLE orders ADD COLUMN IF NOT EXISTS coupon_code text;
ALTER TABLE orders ADD COLUMN IF NOT EXISTS discount integer NOT NULL DEFAULT 0;
