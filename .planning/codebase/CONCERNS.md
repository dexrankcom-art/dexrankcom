# Codebase Concerns

**Analysis Date:** 2026-01-21

## Tech Debt

**Hardcoded DEX Data:**
- Issue: All 65 DEX entries with volumes, fees, ratings are hardcoded in `src/lib/data.ts` (1684 lines). Static data quickly becomes stale.
- Files: `src/lib/data.ts`
- Impact: Volume, TVL, and rating data becomes outdated. Rankings may not reflect current market reality.
- Fix approach: Rely fully on DefiLlama API for dynamic data; use static data only as metadata (name, description, affiliate links).

**Fake Review Counts:**
- Issue: Review page displays randomly generated review counts: `Math.floor(Math.random() * 5000 + 1000).toLocaleString()` on every render.
- Files: `src/app/reviews/[slug]/page.tsx` (line 58)
- Impact: SEO risk if Google detects fake/random social proof. Potential credibility issues with users.
- Fix approach: Remove fake review counts or implement actual user review system with persistent storage.

**Duplicate StarRating Components:**
- Issue: `StarRating` component is duplicated in two files with identical logic.
- Files: `src/components/DexTable.tsx` (lines 11-36), `src/app/reviews/[slug]/page.tsx` (lines 40-62)
- Impact: Code duplication makes maintenance harder. Changes must be made in multiple places.
- Fix approach: Extract to shared component at `src/components/StarRating.tsx`.

**Incomplete DefiLlama Mappings:**
- Issue: Not all 65 DEXs have mappings to DefiLlama API names. Unmapped DEXs fall back to stale static data.
- Files: `src/lib/dex-mapping.ts`
- Impact: Some DEXs display outdated volume/TVL while others show live data, creating inconsistent user experience.
- Fix approach: Complete all mappings or remove DEXs without reliable data sources.

**Unused BASE_URL Variable:**
- Issue: `BASE_URL` constant defined but redundant (only used for protocols endpoint, other URLs are hardcoded).
- Files: `src/lib/defillama.ts` (line 1)
- Impact: Minor inconsistency in code style.
- Fix approach: Use BASE_URL consistently for all DefiLlama endpoints or remove it.

## Known Bugs

**Search Keyboard Navigation Not Implemented:**
- Symptoms: Search modal footer shows keyboard hints for arrow navigation but up/down keys do nothing.
- Files: `src/components/SearchModal.tsx` (lines 251-266)
- Trigger: Open search modal, type query, press up/down arrows.
- Workaround: Use mouse to select results.

**"Compare DEXs" CTA Links to Non-Existent Anchor:**
- Symptoms: Clicking "Compare DEXs" in header on non-homepage pages does nothing useful (anchor #compare only exists on homepage).
- Files: `src/components/Header.tsx` (line 88)
- Trigger: Click "Compare DEXs" button from any page except homepage.
- Workaround: Navigate to homepage first.

## Security Considerations

**No Input Sanitization on Contact Form:**
- Risk: Contact form data is passed directly to mailto: URL without sanitization.
- Files: `src/app/contact/page.tsx` (lines 20-28)
- Current mitigation: Data goes to email client, not server, limiting direct attack surface.
- Recommendations: Add input validation and sanitization. Consider adding rate limiting if implementing server-side contact.

**External API Dependency:**
- Risk: DefiLlama API is external and uncontrolled. API changes or outages could break the site.
- Files: `src/lib/defillama.ts`, `src/lib/volume-service.ts`
- Current mitigation: Fallback to static data when API fails.
- Recommendations: Add monitoring for API failures. Consider caching layer or backup data source.

**Affiliate Links Lack Validation:**
- Risk: Hardcoded affiliate URLs in data.ts could become stale, broken, or hijacked.
- Files: `src/lib/data.ts` (affiliateLink field on all DEX entries)
- Current mitigation: None.
- Recommendations: Periodic automated link validation. Consider routing through internal redirect endpoint for analytics and link management.

**Google Verification Placeholder:**
- Risk: Placeholder verification code in metadata suggests incomplete setup.
- Files: `src/app/layout.tsx` (line 75: `"your-google-verification-code"`)
- Current mitigation: None.
- Recommendations: Replace with actual verification code or remove.

## Performance Bottlenecks

**Parallel API Calls on Every Page Load:**
- Problem: Homepage fetches 3 DefiLlama endpoints in parallel on each request (despite ISR caching).
- Files: `src/lib/volume-service.ts` (line 71), `src/app/page.tsx` (lines 47-50)
- Cause: `getEnhancedDexData()` calls all 3 APIs even when only subset of data needed.
- Improvement path: Split API calls by use case. Review pages only need single DEX data.

**Large Static Data Bundle:**
- Problem: `src/lib/data.ts` is 1684 lines of static data that must be loaded by client for search.
- Files: `src/lib/data.ts`, `src/components/SearchModal.tsx`
- Cause: SearchModal imports entire dexData array for client-side filtering.
- Improvement path: Move search to server component or implement API endpoint for search.

**No Image Optimization:**
- Problem: DEX logos are emoji characters (fine) but OG image referenced in metadata may not exist.
- Files: `src/app/layout.tsx` (line 49: `/og-image.png`)
- Cause: Reference to image file that needs to be created/verified.
- Improvement path: Verify og-image.png exists in public folder. Generate automatically if needed.

## Fragile Areas

**DEX Slug Consistency:**
- Files: `src/lib/data.ts`, `src/lib/dex-mapping.ts`, `src/app/reviews/[slug]/page.tsx`
- Why fragile: Slugs must match exactly across data.ts, dex-mapping.ts, and URL routes. Typo breaks routing or live data.
- Safe modification: When adding/modifying DEX, update all three files. Test the review page loads with live data.
- Test coverage: None. Manual verification required.

**Chain Filtering Logic:**
- Files: `src/lib/data.ts` (getDexesByChain function, line 1663-1667)
- Why fragile: Uses loose string matching with `.includes()` which could cause false positives (e.g., "Base" matches "Database").
- Safe modification: Use exact match or add chain ID for reliable filtering.
- Test coverage: None.

**ISR Revalidation Timing:**
- Files: `src/app/page.tsx` (line 10), `src/app/reviews/[slug]/page.tsx` (line 8)
- Why fragile: 1-hour revalidation means data can be up to 1 hour stale. DefiLlama fetch has its own 1-hour cache, doubling potential staleness.
- Safe modification: Consider reducing revalidation time or implementing on-demand revalidation.
- Test coverage: None.

## Scaling Limits

**Static Generation with 65 DEX Pages:**
- Current capacity: 65 DEX review pages generated at build time.
- Limit: Adding more DEXs increases build time linearly. At scale (hundreds of DEXs), build times become problematic.
- Scaling path: Consider on-demand ISR or database-backed content for large catalogs.

**Single-File Data Store:**
- Current capacity: 65 DEXs, 7 chains in one file.
- Limit: File becomes unwieldy at 200+ DEXs. No versioning, no conflict resolution.
- Scaling path: Move to CMS, database, or JSON files per DEX.

## Dependencies at Risk

**Next.js 16.1.1 (Bleeding Edge):**
- Risk: Using very recent Next.js version. Less community testing, potential undiscovered bugs.
- Impact: May encounter unexpected behavior or need to wait for patches.
- Migration plan: Monitor Next.js releases. Be prepared to pin to specific patch version if issues arise.

**React 19.2.3 (Bleeding Edge):**
- Risk: React 19 is recent release. Ecosystem compatibility may be incomplete.
- Impact: Some third-party libraries may not yet support React 19.
- Migration plan: Test thoroughly before adding new dependencies. Check React 19 compatibility.

## Missing Critical Features

**No Error Boundaries:**
- Problem: No error boundaries to catch and handle runtime errors gracefully.
- Blocks: Poor user experience when errors occur. Entire page crashes instead of graceful degradation.

**No Loading States:**
- Problem: Pages using `async` server components show blank during data fetch.
- Blocks: Poor perceived performance on slow connections.

**No Analytics:**
- Problem: No analytics integration detected.
- Blocks: Cannot measure traffic, conversions, or user behavior.

**No Rate Limiting on API Calls:**
- Problem: DefiLlama API calls have no rate limiting protection.
- Blocks: Could hit API limits under high traffic or during abuse.

## Test Coverage Gaps

**No Test Files in Source:**
- What's not tested: Entire application has zero unit, integration, or e2e tests.
- Files: All files in `src/` directory
- Risk: Any change could introduce regressions undetected.
- Priority: High - foundational issue.

**Critical Untested Functionality:**
- DefiLlama API integration and error handling
- Data mapping between DexRank slugs and DefiLlama names
- Volume formatting edge cases (very large/small numbers)
- Chain filtering logic
- Search functionality
- Theme toggle persistence

---

*Concerns audit: 2026-01-21*
