# Codebase Structure

**Analysis Date:** 2025-01-21

## Directory Layout

```
dexrank/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── layout.tsx          # Root layout (Header, Footer, fonts)
│   │   ├── page.tsx            # Homepage
│   │   ├── globals.css         # Global styles and CSS variables
│   │   ├── sitemap.ts          # Dynamic sitemap generation
│   │   ├── robots.ts           # Robots.txt configuration
│   │   ├── best-dex/           # Pillar page and category pages
│   │   │   ├── page.tsx        # /best-dex pillar
│   │   │   ├── perpetuals/     # /best-dex/perpetuals
│   │   │   └── memecoins/      # /best-dex/memecoins
│   │   ├── reviews/            # DEX review pages
│   │   │   ├── page.tsx        # /reviews listing
│   │   │   └── [slug]/         # Dynamic review pages
│   │   ├── chains/             # Chain-filtered pages
│   │   │   ├── page.tsx        # /chains listing
│   │   │   └── [slug]/         # Dynamic chain pages
│   │   ├── guides/             # Educational content
│   │   │   ├── page.tsx        # /guides listing
│   │   │   ├── how-to-use-dex/
│   │   │   ├── dex-vs-cex/
│   │   │   └── dex-fees-explained/
│   │   ├── about/              # About page
│   │   ├── contact/            # Contact page with nested layout
│   │   ├── privacy/            # Privacy policy
│   │   ├── terms/              # Terms of service
│   │   └── disclaimer/         # Disclaimer page
│   ├── components/             # Reusable React components
│   │   ├── Header.tsx          # Sticky nav with mobile menu
│   │   ├── Footer.tsx          # Site footer with links
│   │   ├── DexTable.tsx        # DEX comparison table
│   │   ├── DexTableWithLoadMore.tsx  # Paginated table variant
│   │   ├── ChainGrid.tsx       # Blockchain selection cards
│   │   ├── FAQ.tsx             # Accordion with FAQPage schema
│   │   ├── SearchModal.tsx     # Full-screen search overlay
│   │   └── ThemeToggle.tsx     # Dark/light mode toggle
│   ├── lib/                    # Data and utilities
│   │   ├── data.ts             # DEX and Chain data arrays
│   │   ├── defillama.ts        # DefiLlama API client
│   │   ├── volume-service.ts   # Data enhancement logic
│   │   └── dex-mapping.ts      # DefiLlama name mappings
│   └── context/                # React context (currently empty)
├── public/                     # Static assets
│   ├── logo.png
│   ├── manifest.json
│   └── *.svg                   # Icon files
├── .planning/                  # GSD planning documents
│   └── codebase/               # Architecture documentation
├── package.json                # Dependencies and scripts
├── tsconfig.json               # TypeScript configuration
├── next.config.ts              # Next.js configuration
├── postcss.config.mjs          # PostCSS (Tailwind) config
├── eslint.config.mjs           # ESLint configuration
└── CLAUDE.md                   # Claude Code instructions
```

## Directory Purposes

**`src/app/`:**
- Purpose: Next.js App Router pages and routes
- Contains: `page.tsx` files, `layout.tsx` files, SEO files
- Key files: `layout.tsx` (root), `page.tsx` (homepage), `sitemap.ts`, `robots.ts`

**`src/app/reviews/[slug]/`:**
- Purpose: Dynamic DEX review pages
- Contains: Single `page.tsx` with `generateStaticParams()` and `generateMetadata()`
- Key files: `page.tsx` generates 65 static pages at build time

**`src/app/chains/[slug]/`:**
- Purpose: Chain-specific DEX listings
- Contains: Single `page.tsx` with dynamic routing
- Key files: `page.tsx` generates 7 static pages at build time

**`src/components/`:**
- Purpose: Reusable UI components
- Contains: Client and Server Components
- Key files: `DexTable.tsx`, `Header.tsx`, `SearchModal.tsx`

**`src/lib/`:**
- Purpose: Data layer and utilities
- Contains: Data definitions, API clients, helper functions
- Key files: `data.ts` (primary data), `volume-service.ts` (data enhancement)

**`public/`:**
- Purpose: Static assets served at root
- Contains: Images, manifest, icons
- Generated: No
- Committed: Yes

## Key File Locations

**Entry Points:**
- `src/app/layout.tsx`: Root layout wrapping all pages
- `src/app/page.tsx`: Homepage component

**Configuration:**
- `tsconfig.json`: TypeScript config with `@/*` path alias
- `next.config.ts`: Next.js configuration
- `postcss.config.mjs`: Tailwind CSS 4 setup
- `eslint.config.mjs`: ESLint rules

**Core Logic:**
- `src/lib/data.ts`: All DEX and Chain data (65 DEXs, 7 chains)
- `src/lib/volume-service.ts`: DefiLlama integration and data merging
- `src/lib/defillama.ts`: API client for live data

**Testing:**
- No test files exist; no test framework configured

## Naming Conventions

**Files:**
- Page components: `page.tsx` (Next.js convention)
- Layout files: `layout.tsx` (Next.js convention)
- Components: `PascalCase.tsx` (e.g., `DexTable.tsx`, `SearchModal.tsx`)
- Utilities/data: `kebab-case.ts` (e.g., `volume-service.ts`, `dex-mapping.ts`)
- CSS: `globals.css` in app directory

**Directories:**
- Routes: `kebab-case` (e.g., `best-dex`, `how-to-use-dex`)
- Dynamic routes: `[param]` (e.g., `[slug]`)
- Feature groups: `kebab-case` (e.g., `guides`, `reviews`, `chains`)

**Variables/Functions:**
- Functions: `camelCase` (e.g., `getDexBySlug`, `formatVolume`)
- Interfaces/Types: `PascalCase` (e.g., `DEX`, `Chain`, `EnhancedDEX`)
- Constants: `camelCase` for arrays (e.g., `dexData`, `chainData`)

## Where to Add New Code

**New DEX or Chain:**
- Primary code: `src/lib/data.ts` - add to `dexData` or `chainData` array
- Mapping: `src/lib/dex-mapping.ts` - add DefiLlama name mapping
- Tests: None required (no test framework)

**New Page:**
- Static page: Create `src/app/[route-name]/page.tsx`
- Dynamic page: Create `src/app/[route-name]/[slug]/page.tsx` with `generateStaticParams()`
- Add to sitemap: Update `src/app/sitemap.ts`

**New Component:**
- Implementation: `src/components/ComponentName.tsx`
- Use `"use client"` directive only if component needs hooks or event handlers

**New API Integration:**
- Client: `src/lib/api-name.ts` (follow `defillama.ts` pattern)
- Service: `src/lib/feature-service.ts` (follow `volume-service.ts` pattern)

**New Guide/Content Page:**
- Create directory: `src/app/guides/[guide-slug]/`
- Add `page.tsx` with metadata
- Update sitemap in `src/app/sitemap.ts`

**Utilities:**
- Shared helpers: `src/lib/utils.ts` (create if needed)
- Data transformations: `src/lib/data.ts` (alongside data)

## Special Directories

**`.next/`:**
- Purpose: Next.js build output and cache
- Generated: Yes (at build time)
- Committed: No (in .gitignore)

**`node_modules/`:**
- Purpose: npm dependencies
- Generated: Yes (npm install)
- Committed: No (in .gitignore)

**`.vercel/`:**
- Purpose: Vercel deployment configuration
- Generated: Yes (by Vercel CLI)
- Committed: No

**`.planning/`:**
- Purpose: GSD planning and architecture documents
- Generated: By GSD commands
- Committed: Yes (documentation)

---

*Structure analysis: 2025-01-21*
