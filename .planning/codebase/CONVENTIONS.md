# Coding Conventions

**Analysis Date:** 2026-01-21

## Naming Patterns

**Files:**
- Components: PascalCase with `.tsx` extension (e.g., `DexTable.tsx`, `ChainGrid.tsx`, `SearchModal.tsx`)
- Pages: `page.tsx` inside route directories (Next.js App Router convention)
- Library/utilities: camelCase with `.ts` extension (e.g., `data.ts`, `defillama.ts`, `volume-service.ts`)
- Config files: lowercase with dot separators (e.g., `next.config.ts`, `eslint.config.mjs`)

**Functions:**
- Components: PascalCase, named default exports (e.g., `export default function DexTable()`)
- Helper functions: camelCase (e.g., `getDexBySlug()`, `formatVolume()`, `getEnhancedDexData()`)
- Event handlers: `handle` prefix with camelCase (e.g., `handleLoadMore`, `handleKeyDown`)

**Variables:**
- State variables: camelCase (e.g., `mobileMenuOpen`, `searchOpen`, `visibleCount`)
- Constants: camelCase for objects/arrays (e.g., `dexData`, `chainData`, `homepageFAQs`)
- Mapping objects: camelCase (e.g., `volumeMapping`, `derivativesMapping`, `tvlMapping`)

**Types/Interfaces:**
- PascalCase (e.g., `DEX`, `Chain`, `FAQItem`, `EnhancedDEX`)
- Props interfaces: ComponentNameProps pattern (e.g., `DexTableProps`, `FAQProps`, `SearchModalProps`)

## Code Style

**Formatting:**
- Prettier via ESLint (no separate `.prettierrc` detected)
- Double quotes for strings in JSX attributes
- 2-space indentation (default)
- Trailing commas in multi-line arrays/objects

**Linting:**
- ESLint 9 with flat config format (`eslint.config.mjs`)
- Uses `eslint-config-next/core-web-vitals` and `eslint-config-next/typescript`
- Strict TypeScript enabled in `tsconfig.json`

## Import Organization

**Order:**
1. React/Next.js imports (`import { Metadata } from "next"`, `import Link from "next/link"`)
2. Third-party libraries (none currently used beyond Next.js)
3. Internal absolute imports using `@/` alias (`import { dexData } from "@/lib/data"`)
4. Relative imports for same-directory files (`import ThemeToggle from "./ThemeToggle"`)

**Path Aliases:**
- `@/*` maps to `./src/*` (configured in `tsconfig.json`)
- Use `@/lib/` for utilities and data
- Use `@/components/` for UI components

**Example:**
```typescript
import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { dexData, getDexBySlug } from "@/lib/data";
import { getEnhancedDexBySlug } from "@/lib/volume-service";
```

## Component Patterns

**Server vs Client Components:**
- Default to Server Components (React Server Components)
- Add `"use client"` directive only when needed for:
  - `useState`, `useEffect`, or other React hooks
  - Event handlers (`onClick`, `onChange`)
  - Browser APIs (`localStorage`, `document`)
- Client components: `Header.tsx`, `DexTable.tsx`, `FAQ.tsx`, `ThemeToggle.tsx`, `SearchModal.tsx`
- Server components: All page components (`page.tsx`), `Footer.tsx`, `ChainGrid.tsx`

**Component Structure:**
```typescript
"use client"; // Only if needed

import { useState, useEffect } from "react";
// ... other imports

interface ComponentProps {
  // Props interface
}

// Helper components defined before main component
function HelperComponent({ prop }: { prop: Type }) {
  // ...
}

export default function MainComponent({ props }: ComponentProps) {
  // Hooks first
  const [state, setState] = useState<Type>(initial);

  // Effects
  useEffect(() => {
    // ...
  }, [dependencies]);

  // Event handlers
  const handleEvent = () => {
    // ...
  };

  // Render
  return (
    // JSX
  );
}
```

## Props Patterns

**Interface Definition:**
```typescript
interface DexTableProps {
  dexes: DEX[];
  showRank?: boolean;  // Optional props with ?
}
```

**Default Props:**
```typescript
export default function DexTable({ dexes, showRank = true }: DexTableProps) {
```

**Destructuring in Parameters:**
- Always destructure props in function signature
- Use default values for optional props inline

## Error Handling

**Patterns:**
- Use `notFound()` from `next/navigation` for missing resources
- API calls wrapped in try/catch with `console.error` logging
- Fallback to static data when API calls fail (graceful degradation)

**Example from `src/lib/defillama.ts`:**
```typescript
export async function getAllDexVolumes(): Promise<DefiLlamaDexResponse | null> {
  try {
    const res = await fetch(DEFILLAMA_DEX_URL, {
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      console.error(`DefiLlama DEX API error: ${res.status}`);
      return null;
    }

    return res.json();
  } catch (error) {
    console.error('Failed to fetch DEX volumes from DefiLlama:', error);
    return null;
  }
}
```

**Page-level Error Handling:**
```typescript
const dex = await getEnhancedDexBySlug(slug);
if (!dex) {
  notFound();
}
```

## Logging

**Framework:** Console (no dedicated logging library)

**Patterns:**
- `console.error()` for API failures and unexpected errors
- No debug/info logging in production code
- Error messages include context: `console.error(\`DefiLlama DEX API error: ${res.status}\`)`

## Async/Data Fetching

**Server Components:**
- Use `async function` for page components that fetch data
- Fetch data at the top of the function before rendering

**ISR (Incremental Static Regeneration):**
```typescript
// Revalidate every hour
export const revalidate = 3600;
```

**Parallel Fetching:**
```typescript
const [allDexes, topDexes] = await Promise.all([
  getEnhancedDexData(),
  getTopEnhancedDexes(5),
]);
```

## Styling Conventions

**CSS Variables:**
- Use CSS custom properties for theming: `var(--background)`, `var(--foreground)`, `var(--accent-primary)`
- Defined in `src/app/globals.css`
- Accessed via bracket syntax in className: `bg-[var(--background-secondary)]`

**Tailwind Classes:**
- Prefer utility classes over custom CSS
- Use Tailwind's responsive prefixes: `md:grid-cols-2`, `lg:px-8`
- Custom CSS classes in globals.css: `.card-glow`, `.btn-primary`, `.dex-table`, `.badge`

**Component Styling Pattern:**
```tsx
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
  <div className="card-glow p-6 md:p-8">
    <h2 className="text-2xl font-bold text-[var(--foreground)]">
```

## SEO Patterns

**Metadata:**
- Use `generateMetadata()` for dynamic pages
- Export `metadata` object for static pages
- Always include `title`, `description`, `openGraph`

**Schema Markup:**
- JSON-LD injected via `dangerouslySetInnerHTML`
- Types used: `FAQPage`, `Review`, `Product`, `WebSite`, `Table`

**Example:**
```typescript
const reviewSchema = {
  "@context": "https://schema.org",
  "@type": "Review",
  // ...
};

<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewSchema) }}
/>
```

## Static Generation

**generateStaticParams:**
- Used for dynamic routes to pre-generate pages at build time
- Returns array of param objects

```typescript
export async function generateStaticParams() {
  return dexData.map((dex) => ({
    slug: dex.slug,
  }));
}
```

## Comments

**When to Comment:**
- JSDoc-style comments for exported functions in library files
- Brief inline comments for non-obvious logic
- No comments for self-explanatory code

**JSDoc Example from `src/lib/dex-mapping.ts`:**
```typescript
/**
 * Maps DexRank slugs to DefiLlama protocol names
 * DefiLlama uses lowercase slugs, sometimes with different naming conventions
 */

/**
 * Check if a DEX is a perpetual/derivatives DEX
 */
export function isDerivativesDex(dexSlug: string): boolean {
  return dexSlug in derivativesMapping;
}
```

## TypeScript Patterns

**Type Exports:**
- Export interfaces from source file where defined
- Import types where needed

**Type Assertions:**
- Use `as` for type casting when necessary
- Prefer type guards over assertions where possible

**Nullish Values:**
- Use optional chaining: `volumeData?.total24h`
- Nullish coalescing: `liveVolume24h ?? dex.volume24h`
- Check for null/undefined before using

**Promise Types:**
```typescript
export async function getEnhancedDexData(): Promise<EnhancedDEX[]> {
```

## Module Design

**Exports:**
- Single default export for components
- Named exports for data, types, and utility functions
- Re-export from index files not used (direct imports preferred)

**Data Layer Pattern (`src/lib/data.ts`):**
```typescript
// Type definitions
export interface DEX { ... }
export interface Chain { ... }

// Data arrays
export const dexData: DEX[] = [ ... ];
export const chainData: Chain[] = [ ... ];

// Helper functions
export function getDexBySlug(slug: string): DEX | undefined { ... }
export function getTopDexes(limit: number = 5): DEX[] { ... }
```

**Service Pattern (`src/lib/volume-service.ts`):**
- Wraps external API calls
- Merges external data with static data
- Returns enhanced types

---

*Convention analysis: 2026-01-21*
