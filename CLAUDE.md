# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

DexRank is an SEO-optimized comparison site for decentralized exchanges (DEXs) built with Next.js 16, React 19, TypeScript, and Tailwind CSS 4. It generates static pages at build time with no backend database—all data lives in `src/lib/data.ts`.

## Commands

```bash
npm run dev      # Development server on localhost:3000
npm run build    # Production build
npm start        # Start production server
npm run lint     # Run ESLint
```

No test framework is currently configured.

## Architecture

### Data Layer (`src/lib/data.ts`)
Central data source containing:
- `dexData` array: 65 DEXs with volume, fees, ratings, affiliate links, descriptions
- `chainData` array: 7 blockchains (Ethereum, Solana, Base, Arbitrum, BNB Chain, Polygon, Avalanche)
- Helper functions: `getDexBySlug()`, `getChainBySlug()`, `getDexesByChain()`, `getTopDexes()`

To add a new DEX or chain, edit the corresponding array in this file.

### Routing (App Router)
- `/` - Homepage with top DEXs table and chain grid
- `/best-dex` - Pillar page with complete DEX guide
- `/best-dex/perpetuals`, `/best-dex/memecoins` - Category pages
- `/reviews` - Reviews listing
- `/reviews/[slug]` - Dynamic DEX review pages (65 static pages via `generateStaticParams`)
- `/chains` - Chain selection
- `/chains/[slug]` - Chain-specific DEX listings (7 static pages via `generateStaticParams`)
- `/guides/*` - Educational content

### Components (`src/components/`)
- `Header.tsx` - Sticky nav with mobile menu, search trigger (Cmd/Ctrl+K)
- `DexTable.tsx` - DEX comparison table with rankings, ratings, affiliate links
- `DexTableWithLoadMore.tsx` - Paginated variant
- `ChainGrid.tsx` - Blockchain selection cards
- `FAQ.tsx` - Accordion with FAQPage schema markup
- `SearchModal.tsx` - Full-screen search overlay
- `ThemeToggle.tsx` - Dark/light theme switcher

### SEO Implementation
- `generateMetadata()` for dynamic page titles/descriptions
- JSON-LD schema markup (FAQPage, Review, WebSite) injected via `<script type="application/ld+json">`
- Auto-generated sitemap at `src/app/sitemap.ts`
- Robots configuration at `src/app/robots.ts`

## Conventions

### Client vs Server Components
- Default to Server Components (RSC)
- Add `"use client"` only for interactive components using hooks or event handlers

### Path Alias
`@/*` maps to `./src/*` (configured in tsconfig.json)

### Theming
CSS variables defined in `src/app/globals.css`:
- `--background`, `--foreground`, `--accent-primary`, `--border`, etc.
- Theme toggled via `data-theme` attribute on HTML root

### Affiliate Links
Each DEX has an `affiliateLink` field with referral codes. Revenue model relies on commission from DEX referral programs.
