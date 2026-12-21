# Project memory

## Product intent & audience

- "Unique Bite Restaurant" — Pizza outlet; multi-page restaurant/café web app (Home, Menu, Checkout & Payment, About, Contact, FAQ).
- Menu: 10 veg pizzas with fixed Regular/Medium/Large pricing (₹99–₹240); Indian-style toppings focus (paneer, corn, mushroom).
- Audience: local pizza customers, primarily mobile users; playful brand, luxury presentation; prices in INR.
- Payments: Stripe deferred — checkout saves orders to database (Supabase) with cash-on-delivery plus a deferred "pay via link later" option.

## Brand personality & voice

- Warm, heartfelt, joy-focused: "A Little Slice of Happiness", sharing moments, made-with-love messaging.
- Tone: playful and fun, wrapped in an elegant/luxury visual style.

## Visual design & UX direction

- Colors: Emerald (#10B981) primary, Forest (#064E3B) deep accent, light background; gold accents in hero particles.
- Home hero: 3D floating pizza (tilts with mouse) over animated particle background ("dough dust" in emerald/gold).
- Interactions: scroll-triggered fade-ins, custom cursor with trailing ring (desktop-only consideration for touch devices), animated stat counters, testimonial carousel, smooth scroll nav, responsive hamburger menu, back-to-top, FAQ accordion, newsletter form, validated contact form, Google Maps embed.
- Menu page: size switcher per pizza (Regular/Medium/Large), add-to-cart, full pricing table; cart state via React context.
- Prefer snappy micro-animations for new UI; fully responsive, consistent spacing/hierarchy.
- Brand app icons generated from an SVG pizza mark in emerald/forest colors for PWA/home-screen use.

## Decisions, constraints & rationale

- Framework is vite-react (React, Tailwind, lucide-react, react-router, Supabase) per `.bolt/prompt` global instructions; `@/` path alias; no extra UI/icon packages.
- Orders and contact-form messages persisted to the project database; keep any Stripe secret key referenced via secure storage only, never committed.
- **WhatsApp order flow**: on "Place Order," order saves to database first, then WhatsApp opens automatically to the owner's number pre-filled with order details (items, sizes, quantities, total, customer name/phone/address). Fallback "Open WhatsApp Again" button on the confirmation screen; checkout uses safe order IDs on read-back.
- Business phone displayed sitewide **without the +91 prefix** ("96213 42296") across top bar, nav, footer, contact, FAQ, WhatsApp section.
- **PWA + mobile reliability (added for mobile-complaint request)**: installable app manifest + branded icons, offline service worker caching only the app shell (never interfering with live Supabase ordering), and SPA fallback so deep links/refreshes on `/menu`, `/checkout`, `/orders` work on hosted site. Reason: mobile users reported broken access; direct-route fallback and installability were the gaps, not viewport/layout.
- Database RLS permissions tuned so guest order insertion (checkout read-back) works; Supabase auth rejects weak/common passwords — expected behavior.
- Multi-page routing in App.tsx; SEO meta tags, Google Fonts, and PWA/mobile metadata in HTML head; semantic HTML and WCAG accessibility targeted.
- Shared components: nav, footer, custom cursor, back-to-top, cart context, Supabase client.
- Note: no physical device testing possible; mobile assets and production build verified only.

## Open questions & assumptions

- Awaiting Stripe credentials from user; user promised a follow-up prompt refining the payment section.
- Delivery zones, business email/address, and map location not yet provided (placeholders used); phone number confirmed.
- Placeholder imagery (picsum/placehold.co) in use; real photos may replace later.
- Typo "Veg Extravagang" kept from source menu data — confirm intended name (likely "Extravaganza").
- Whether the custom cursor should be disabled on touch devices is unverified; confirm user is satisfied with mobile fix before further changes.