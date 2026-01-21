# Technology Stack

**Analysis Date:** 2025-01-21

## Languages

**Primary:**
- TypeScript 5.x - All application code (`src/**/*.ts`, `src/**/*.tsx`)
- CSS - Styling via Tailwind CSS 4 (`src/app/globals.css`)

**Secondary:**
- JSON - Data files (`derivs.json`, `dexs.json`), configuration

## Runtime

**Environment:**
- Node.js (version not pinned, no `.nvmrc` present)
- Browser (client-side React components)

**Package Manager:**
- npm
- Lockfile: `package-lock.json` present

## Frameworks

**Core:**
- Next.js 16.1.1 - Full-stack React framework with App Router
- React 19.2.3 - UI library
- React DOM 19.2.3 - DOM rendering

**Styling:**
- Tailwind CSS 4.x - Utility-first CSS framework
- `@tailwindcss/postcss` 4.x - PostCSS integration for Tailwind

**Build/Dev:**
- TypeScript 5.x - Type checking and compilation
- ESLint 9.x - Linting
- `eslint-config-next` 16.1.1 - Next.js ESLint rules
- PostCSS - CSS processing via `postcss.config.mjs`

## Key Dependencies

**Critical (Production):**
- `next` 16.1.1 - Application framework
- `react` 19.2.3 - UI rendering
- `react-dom` 19.2.3 - DOM binding

**Dev Dependencies:**
- `@tailwindcss/postcss` ^4 - Tailwind build integration
- `@types/node` ^20 - Node.js type definitions
- `@types/react` ^19 - React type definitions
- `@types/react-dom` ^19 - React DOM type definitions
- `eslint` ^9 - Code linting
- `eslint-config-next` 16.1.1 - Next.js lint rules
- `tailwindcss` ^4 - CSS framework
- `typescript` ^5 - TypeScript compiler

## Configuration

**TypeScript (`tsconfig.json`):**
- Target: ES2017
- Module: ESNext with bundler resolution
- Strict mode enabled
- Path alias: `@/*` maps to `./src/*`
- JSX: react-jsx

**ESLint (`eslint.config.mjs`):**
- Uses flat config format (ESLint 9+)
- Extends `eslint-config-next/core-web-vitals` and `eslint-config-next/typescript`
- Ignores: `.next/**`, `out/**`, `build/**`, `next-env.d.ts`

**PostCSS (`postcss.config.mjs`):**
- Single plugin: `@tailwindcss/postcss`

**Next.js (`next.config.ts`):**
- Empty configuration (defaults only)

**Environment Variables:**
- `.env*` files gitignored
- No environment variables currently required for basic operation
- Domain configured as `https://dexrank.com` in metadata

## Build Commands

```bash
npm run dev      # Start development server (next dev)
npm run build    # Production build (next build)
npm start        # Start production server (next start)
npm run lint     # Run ESLint
```

## Fonts

**Google Fonts (via `next/font/google`):**
- Outfit - Primary sans-serif font (`--font-outfit`)
- JetBrains Mono - Monospace font for numbers/code (`--font-jetbrains`)

## Theming

**CSS Variables (defined in `src/app/globals.css`):**
- Dark theme (default): `[data-theme="dark"]`
- Light theme: `[data-theme="light"]`
- Theme persisted via localStorage, toggled via `data-theme` attribute on `<html>`

**Key Variables:**
- `--background`, `--background-secondary`, `--background-tertiary`
- `--foreground`, `--foreground-muted`
- `--accent-primary` (teal: #00d4aa dark, #059669 light)
- `--accent-secondary` (indigo)
- `--accent-tertiary` (amber)
- `--border`, `--border-glow`

## Platform Requirements

**Development:**
- Node.js (recommended 18.x or 20.x based on Next.js 16 requirements)
- npm 7+ (for package-lock v3)

**Production:**
- Deployed on Vercel (`.vercel/project.json` present)
- Project ID: `prj_OsPYBJAWtJRrQJmarT2hVD9J5pqf`
- Static Site Generation (SSG) with `generateStaticParams()`

## PWA Support

**Web App Manifest (`public/manifest.json`):**
- App name: "DexRank - Best DEX Rankings"
- Display: standalone
- Theme color: #00d4aa
- Icons: 192x192 and 512x512 PNG (referenced but may not exist)

---

*Stack analysis: 2025-01-21*
