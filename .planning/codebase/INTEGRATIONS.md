# External Integrations

**Analysis Date:** 2025-01-21

## APIs & External Services

**DefiLlama API:**
- Purpose: Fetch live DEX volume and TVL data
- Client: Native `fetch()` with Next.js caching
- Base URL: `https://api.llama.fi`
- Auth: None (public API)
- Implementation: `src/lib/defillama.ts`

**Endpoints Used:**
| Endpoint | Purpose | Cache |
|----------|---------|-------|
| `/overview/dexs` | Spot DEX 24h/7d/30d volumes | 1 hour |
| `/overview/derivatives` | Perpetual DEX volumes | 1 hour |
| `/protocols` | All protocol TVL data | 1 hour |
| `/tvl/{slug}` | Single protocol TVL | 1 hour |

**Data Flow:**
1. `src/lib/defillama.ts` - Raw API calls with caching
2. `src/lib/dex-mapping.ts` - Maps DexRank slugs to DefiLlama protocol names
3. `src/lib/volume-service.ts` - Merges live API data with static data from `src/lib/data.ts`

**Mapping Files:**
- `volumeMapping` - DexRank slug to DefiLlama spot volume name
- `derivativesMapping` - DexRank slug to DefiLlama derivatives name
- `tvlMapping` - DexRank slug to DefiLlama TVL slug

## Data Storage

**Databases:**
- None - No database integration

**Static Data:**
- `src/lib/data.ts` - 65 DEXs, 7 chains with hardcoded metrics
- `derivs.json` - Derivatives data (2.3MB, root directory)
- `dexs.json` - DEX data (14MB, root directory)

**File Storage:**
- Local filesystem only
- Static assets in `public/`

**Caching:**
- Next.js built-in fetch caching (`next: { revalidate: 3600 }`)
- No external cache (Redis, etc.)

## Authentication & Identity

**Auth Provider:**
- None - No user authentication

**Implementation:**
- Site is read-only, no user accounts
- No login/logout functionality

## Monitoring & Observability

**Error Tracking:**
- None configured

**Analytics:**
- None configured (no Google Analytics, Plausible, etc.)

**Logs:**
- `console.error()` for API failures in `src/lib/defillama.ts`
- No structured logging

## CI/CD & Deployment

**Hosting:**
- Vercel
- Project: `dexrank` (ID: `prj_OsPYBJAWtJRrQJmarT2hVD9J5pqf`)
- Org/Team: `team_6cNB5xIHn7GxWo5I5mSkdoC8`

**CI Pipeline:**
- Vercel automatic deployments (assumed from `.vercel/` presence)
- No GitHub Actions or other CI configuration detected

**Build Output:**
- Static Site Generation (SSG)
- Dynamic routes pre-rendered via `generateStaticParams()`

## Environment Configuration

**Required env vars:**
- None currently required

**Optional env vars (gitignored):**
- `.env*` files are gitignored
- No `.env.example` file present

**Secrets location:**
- No secrets required for current functionality
- Google verification code placeholder in `src/app/layout.tsx`: `"your-google-verification-code"`

## Webhooks & Callbacks

**Incoming:**
- None

**Outgoing:**
- None

## Affiliate Links

**Revenue Integration:**
- Each DEX in `src/lib/data.ts` has an `affiliateLink` field
- Links include referral codes (e.g., `https://app.hyperliquid.xyz/join/DEXRANK`)
- No tracking/analytics on affiliate clicks

**DEXs with Active Referral Programs:**
- Hyperliquid: 10% of referee fees
- GMX: 15% fee rebate
- dYdX: Up to 40% of fees
- Biswap: Up to 20% of fees
- Gains Network: Up to 25% rebate
- Jupiter, 1inch, KyberSwap, ParaSwap, Odos, Drift, Pump.fun: Various programs

## SEO & Metadata

**Sitemap:**
- Auto-generated at `src/app/sitemap.ts`
- Includes all static pages, DEX reviews, chain pages

**Robots:**
- Configured at `src/app/robots.ts`
- Allows all except `/api/` and `/admin/`

**Schema Markup:**
- FAQPage schema in FAQ components
- Review schema on DEX review pages
- WebSite schema (assumed from SEO patterns)

## Third-Party SDKs

**None detected** - The application uses only:
- Next.js built-in features
- Native browser `fetch()` API
- No analytics SDKs, payment processors, or third-party UI libraries

## API Rate Limits

**DefiLlama:**
- Public API with no authentication
- Rate limits not documented but generally permissive
- Mitigated by 1-hour cache (`revalidate: 3600`)

## Future Integration Points

**Potential additions (not implemented):**
- Google Analytics / Plausible for traffic analytics
- Affiliate click tracking
- Email newsletter (contact form exists but has no backend)
- Price alerts / notifications
- User accounts for favorites/watchlists

---

*Integration audit: 2025-01-21*
