# Project memory

## Product intent & audience

- "Unique Bite Restaurant" — Pizza outlet; multi-page restaurant/café web app (Home, Menu, Checkout & Payment, About, Contact, FAQ).
- Menu: 10 veg pizzas with fixed Regular/Medium/Large pricing (₹99–₹240); Indian-style toppings focus (paneer, corn, mushroom).
- Audience: local pizza customers; playful brand, luxury presentation; prices in INR.
- Online payments via Stripe deferred — checkout saves orders to database (Supabase) with cash-on-delivery plus a card/UPI option marked "pay via link later".

## Brand personality & voice

- Warm, heartfelt, joy-focused: "A Little Slice of Happiness", sharing moments, made-with-love messaging.
- Tone: playful and fun, wrapped in an elegant/luxury visual style.

## Visual design & UX direction

- Colors: Emerald (#10B981) primary, Forest (#064E3B) deep accent, light background; gold accents in hero particles.
- Home hero: 3D floating pizza (tilts with mouse) over animated particle background ("dough dust" in emerald/gold).
- Interactions: scroll-triggered fade-ins, custom cursor with trailing ring, animated stat counters, testimonial carousel, smooth scroll nav, responsive hamburger menu, back-to-top, FAQ accordion, newsletter form, validated contact form, Google Maps embed.
- Menu page: size switcher per pizza (Regular/Medium/Large), add-to-cart, full pricing table; cart state via React context.
- Fully responsive; micro-interactions and consistent spacing/hierarchy.

## Decisions, constraints & rationale

- Framework is vite-react; user text asked for pure HTML/CSS/vanilla JS, but the build follows the framework stack (React, Tailwind, lucide-react, react-router, Supabase) per `.bolt/prompt` global instructions.
- `@/` path alias (maps to `src/`) used for imports; lucide-react for icons; no extra UI/icon packages.
- Orders and contact-form messages persisted to the project database; Stripe not yet connected — card/UPI checkout saves order and defers payment link. Keep any Stripe secret key referenced via secure storage only, never committed.
- **WhatsApp order flow**: on "Place Order," the order saves to the database first, then WhatsApp opens automatically to the owner's number (96213 42296) pre-filled with order details (items, sizes, quantities, total, customer name/phone/address). Fallback "Open WhatsApp Again" button on the confirmation screen (for blocked pop-ups).
- Business phone displayed sitewide **without the +91 prefix** ("96213 42296") — top bar, nav (tap-to-call), Home "Call to Order", footer, contact page, FAQ, WhatsApp section. Dialer adds country code automatically.
- Database RLS permissions tightened earlier broke guest order insertion (checkout read-back failed); fixed so guest checkout works again.
- Supabase auth rejects weak/common passwords — expected behavior, communicated to user.
- Multi-page routing in App.tsx; SEO meta tags and Google Fonts in HTML head; semantic HTML and WCAG accessibility targeted.
- Shared components: nav, footer, custom cursor, back-to-top, cart context, Supabase client.

## Open questions & assumptions

- Live card payments: awaiting user setting up Stripe, then wiring real processing; user promised a follow-up prompt refining the payment section.
- Delivery zones, business email/address, and map location not yet provided (placeholders used); phone number confirmed.
- Placeholder imagery (picsum/placehold.co) in use; real photos may replace later.
- Typo "Veg Extravagang" kept from source menu data — confirm intended name (likely "Extravaganza").