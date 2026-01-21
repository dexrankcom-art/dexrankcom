# Architecture

**Analysis Date:** 2025-01-21

## Pattern Overview

**Overall:** Static Site Generation with Incremental Static Regeneration (ISR)

**Key Characteristics:**
- Next.js 16 App Router with Server Components by default
- Static page generation at build time via `generateStaticParams()`
- ISR for data freshness with 1-hour revalidation (`export const revalidate = 3600`)
- No backend database - all data in TypeScript files or fetched from external APIs
- SEO-first architecture with JSON-LD schema markup throughout

## Layers

**Data Layer:**
- Purpose: Central data source and external API integration
- Location: `src/lib/`
- Contains: DEX/Chain data definitions, DefiLlama API client, data enhancement logic
- Depends on: External DefiLlama API
- Used by: All page components

**Presentation Layer:**
- Purpose: React UI components
- Location: `src/components/`
- Contains: Reusable UI components (tables, modals, navigation)
- Depends on: Data layer types (`DEX`, `Chain`)
- Used by: Page components

**Page Layer:**
- Purpose: Route handlers and page rendering
- Location: `src/app/`
- Contains: Page components, metadata generation, static params
- Depends on: Data layer, Presentation layer
- Used by: Next.js router

**SEO Layer:**
- Purpose: Search engine optimization artifacts
- Location: `src/app/sitemap.ts`, `src/app/robots.ts`
- Contains: Dynamic sitemap generation, robots configuration
- Depends on: Data layer (dexData, chainData)
- Used by: Search engines

## Data Flow

**Page Request Flow:**

1. User requests `/reviews/uniswap`
2. Next.js serves pre-rendered static page (ISR)
3. If stale (>1 hour), regenerates in background
4. `getEnhancedDexBySlug()` fetches live data from DefiLlama
5. Merges live volume/TVL with static DEX metadata
6. Returns enhanced DEX object with formatted values

**Data Enhancement Flow:**

1. `getEnhancedDexData()` called by page component
2. Parallel fetch: spot volumes, derivatives volumes, TVL from DefiLlama
3. Match DefiLlama protocols to local DEX data via mapping files
4. Merge live values with static fallbacks
5. Format numbers for display (`formatVolume()`)
6. Return `EnhancedDEX[]` array

**State Management:**
- No client-side state management library
- Server-side data fetching with ISR caching
- Client components use local React state only (`useState`)
- Theme preference stored in `localStorage`

## Key Abstractions

**DEX Interface:**
- Purpose: Represents a decentralized exchange
- Examples: `src/lib/data.ts` (interface definition), all review pages
- Pattern: TypeScript interface with comprehensive properties

```typescript
interface DEX {
  id: string;
  name: string;
  slug: string;
  logo: string;
  chains: string[];
  volume24h: number;
  volumeFormatted: string;
  fees: string;
  feePercentage: number;
  rating: number;
  // ... plus affiliateLink, features, pros, cons, etc.
}
```

**EnhancedDEX Interface:**
- Purpose: DEX with optional live data from DefiLlama
- Examples: `src/lib/volume-service.ts`
- Pattern: Extends DEX with `liveData` property

**Chain Interface:**
- Purpose: Represents a blockchain network
- Examples: `src/lib/data.ts`
- Pattern: Simple TypeScript interface

## Entry Points

**Root Layout:**
- Location: `src/app/layout.tsx`
- Triggers: Every page request
- Responsibilities: HTML structure, fonts, Header/Footer, theme initialization

**Homepage:**
- Location: `src/app/page.tsx`
- Triggers: `/` route
- Responsibilities: Hero, top DEX table, chain grid, FAQ with schema

**Dynamic Review Pages:**
- Location: `src/app/reviews/[slug]/page.tsx`
- Triggers: `/reviews/{dex-slug}` routes (65 pages)
- Responsibilities: DEX review with metadata, schema markup, related DEXs

**Dynamic Chain Pages:**
- Location: `src/app/chains/[slug]/page.tsx`
- Triggers: `/chains/{chain-slug}` routes (7 pages)
- Responsibilities: Chain-filtered DEX listings

## Error Handling

**Strategy:** Graceful degradation with fallback data

**Patterns:**
- External API failures return `null`, triggering fallback to static data
- Missing DEX/Chain slugs trigger `notFound()` (404 page)
- Try-catch wraps all DefiLlama API calls with console logging

```typescript
// Example from src/lib/defillama.ts
try {
  const res = await fetch(url, { next: { revalidate: 3600 } });
  if (!res.ok) {
    console.error(`DefiLlama API error: ${res.status}`);
    return null;
  }
  return res.json();
} catch (error) {
  console.error('Failed to fetch:', error);
  return null;
}
```

## Cross-Cutting Concerns

**Logging:** Console-based error logging only (`console.error` for API failures)

**Validation:** TypeScript type checking at build time; runtime validation limited

**Authentication:** None - public site with no user accounts

**Theming:**
- CSS custom properties in `src/app/globals.css`
- Dark/light mode via `data-theme` attribute on `<html>`
- Theme preference persisted in `localStorage`

**SEO:**
- `generateMetadata()` on all pages for dynamic titles/descriptions
- JSON-LD schema markup (FAQPage, Review, Product, WebSite, Table)
- Dynamic sitemap generation from data arrays
- Structured breadcrumb navigation

**Affiliate Links:**
- Each DEX has `affiliateLink` field with referral codes
- "Trade Now" buttons link to affiliate URLs
- Disclosure in Footer component

---

*Architecture analysis: 2025-01-21*
