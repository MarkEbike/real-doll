# REAL-DOLL

REAL-DOLL is a luxury storefront built with Next.js for premium companion dolls, lingerie, and intimate accessories. The current codebase already supports a polished storefront experience, multilingual UI, product detail pages, contact capture, cart and wishlist flows, and a partial Supabase-backed catalog.

This project is intended to become a real e-commerce site. The remaining static product content is temporary and should be phased out as real catalog, inventory, pricing, and order data are introduced.

## Positioning

- Store type: premium direct-to-consumer e-commerce
- Frontend role: branded storefront, product discovery, conversion, and customer inquiry
- Backend direction: Supabase-backed catalog and content now, full commerce workflows next
- Current phase: storefront mostly built, commerce operations partially mocked

## Tech Stack

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS 4
- Supabase JavaScript client
- Local browser storage for cart and wishlist state

## Local Development

Install dependencies and start the dev server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Useful scripts:

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Environment Variables

The project currently reads these variables:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_KEY=
```

Notes:

- `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are used for catalog reads.
- `SUPABASE_SERVICE_KEY` is used by write routes such as contact/newsletter.
- Some files currently contain fallback Supabase values in code. Before production, all credentials and project URLs should be sourced from environment variables only.

## Project Structure

```text
src/
  app/
    api/
      categories/
      contact/
      faqs/
      newsletter/
      products/
    about/
    architect/
    cart/
    category/[slug]/
    checkout/
    contact/
    faq/
    guides/
    privacy/
    product/[slug]/
    shipping/
    showroom/
    terms/
    wishlist/
    globals.css
    layout.tsx
    page.tsx
  components/
    AgeGate.tsx
    ContactForm.tsx
    Footer.tsx
    Header.tsx
    HomePage.tsx
    LanguageSwitcher.tsx
    ProductCard.tsx
  lib/
    cart-context.tsx
    data.ts
    font.ts
    supabase.ts
    i18n/
      dictionaries.ts
      language-provider.tsx
public/
supabase-schema.sql
supabase-seed.mjs
```

## Current Application Architecture

### 1. Storefront

The storefront is already structured like a commerce site:

- Homepage with brand storytelling and featured collections
- Showroom listing page with category and price filters
- Category landing pages
- Product detail pages
- Guides / SEO content pages
- Legal and trust pages
- Contact flow for high-intent buyers

Core entry points:

- `src/app/page.tsx`
- `src/components/HomePage.tsx`
- `src/app/showroom/page.tsx`
- `src/app/product/[slug]/page.tsx`
- `src/app/category/[slug]/page.tsx`

### 2. Client Commerce State

Cart and wishlist are managed client-side with React context and persisted in `localStorage`.

- `src/lib/cart-context.tsx`

This is suitable for an MVP storefront, but not sufficient for:

- cross-device carts
- authenticated customer accounts
- persistent checkout recovery
- true order management

### 3. Data Layer

The project is in a transitional state between static seed data and live backend data.

Current pattern:

- `src/lib/data.ts` contains static catalog and content
- Supabase is used for product/category/FAQ APIs
- homepage and product detail pages attempt live data first and fall back to static data
- showroom and some category flows still rely on static data

This is intentional for now, but the long-term target should be:

- Supabase or a dedicated commerce backend as the single source of truth
- static data removed once real product data is available

### 4. API Layer

Current route handlers:

- `GET /api/products`
- `GET /api/categories`
- `GET /api/faqs`
- `POST /api/contact`
- `POST /api/newsletter`

These already provide a useful content/data bridge, but they are not yet a full commerce backend.

### 5. Internationalization

The site already supports multilingual UI through a lightweight in-app dictionary system:

- `src/lib/i18n/dictionaries.ts`
- `src/lib/i18n/language-provider.tsx`

Locales currently include:

- English
- Chinese
- Japanese

## Database Direction

The repository includes:

- `supabase-schema.sql`
- `supabase-seed.mjs`

That suggests Supabase is currently intended to store at least:

- products
- categories
- FAQs
- contact submissions
- newsletter subscribers
- product specs
- price tiers
- galleries

For a true e-commerce rollout, the data model will likely need to expand to include:

- inventory / stock by SKU
- variants and option combinations
- orders
- order line items
- customer accounts
- shipping methods
- discount codes
- payment status and fulfillment status

## What Already Works

- branded luxury storefront presentation
- dynamic product API for catalog reads
- product detail fallback logic
- multilingual UI
- cart and wishlist interactions
- contact lead capture
- newsletter signup
- legal/support content pages
- SEO-oriented metadata, robots, sitemap, structured data

## What Is Still Mocked or Incomplete

- checkout does not create a real order
- no payment gateway integration yet
- no persistent order storage yet
- no customer login/account area
- no live inventory management
- no admin/back-office workflow
- product listing pages are not fully unified on Supabase yet
- static catalog data still exists as fallback seed content

## Recommended Near-Term Priorities

### Priority 1: Unify the Catalog Source

Move showroom, category pages, and any remaining catalog UI to the same live product source used by the API-backed flows. Keep static data only as a temporary migration fallback.

### Priority 2: Define the Commerce Backbone

Decide the production order path:

- Supabase-first custom commerce stack
- or external payment/order provider plus Supabase for content

This decision affects schema, checkout, webhook handling, and admin tooling.

### Priority 3: Replace Mock Checkout

The current checkout flow is UI-only. It should be replaced with:

- order creation
- payment intent/session creation
- customer confirmation
- order persistence
- fulfillment status tracking

### Priority 4: Remove Sensitive Defaults From Code

Supabase connection details should come from environment configuration only before production launch.

### Priority 5: Add Operational Documentation

Next docs to add after this README:

- deployment and environment setup
- Supabase migration/seeding instructions
- catalog content workflow
- order and payment architecture

## Practical Working Assumptions

- Static data in `src/lib/data.ts` is temporary.
- Supabase is the current backend bridge, not yet the finished commerce system.
- The product should be treated as a real e-commerce project, not a brochure site.
- UX polish is already strong enough that backend and operations are now the main leverage points.

## Immediate Suggested Next Tasks

If continuing implementation, the most valuable next steps are:

1. Move showroom and category pages to live Supabase data.
2. Normalize product types, specs, galleries, and pricing into one typed data model.
3. Design the real order + payment flow.
4. Add admin-safe content and catalog management workflow.
5. Remove remaining hardcoded/fallback production-sensitive config.
# real-doll
