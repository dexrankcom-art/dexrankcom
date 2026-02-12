# DexRank - Best Decentralized Exchanges Ranked

A modern, SEO-optimized comparison site for decentralized exchanges (DEX). Built with Next.js 16, TypeScript, and Tailwind CSS.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Visit [http://localhost:3000](http://localhost:3000) to see the site.

## 📁 Site Structure

```
dexrank.com/
├── /                    # Homepage with comparison table
├── /best-dex/           # Pillar page - complete DEX guide
├── /reviews/            # DEX reviews listing
│   ├── /uniswap/        # Individual DEX reviews
│   ├── /jupiter/
│   ├── /hyperliquid/
│   └── ...
├── /chains/             # Chain-specific pages
│   ├── /ethereum-dex/
│   ├── /solana-dex/
│   ├── /base-dex/
│   └── ...
└── /guides/             # Educational content
    ├── /how-to-use-dex/
    ├── /dex-vs-cex/
    └── /dex-fees-explained/
```

## 🎯 SEO Features

- **Schema Markup**: FAQ, Product, Review, and WebSite schemas
- **Dynamic Sitemap**: Auto-generated at `/sitemap.xml`
- **Robots.txt**: Configured for search engines
- **Meta Tags**: OpenGraph and Twitter cards
- **Semantic HTML**: Proper heading hierarchy and accessibility

## 💰 Affiliate Integration

DEXs with referral programs (update links in `src/lib/data.ts`):

| DEX | Program | Potential |
|-----|---------|-----------|
| Hyperliquid | 10% of referee fees | High |
| GMX | 15% fee rebate | Medium |
| dYdX | Up to 40% of fees | High |
| 1inch | Referral program | Medium |

## 🔧 Customization

### Adding a New DEX

Edit `src/lib/data.ts` and add to the `dexData` array:

```typescript
{
  id: "new-dex",
  name: "New DEX",
  slug: "new-dex",
  logo: "🆕",
  chains: ["Ethereum"],
  volume24h: 100000000,
  volumeFormatted: "$100M",
  fees: "0.3%",
  feePercentage: 0.3,
  rating: 4.5,
  // ... other fields
}
```

### Adding a New Chain

Edit `src/lib/data.ts` and add to the `chainData` array.

### Updating Affiliate Links

All affiliate links are in `src/lib/data.ts` under the `affiliateLink` field for each DEX.

## 📊 Target Keywords

### Tier 1 (Primary)
- best decentralized exchange
- best dex crypto
- top dex exchanges
- dex ranking

### Tier 2 (Long-tail)
- best dex for beginners
- lowest fee dex
- safest decentralized exchange
- no kyc dex

### Tier 3 (Chain-specific)
- best solana dex
- best ethereum dex
- best base chain dex

## 🚀 Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Connect to Vercel
3. Deploy automatically

### Other Platforms

```bash
npm run build
npm start
```

## 📈 Revenue Target: €10/month

Path to €10/month:
1. ~1,000 monthly visitors × 2% CTR = 20 affiliate clicks
2. 20 clicks × 5% conversion = 1 signup
3. 1 Hyperliquid/GMX referral ≈ $5-15/month

Scale: Need 2-3 active referrals for consistent €10/month.

## 🔗 Next Steps

- [ ] Set up Google Search Console
- [ ] Submit sitemap
- [ ] Create social profiles (@dexrank)
- [ ] Build initial backlinks (crypto forums, Reddit)
- [ ] Add real-time volume data via API

## 📝 License

MIT
