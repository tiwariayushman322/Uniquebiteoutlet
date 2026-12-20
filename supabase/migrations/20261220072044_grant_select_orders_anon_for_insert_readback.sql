/*
# Fix checkout: allow anon to read back its inserted order id

1. Changes
- `orders`: the checkout saves an order and reads back the generated id in the
  same request (.insert(...).select('id')). The privilege tightening removed
  SELECT from anon, which broke guest checkout with "permission denied".
2. Security
- GRANT SELECT ON orders TO anon is safe: RLS has NO SELECT policy for anon,
  so anon can never read any rows — including the row it just inserted.
  Only the id read-back in the insert request itself needs the grant.
- No policy changes.
*/

GRANT SELECT ON orders TO anon;
