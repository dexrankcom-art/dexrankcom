import Link from "next/link";
import ProtocolLogo from "@/components/ProtocolLogo";
import DexTable from "@/components/DexTable";
import DexTableWithLoadMore from "@/components/DexTableWithLoadMore";
import ChainGrid from "@/components/ChainGrid";
import FAQ from "@/components/FAQ";
import { DEX_LOGOS } from "@/lib/dex-logos";
import { chainData, formatVolume } from "@/lib/data";
import { getEnhancedDexData, getTopEnhancedDexes } from "@/lib/volume-service";

// ISR: Revalidate every hour to fetch fresh data from DefiLlama
export const revalidate = 3600;

const homepageFAQs = [
  {
    question: "What is a DEX (Decentralized Exchange)?",
    answer:
      "A decentralized exchange (DEX) is a cryptocurrency trading platform that operates without a central authority. Unlike centralized exchanges like Coinbase or Binance, DEXs use smart contracts to enable peer-to-peer trading directly from your wallet. This means you maintain full custody of your funds at all times, reducing the risk of exchange hacks or freezes.",
  },
  {
    question: "How do we rank decentralized exchanges?",
    answer:
      "Our rankings are based on multiple objective factors: 24-hour trading volume (indicating liquidity and popularity), trading fees, supported chains, security track record, user experience, and available features. We update our data daily and consider both spot and perpetual DEXs. Our rankings are not influenced by affiliate partnerships.",
  },
  {
    question: "Which DEX has the lowest fees?",
    answer:
      "Jupiter (Solana) and 1inch charge 0% platform fees, making them the cheapest options. However, you still pay network gas fees and may incur DEX fees from underlying liquidity sources. For perpetuals, Hyperliquid offers competitive 0.025% fees. Traditional AMMs like Uniswap charge 0.3% per swap.",
  },
  {
    question: "Is it safe to use a DEX?",
    answer:
      "DEXs are generally considered safer than centralized exchanges because you maintain custody of your funds. However, risks include smart contract vulnerabilities, impermanent loss for LPs, and scam tokens. Stick to established DEXs like Uniswap, Jupiter, or PancakeSwap, verify contract addresses, and never share your seed phrase.",
  },
  {
    question: "What's the difference between a DEX and CEX?",
    answer:
      "CEXs (Centralized Exchanges) like Binance hold your funds and require KYC verification. DEXs let you trade directly from your wallet with no account needed. DEXs offer more privacy and security but may have higher fees on some chains and require more crypto knowledge. Many traders use both depending on their needs.",
  },
  {
    question: "Which DEX is best for beginners?",
    answer:
      "For beginners, we recommend Uniswap (Ethereum/L2s) or Jupiter (Solana) due to their intuitive interfaces and deep liquidity. If you want the lowest fees, try PancakeSwap on BNB Chain. All three have mobile-friendly interfaces and support the most popular tokens.",
  },
];

export default async function Home() {
  // Fetch enhanced DEX data with live volumes from DefiLlama
  const [allDexes, topDexes] = await Promise.all([
    getEnhancedDexData(),
    getTopEnhancedDexes(5),
  ]);

  // Sort all DEXes by volume for the full table
  const sortedDexes = [...allDexes].sort((a, b) => b.volume30d - a.volume30d);

  // Calculate combined 30d volume for top 10 DEXes
  const top10Volume = sortedDexes
    .slice(0, 10)
    .reduce((sum, dex) => sum + dex.volume30d, 0);
  const top10VolumeFormatted = formatVolume(top10Volume);

  // Schema markup for the comparison table
  const tableSchema = {
    "@context": "https://schema.org",
    "@type": "Table",
    about: "Comparison of best decentralized exchanges in 2026",
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "DexRank",
    url: "https://dexrank.com",
    description: "Compare and find the best decentralized exchanges",
    potentialAction: {
      "@type": "SearchAction",
      target: "https://dexrank.com/search?q={search_term_string}",
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <>
      {/* Schema markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(tableSchema) }}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="text-center max-w-4xl mx-auto">
            {/* Trust badges */}
            <div className="flex flex-wrap justify-center gap-3 mb-8 animate-fade-in">
              <span className="badge badge-live">
                <span className="w-2 h-2 bg-[var(--success)] rounded-full pulse"></span>
                Updated Daily
              </span>
              <span className="badge badge-chain">
                📊 {allDexes.length} DEXs Tracked
              </span>
              <span className="badge badge-chain">
                ⛓️ {chainData.length} Chains
              </span>
            </div>

            {/* H1 */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 animate-fade-in animate-delay-1">
              Best Decentralized Exchanges{" "}
              <span className="text-[var(--accent-primary)]">Ranked [2026]</span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg md:text-xl text-[var(--foreground-muted)] mb-8 animate-fade-in animate-delay-2">
              Compare the top DEXs by volume, fees, and features. Find the
              perfect decentralized exchange for trading crypto — updated daily
              with real data.
            </p>

            {/* CTA buttons */}
            <div className="flex flex-wrap justify-center gap-4 animate-fade-in animate-delay-3">
              <a href="#compare" className="btn-primary text-base px-8 py-3">
                Compare DEXs
              </a>
              <Link href="/best-dex" className="btn-secondary text-base px-8 py-3">
                Read Full Guide
              </Link>
            </div>

            {/* Live volume ticker */}
            <div className="mt-12 p-4 bg-[var(--background-secondary)] rounded-xl border border-[var(--border)] inline-block animate-fade-in animate-delay-3">
              <div className="text-sm text-[var(--foreground-muted)] mb-1">
                Combined 30d Volume (Top 10 DEXs)
              </div>
              <div className="ticker text-3xl font-bold text-[var(--accent-primary)]">
                {top10VolumeFormatted}
              </div>
            </div>
          </div>
        </div>

        {/* Background decoration */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[var(--accent-primary)] opacity-5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[var(--accent-secondary)] opacity-5 rounded-full blur-3xl"></div>
        </div>
      </section>

      {/* Quick Comparison Table (Top 5) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="card-glow p-6 md:p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Top 5 DEXs by Volume</h2>
            <Link
              href="/best-dex"
              className="text-[var(--accent-primary)] text-sm hover:underline"
            >
              View all rankings →
            </Link>
          </div>
          <DexTable dexes={topDexes} />
        </div>
      </section>

      {/* Full Comparison Table */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">
            Complete DEX Comparison Table
          </h2>
          <p className="text-[var(--foreground-muted)] max-w-2xl mx-auto">
            Our comprehensive ranking of all {allDexes.length} decentralized exchanges,
            sorted by 24-hour trading volume. Click any DEX for a detailed
            review.
          </p>
        </div>

        <div className="card-glow p-6 md:p-8">
          <DexTableWithLoadMore dexes={sortedDexes} initialCount={10} loadMoreCount={10} />
        </div>
      </section>

      {/* What is a DEX Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6">What is a DEX?</h2>
            <p className="text-[var(--foreground-muted)] mb-4">
              A <strong className="text-[var(--foreground)]">decentralized exchange (DEX)</strong> is
              a cryptocurrency trading platform that operates on blockchain technology without a
              central authority. Unlike Coinbase or Binance, DEXs use smart contracts to enable
              direct peer-to-peer trading from your wallet.
            </p>
            <p className="text-[var(--foreground-muted)] mb-6">
              Key benefits include: <strong className="text-[var(--foreground)]">self-custody</strong> of
              your funds, <strong className="text-[var(--foreground)]">no KYC requirements</strong>,
              access to more tokens, and resistance to censorship. The trade-off is typically higher
              fees on some chains and a steeper learning curve.
            </p>
            <Link href="/guides/how-to-use-dex" className="btn-secondary">
              Learn How to Use a DEX →
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="card-glow p-6 text-center">
              <div className="text-3xl mb-2">🔐</div>
              <div className="font-semibold mb-1">Self-Custody</div>
              <div className="text-sm text-[var(--foreground-muted)]">
                Your keys, your crypto
              </div>
            </div>
            <div className="card-glow p-6 text-center">
              <div className="text-3xl mb-2">🌍</div>
              <div className="font-semibold mb-1">No KYC</div>
              <div className="text-sm text-[var(--foreground-muted)]">
                Trade anonymously
              </div>
            </div>
            <div className="card-glow p-6 text-center">
              <div className="text-3xl mb-2">🪙</div>
              <div className="font-semibold mb-1">More Tokens</div>
              <div className="text-sm text-[var(--foreground-muted)]">
                Access any token
              </div>
            </div>
            <div className="card-glow p-6 text-center">
              <div className="text-3xl mb-2">⚡</div>
              <div className="font-semibold mb-1">24/7 Trading</div>
              <div className="text-sm text-[var(--foreground-muted)]">
                Always available
              </div>
            </div>
            <div className="card-glow p-6 text-center">
              <div className="text-3xl mb-2">💸</div>
              <div className="font-semibold mb-1">Lower Fees</div>
              <div className="text-sm text-[var(--foreground-muted)]">
                No middleman markups
              </div>
            </div>
            <div className="card-glow p-6 text-center">
              <div className="text-3xl mb-2">🛡️</div>
              <div className="font-semibold mb-1">Censorship Resistant</div>
              <div className="text-sm text-[var(--foreground-muted)]">
                Unstoppable trading
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How We Rank Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-[var(--background-secondary)] rounded-2xl mx-4 sm:mx-6 lg:mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">How We Rank DEXs</h2>
          <p className="text-[var(--foreground-muted)] max-w-2xl mx-auto">
            Our rankings are based on objective, verifiable metrics. We believe
            in transparency and update our data daily.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="w-12 h-12 bg-[var(--accent-primary)]/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-[var(--accent-primary)] font-bold">1</span>
            </div>
            <h3 className="font-semibold mb-2">Trading Volume</h3>
            <p className="text-sm text-[var(--foreground-muted)]">
              30d volume indicates sustained liquidity and user trust
            </p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-[var(--accent-primary)]/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-[var(--accent-primary)] font-bold">2</span>
            </div>
            <h3 className="font-semibold mb-2">Fee Structure</h3>
            <p className="text-sm text-[var(--foreground-muted)]">
              Lower fees mean more value for traders
            </p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-[var(--accent-primary)]/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-[var(--accent-primary)] font-bold">3</span>
            </div>
            <h3 className="font-semibold mb-2">Security Record</h3>
            <p className="text-sm text-[var(--foreground-muted)]">
              Audit history and incident response
            </p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-[var(--accent-primary)]/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-[var(--accent-primary)] font-bold">4</span>
            </div>
            <h3 className="font-semibold mb-2">User Experience</h3>
            <p className="text-sm text-[var(--foreground-muted)]">
              Interface quality and feature set
            </p>
          </div>
        </div>
      </section>

      {/* Chain-Specific Quick Links */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">DEXs by Blockchain</h2>
          <p className="text-[var(--foreground-muted)] max-w-2xl mx-auto">
            Different chains offer different trade-offs. Find the best DEX for
            your preferred blockchain.
          </p>
        </div>

        <ChainGrid chains={chainData} />
      </section>

      {/* FAQ Section */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-[var(--foreground-muted)]">
            Everything you need to know about decentralized exchanges
          </p>
        </div>

        <FAQ items={homepageFAQs} />
      </section>

      {/* Final CTA */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div className="card-glow p-8 md:p-12 bg-gradient-to-br from-[var(--background-secondary)] to-[var(--background-tertiary)]">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Trading?</h2>
          <p className="text-[var(--foreground-muted)] mb-8 max-w-xl mx-auto">
            Compare the best DEXs, read our detailed reviews, and start trading
            crypto with self-custody and no KYC requirements.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
          <Link href="/reviews/jupiter" className="btn-primary inline-flex items-center gap-2">
            <ProtocolLogo src={DEX_LOGOS.jupiter} name="Jupiter" size="sm" />
            <span>Try Jupiter (Solana)</span>
            </Link>
          <Link href="/reviews/uniswap" className="btn-secondary inline-flex items-center gap-2">
            <ProtocolLogo src={DEX_LOGOS.uniswap} name="Uniswap" size="sm" />
            <span>Try Uniswap (Ethereum)</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
