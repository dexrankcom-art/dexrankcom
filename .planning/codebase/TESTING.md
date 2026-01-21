# Testing Patterns

**Analysis Date:** 2026-01-21

## Test Framework

**Runner:**
- Not configured
- No test framework installed (no Jest, Vitest, or Playwright in dependencies)
- Config files: None detected

**Assertion Library:**
- Not configured

**Run Commands:**
```bash
# No test commands available
# package.json scripts:
# - dev, build, start, lint
```

## Test File Organization

**Location:**
- No test files exist in the codebase
- No `__tests__` directories
- No `*.test.ts`, `*.test.tsx`, `*.spec.ts` files in `src/`

**Naming:**
- Not established (recommend: `[component].test.tsx` or `[module].test.ts`)

**Recommended Structure:**
```
src/
├── components/
│   ├── DexTable.tsx
│   └── DexTable.test.tsx      # Co-located tests (recommended)
├── lib/
│   ├── data.ts
│   └── data.test.ts           # Unit tests for utilities
└── __tests__/                  # Integration/e2e tests (alternative)
```

## Test Structure

**Suite Organization:**
- Not established

**Recommended Pattern (using Vitest):**
```typescript
import { describe, it, expect, beforeEach } from 'vitest';
import { getDexBySlug, formatVolume, getTopDexes } from '@/lib/data';

describe('data utilities', () => {
  describe('getDexBySlug', () => {
    it('returns dex when slug exists', () => {
      const dex = getDexBySlug('uniswap');
      expect(dex).toBeDefined();
      expect(dex?.name).toBe('Uniswap');
    });

    it('returns undefined for unknown slug', () => {
      const dex = getDexBySlug('nonexistent');
      expect(dex).toBeUndefined();
    });
  });

  describe('formatVolume', () => {
    it('formats billions correctly', () => {
      expect(formatVolume(2100000000)).toBe('$2.1B');
    });

    it('formats millions correctly', () => {
      expect(formatVolume(890000000)).toBe('$890M');
    });
  });
});
```

## Mocking

**Framework:** Not configured

**Recommended Patterns (using Vitest):**
```typescript
import { vi, describe, it, expect, beforeEach } from 'vitest';

// Mock fetch for API tests
vi.mock('node-fetch', () => ({
  default: vi.fn(),
}));

// Mock Next.js navigation
vi.mock('next/navigation', () => ({
  notFound: vi.fn(),
  useRouter: vi.fn(() => ({
    push: vi.fn(),
  })),
}));

describe('DefiLlama API', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns null on API error', async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 500,
    });

    const result = await getAllDexVolumes();
    expect(result).toBeNull();
  });
});
```

**What to Mock:**
- External API calls (`fetch` to DefiLlama)
- `next/navigation` functions (`notFound`, `useRouter`)
- Browser APIs (`localStorage`, `document`)
- Date/time for consistent snapshots

**What NOT to Mock:**
- Static data from `src/lib/data.ts` (use real data for integration tests)
- Pure utility functions (test directly)
- CSS/styling (not testable behavior)

## Fixtures and Factories

**Test Data:**
- Static data already exists in `src/lib/data.ts`
- Can use subset for faster tests

**Recommended Fixture Pattern:**
```typescript
// src/__tests__/fixtures/dex.ts
import type { DEX } from '@/lib/data';

export const mockDex: DEX = {
  id: 'test-dex',
  name: 'Test DEX',
  slug: 'test-dex',
  logo: '🧪',
  chains: ['Ethereum'],
  volume24h: 1000000000,
  volumeFormatted: '$1B',
  fees: '0.3%',
  feePercentage: 0.3,
  rating: 4.5,
  ratingCount: 1000,
  description: 'Test description',
  shortDescription: 'Test short description',
  website: 'https://test.com',
  affiliateLink: 'https://test.com',
  hasReferralProgram: false,
  features: ['Feature 1'],
  pros: ['Pro 1'],
  cons: ['Con 1'],
  founded: 2020,
};

export const mockDexes: DEX[] = [mockDex];
```

**Location:**
- Recommend: `src/__tests__/fixtures/` or co-located with tests

## Coverage

**Requirements:** Not enforced (no coverage configuration)

**Recommended Configuration (Vitest):**
```typescript
// vitest.config.ts
export default defineConfig({
  test: {
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html'],
      exclude: ['node_modules/', '.next/'],
      thresholds: {
        statements: 70,
        branches: 70,
        functions: 70,
        lines: 70,
      },
    },
  },
});
```

**View Coverage:**
```bash
# After configuring Vitest:
npm test -- --coverage
```

## Test Types

**Unit Tests:**
- Scope: Individual functions in `src/lib/`
- Priority targets:
  - `src/lib/data.ts`: `getDexBySlug()`, `formatVolume()`, `getTopDexes()`, `getDexesByChain()`
  - `src/lib/dex-mapping.ts`: `isDerivativesDex()`, mapping lookups
  - `src/lib/volume-service.ts`: Data merging logic

**Integration Tests:**
- Scope: API clients with mocked fetch
- Priority targets:
  - `src/lib/defillama.ts`: API response handling, error cases
  - `src/lib/volume-service.ts`: Enhanced data generation

**Component Tests:**
- Scope: React components with React Testing Library
- Priority targets:
  - `DexTable.tsx`: Rendering with various data states
  - `SearchModal.tsx`: Search filtering, keyboard navigation
  - `ThemeToggle.tsx`: Theme switching behavior
  - `FAQ.tsx`: Accordion expand/collapse

**E2E Tests:**
- Framework: Not configured (recommend Playwright)
- Scope: Full user flows
- Priority flows:
  - Homepage load and DEX table display
  - Search functionality
  - Navigation to DEX review pages
  - Theme switching persistence

## Recommended Test Setup

**Install Vitest (recommended for Next.js):**
```bash
npm install -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/jest-dom
```

**Configuration (`vitest.config.ts`):**
```typescript
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/__tests__/setup.ts'],
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
});
```

**Setup File (`src/__tests__/setup.ts`):**
```typescript
import '@testing-library/jest-dom';
import { vi } from 'vitest';

// Mock Next.js Image component
vi.mock('next/image', () => ({
  default: (props: any) => <img {...props} />,
}));

// Mock Next.js Link component
vi.mock('next/link', () => ({
  default: ({ children, href }: any) => <a href={href}>{children}</a>,
}));
```

**Add to package.json:**
```json
{
  "scripts": {
    "test": "vitest",
    "test:ui": "vitest --ui",
    "test:coverage": "vitest --coverage"
  }
}
```

## Common Patterns

**Async Testing:**
```typescript
import { describe, it, expect } from 'vitest';
import { getEnhancedDexData } from '@/lib/volume-service';

describe('volume-service', () => {
  it('returns enhanced DEX data', async () => {
    const dexes = await getEnhancedDexData();
    expect(dexes).toBeInstanceOf(Array);
    expect(dexes.length).toBeGreaterThan(0);
    expect(dexes[0]).toHaveProperty('volume24h');
  });
});
```

**Error Testing:**
```typescript
import { describe, it, expect, vi } from 'vitest';

describe('API error handling', () => {
  it('returns null when fetch fails', async () => {
    vi.spyOn(global, 'fetch').mockRejectedValueOnce(new Error('Network error'));

    const result = await getAllDexVolumes();
    expect(result).toBeNull();
  });
});
```

**Component Testing:**
```typescript
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import DexTable from '@/components/DexTable';
import { mockDexes } from './__fixtures__/dex';

describe('DexTable', () => {
  it('renders DEX names', () => {
    render(<DexTable dexes={mockDexes} />);
    expect(screen.getByText('Test DEX')).toBeInTheDocument();
  });

  it('shows ranking when showRank is true', () => {
    render(<DexTable dexes={mockDexes} showRank={true} />);
    expect(screen.getByText('1')).toBeInTheDocument();
  });
});
```

## Critical Test Gaps

**High Priority (no tests exist):**
1. `src/lib/data.ts` - Core data functions used everywhere
2. `src/lib/volume-service.ts` - Data merging and API integration
3. `src/lib/defillama.ts` - External API reliability

**Medium Priority:**
1. Client components with state (`SearchModal.tsx`, `FAQ.tsx`)
2. Dynamic route page generation (`generateStaticParams`)

**Low Priority:**
1. Static pages (mostly content)
2. Server components (minimal logic)

---

*Testing analysis: 2026-01-21*
