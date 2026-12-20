/*
# Tighten grants to least privilege

1. Changes
- `orders`, `contact_messages`, `newsletter_subscribers`: the earlier migration
  granted SELECT/INSERT/UPDATE/DELETE to anon + authenticated. RLS blocked all
  of those beyond what policies allow, but grants should still match what the
  app actually uses:
  - orders: SELECT (own history) + INSERT (checkout) for authenticated;
    INSERT only for anon (guests cannot read other people's or even list rows).
  - contact_messages: INSERT for anon + authenticated (frontend insert only).
  - newsletter_subscribers: INSERT for anon + authenticated.
2. Security
- Reduces attack surface; no functional change for the app.
- Anon SELECT on orders removed: guests never need to read orders.
*/

REVOKE SELECT, INSERT, UPDATE, DELETE ON orders FROM anon;
REVOKE SELECT, INSERT, UPDATE, DELETE ON orders FROM authenticated;
REVOKE SELECT, INSERT, UPDATE, DELETE ON contact_messages FROM anon;
REVOKE SELECT, INSERT, UPDATE, DELETE ON contact_messages FROM authenticated;
REVOKE SELECT, INSERT, UPDATE, DELETE ON newsletter_subscribers FROM anon;
REVOKE SELECT, INSERT, UPDATE, DELETE ON newsletter_subscribers FROM authenticated;

GRANT SELECT, INSERT ON orders TO authenticated;
GRANT INSERT ON orders TO anon;
GRANT INSERT ON contact_messages TO anon, authenticated;
GRANT INSERT ON newsletter_subscribers TO anon, authenticated;
