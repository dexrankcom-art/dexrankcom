import { Metadata } from "next";
import Link from "next/link";
import ProtocolLogo from "@/components/ProtocolLogo";
import DexTable from "@/components/DexTable";
import FAQ from "@/components/FAQ";
import { DEX_LOGOS } from "@/lib/dex-logos";
import { chainData } from "@/lib/data";
import { getEnhancedDexData } from "@/lib/volume-service";

// ISR: Revalidate every hour to fetch fresh data from DefiLlama
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Best DEX 2026 - Complete Guide to Decentralized Exchanges",
  description:
    "The ultimate guide to the best decentralized exchanges in 2026. Compare Uniswap, Jupiter, Hyperliquid, PancakeSwap and more. Find the perfect DEX for your trading needs.",
  openGraph: {
    title: "Best DEX 2026 - Complete Guide to Decentralized Exchanges",
    description:
      "The ultimate guide to the best decentralized exchanges in 2026.",
  },
};

const bestDexFAQs = [
  {
    question: "What is the best DEX in 2026?",
    answer:
      "The best DEX depends on your needs. For Ethereum trading, Uniswap offers the deepest liquidity. For Solana, Jupiter provides the best prices through aggregation. For perpetual trading with leverage, Hyperliquid leads with CEX-like performance. PancakeSwap is best for BNB Chain with low fees.",
  },
  {
    question: "Which DEX has the lowest fees?",
    answer:
      "Jupiter and 1inch charge 0% platform fees (you still pay underlying DEX and network fees). For perpetuals, Hyperliquid offers 0.025% fees. Traditional AMMs like Uniswap charge 0.3%, while PancakeSwap charges 0.25%.",
  },
  {
    question: "What is the safest DEX to use?",
    answer:
      "Established DEXs like Uniswap, Curve, and PancakeSwap have the strongest security track records with multiple audits and years of operation. Always verify you're on the official website and never share your seed phrase.",
  },
  {
    question: "Can I trade with leverage on a DEX?",
    answer:
      "Yes! Perpetual DEXs like Hyperliquid, GMX, and dYdX offer leverage up to 100x on major pairs. These work similarly to centralized exchanges but maintain self-custody of your funds.",
  },
  {
    question: "Do I need KYC to use a DEX?",
    answer:
      "No. Decentralized exchanges don't require KYC (Know Your Customer) verification. You simply connect your wallet and start trading. This is one of the main advantages of DEXs over centralized exchanges.",
  },
];

export default async function BestDexPage() {
  // Fetch enhanced DEX data with live volumes from DefiLlama
  const dexData = await getEnhancedDexData();

  // Sort DEXs by 30d volume
  const sortedDexes = [...dexData].sort((a, b) => b.volume30d - a.volume30d);
  const topPick = sortedDexes[0];

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb */}
      <nav className="text-sm mb-8">
        <ol className="flex items-center gap-2 text-[var(--foreground-muted)]">
          <li>
            <Link href="/" className="hover:text-[var(--foreground)]">
              Home
            </Link>
          </li>
          <li>/</li>
          <li className="text-[var(--foreground)]">Best DEX 2026</li>
        </ol>
      </nav>

      {/* Header */}
      <header className="mb-12">
        <div className="flex items-center gap-3 mb-4">
          <span className="badge badge-live">
            <span className="w-2 h-2 bg-[var(--success)] rounded-full pulse"></span>
            Updated January 2026
          </span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          Best Decentralized Exchange (DEX) in 2026
        </h1>
        <p className="text-xl text-[var(--foreground-muted)] leading-relaxed">
          The complete guide to choosing the right DEX for your trading needs.
          We&apos;ve analyzed {dexData.length} decentralized exchanges across{" "}
          {chainData.length} blockchains to bring you unbiased rankings based on
          volume, fees, security, and user experience.
        </p>
      </header>

      {/* Quick answer box */}
      <div className="card-glow p-6 mb-12 bg-gradient-to-br from-[var(--background-secondary)] to-[var(--background-tertiary)]">
        <h2 className="text-lg font-semibold mb-4">🏆 Quick Answer</h2>
        <p className="text-[var(--foreground-muted)] mb-4">
          The <strong className="text-[var(--foreground)]">best overall DEX in 2026</strong> is{" "}
          <Link
            href={`/reviews/${topPick.slug}`}
            className="text-[var(--accent-primary)] hover:underline font-semibold"
          >
            {topPick.name}
          </Link>{" "}
          with {topPick.volumeFormatted} in 30d volume. For specific use cases:
        </p>
        <ul className="space-y-2 text-sm">
          <li className="flex items-center gap-2">
            <ProtocolLogo src={DEX_LOGOS.uniswap} name="Uniswap" size="sm" />
            <strong>Best for Ethereum:</strong>{" "}
            <Link href="/reviews/uniswap" className="text-[var(--accent-primary)] hover:underline">
              Uniswap
            </Link>
          </li>
          <li className="flex items-center gap-2">
            <ProtocolLogo src={DEX_LOGOS.jupiter} name="Jupiter" size="sm" />
            <strong>Best for Solana:</strong>{" "}
            <Link href="/reviews/jupiter" className="text-[var(--accent-primary)] hover:underline">
              Jupiter
            </Link>
          </li>
          <li className="flex items-center gap-2">
            <ProtocolLogo src={DEX_LOGOS.hyperliquid} name="Hyperliquid" size="sm" />
            <strong>Best for Perpetuals:</strong>{" "}
            <Link href="/best-dex/perpetuals" className="text-[var(--accent-primary)] hover:underline">
              Hyperliquid
            </Link>
          </li>
          <li className="flex items-center gap-2">
            <ProtocolLogo src={DEX_LOGOS.jupiter} name="Jupiter" size="sm" />
            <strong>Best for Memecoins:</strong>{" "}
            <Link href="/best-dex/memecoins" className="text-[var(--accent-primary)] hover:underline">
              Jupiter
            </Link>
          </li>
          <li className="flex items-center gap-2">
            <ProtocolLogo src={DEX_LOGOS.pancakeswap} name="PancakeSwap" size="sm" />
            <strong>Best for Low Fees:</strong>{" "}
            <Link href="/reviews/pancakeswap" className="text-[var(--accent-primary)] hover:underline">
              PancakeSwap
            </Link>
          </li>
          <li className="flex items-center gap-2">
            <ProtocolLogo src={DEX_LOGOS.aerodrome} name="Aerodrome" size="sm" />
            <strong>Best for Base:</strong>{" "}
            <Link href="/reviews/aerodrome" className="text-[var(--accent-primary)] hover:underline">
              Aerodrome
            </Link>
          </li>
        </ul>

      </div>

      {/* Browse by Category */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6">Browse by Category</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <Link
            href="/best-dex/perpetuals"
            className="card-glow p-6 group flex items-start gap-4"
          >
            <div className="text-4xl">⚡</div>
            <div className="flex-1">
              <h3 className="text-lg font-bold group-hover:text-[var(--accent-primary)] transition-colors">
                Best Perpetual DEX
              </h3>
              <p className="text-sm text-[var(--foreground-muted)] mt-1">
                Trade with up to 100x leverage on Hyperliquid, GMX, and dYdX. Compare fees and features.
              </p>
              <span className="text-sm text-[var(--accent-primary)] mt-2 inline-block group-hover:underline">
                View perpetual DEXs →
              </span>
            </div>
          </Link>
          <Link
            href="/best-dex/memecoins"
            className="card-glow p-6 group flex items-start gap-4"
          >
            <div className="text-4xl">🐸</div>
            <div className="flex-1">
              <h3 className="text-lg font-bold group-hover:text-[var(--accent-primary)] transition-colors">
                Best Memecoin DEX
              </h3>
              <p className="text-sm text-[var(--foreground-muted)] mt-1">
                Where to trade PEPE, BONK, WIF and new meme tokens. Solana, Ethereum, and BSC options.
              </p>
              <span className="text-sm text-[var(--accent-primary)] mt-2 inline-block group-hover:underline">
                View memecoin DEXs →
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* Table of contents */}
      <div className="card-glow p-6 mb-12">
        <h2 className="font-semibold mb-4">📖 Table of Contents</h2>
        <ol className="space-y-2 text-sm">
          <li>
            <a href="#comparison" className="text-[var(--accent-primary)] hover:underline">
              1. Complete DEX Comparison Table
            </a>
          </li>
          <li>
            <a href="#what-is-dex" className="text-[var(--accent-primary)] hover:underline">
              2. What is a DEX?
            </a>
          </li>
          <li>
            <a href="#top-picks" className="text-[var(--accent-primary)] hover:underline">
              3. Our Top Picks for 2026
            </a>
          </li>
          <li>
            <a href="#by-chain" className="text-[var(--accent-primary)] hover:underline">
              4. Best DEX by Blockchain
            </a>
          </li>
          <li>
            <a href="#how-to-choose" className="text-[var(--accent-primary)] hover:underline">
              5. How to Choose a DEX
            </a>
          </li>
          <li>
            <a href="#faq" className="text-[var(--accent-primary)] hover:underline">
              6. FAQ
            </a>
          </li>
        </ol>
      </div>

      {/* Comparison table */}
      <section id="comparison" className="mb-16">
        <h2 className="text-3xl font-bold mb-6">
          Complete DEX Comparison Table
        </h2>
        <p className="text-[var(--foreground-muted)] mb-6">
          All major decentralized exchanges ranked by 30-day trading volume.
          Click any DEX name for our detailed review.
        </p>
        <div className="card-glow p-4 md:p-6 overflow-x-auto">
          <DexTable dexes={sortedDexes} />
        </div>
      </section>

      {/* What is a DEX */}
      <section id="what-is-dex" className="mb-16 prose prose-invert max-w-none">
        <h2 className="text-3xl font-bold mb-6">What is a DEX?</h2>
        <p className="text-[var(--foreground-muted)] leading-relaxed">
          A <strong className="text-[var(--foreground)]">decentralized exchange (DEX)</strong> is
          a cryptocurrency trading platform that operates without a central authority. Unlike
          centralized exchanges like Coinbase or Binance, DEXs use smart contracts on a blockchain
          to enable peer-to-peer trading directly from your wallet.
        </p>
        <p className="text-[var(--foreground-muted)] leading-relaxed">
          The key benefits of using a DEX include:
        </p>
        <ul className="text-[var(--foreground-muted)] space-y-2">
          <li>
            <strong className="text-[var(--foreground)]">Self-custody:</strong> You maintain control
            of your private keys and funds at all times
          </li>
          <li>
            <strong className="text-[var(--foreground)]">No KYC:</strong> Trade without identity
            verification or account creation
          </li>
          <li>
            <strong className="text-[var(--foreground)]">Access to more tokens:</strong> Trade any
            token with a liquidity pool, not just exchange-listed coins
          </li>
          <li>
            <strong className="text-[var(--foreground)]">Censorship resistance:</strong> No central
            party can freeze your funds or prevent trades
          </li>
        </ul>
      </section>

      {/* Top picks */}
      <section id="top-picks" className="mb-16">
        <h2 className="text-3xl font-bold mb-6">Our Top DEX Picks for 2026</h2>

        {sortedDexes.slice(0, 5).map((dex, index) => (
          <div key={dex.id} className="card-glow p-6 mb-6">
            <div className="flex flex-col md:flex-row md:items-start gap-4">
              <div className="flex items-center gap-4">
                <div className="text-4xl w-16 h-16 flex items-center justify-center bg-[var(--background-tertiary)] rounded-xl">
                  <ProtocolLogo src={dex.logo} name={dex.name} size="lg" />
                </div>
                <div className="md:hidden">
                  <div className="text-xs text-[var(--foreground-muted)]">
                    #{index + 1} by volume
                  </div>
                  <h3 className="text-xl font-bold">{dex.name}</h3>
                </div>
              </div>
              <div className="flex-1">
                <div className="hidden md:block text-xs text-[var(--foreground-muted)] mb-1">
                  #{index + 1} by volume
                </div>
                <h3 className="hidden md:block text-xl font-bold mb-2">
                  {dex.name}
                </h3>
                <p className="text-[var(--foreground-muted)] mb-4">
                  {dex.shortDescription}
                </p>
                <div className="flex flex-wrap gap-4 text-sm">
                  <div>
                    <span className="text-[var(--foreground-muted)]">Volume:</span>{" "}
                    <span className="font-semibold text-[var(--accent-primary)]">
                      {dex.volumeFormatted}
                    </span>
                  </div>
                  <div>
                    <span className="text-[var(--foreground-muted)]">Fees:</span>{" "}
                    <span className="font-semibold">{dex.fees}</span>
                  </div>
                  <div>
                    <span className="text-[var(--foreground-muted)]">Rating:</span>{" "}
                    <span className="font-semibold">{dex.rating}/5</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 mt-4">
                  {dex.chains.slice(0, 4).map((chain) => (
                    <span key={chain} className="badge badge-chain text-xs">
                      {chain}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <a
                  href={dex.affiliateLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary text-sm whitespace-nowrap"
                >
                  Trade Now
                </a>
                <Link
                  href={`/reviews/${dex.slug}`}
                  className="btn-secondary text-sm text-center whitespace-nowrap"
                >
                  Read Review
                </Link>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* By chain */}
      <section id="by-chain" className="mb-16">
        <h2 className="text-3xl font-bold mb-6">Best DEX by Blockchain</h2>
        <p className="text-[var(--foreground-muted)] mb-6">
          Different blockchains have different leading DEXs. Here&apos;s our top pick
          for each major chain:
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          {chainData.map((chain) => (
            <Link
              key={chain.id}
              href={`/chains/${chain.slug}`}
              className="card-glow p-4 flex items-center gap-4 group"
            >
              <div
                className="text-3xl w-12 h-12 flex items-center justify-center rounded-lg"
                style={{ backgroundColor: `${chain.color}20` }}
              >
                <ProtocolLogo src={chain.logo} name={chain.name} size="md" />
              </div>
              <div>
                <div className="font-semibold group-hover:text-[var(--accent-primary)] transition-colors">
                  Best {chain.name} DEX
                </div>
                <div className="text-sm text-[var(--foreground-muted)]">
                  {chain.dexCount} DEXs available
                </div>
              </div>
              <span className="ml-auto text-[var(--accent-primary)]">→</span>
            </Link>
          ))}
        </div>
      </section>

      {/* How to choose */}
      <section id="how-to-choose" className="mb-16 prose prose-invert max-w-none">
        <h2 className="text-3xl font-bold mb-6">How to Choose a DEX</h2>
        <p className="text-[var(--foreground-muted)] leading-relaxed">
          Selecting the right DEX depends on your specific needs. Here are the key
          factors to consider:
        </p>

        <h3 className="text-xl font-semibold mt-6 mb-3 text-[var(--foreground)]">
          1. Trading Fees
        </h3>
        <p className="text-[var(--foreground-muted)]">
          DEX fees typically range from 0% (aggregators like Jupiter) to 0.3%
          (traditional AMMs like Uniswap). Don&apos;t forget to factor in blockchain
          gas fees, which vary significantly between chains.
        </p>

        <h3 className="text-xl font-semibold mt-6 mb-3 text-[var(--foreground)]">
          2. Liquidity
        </h3>
        <p className="text-[var(--foreground-muted)]">
          Higher liquidity means less slippage on your trades. For large trades,
          stick with high-volume DEXs like Uniswap, or use aggregators that split
          orders across multiple sources.
        </p>

        <h3 className="text-xl font-semibold mt-6 mb-3 text-[var(--foreground)]">
          3. Chain Preference
        </h3>
        <p className="text-[var(--foreground-muted)]">
          Your choice of blockchain determines which DEXs are available. Ethereum
          has the deepest liquidity but higher fees. Solana and L2s like Base and
          Arbitrum offer lower costs.
        </p>

        <h3 className="text-xl font-semibold mt-6 mb-3 text-[var(--foreground)]">
          4. Trading Type
        </h3>
        <p className="text-[var(--foreground-muted)]">
          For simple swaps, any major DEX works. For perpetual trading with
          leverage, specialized platforms like Hyperliquid, GMX, or dYdX are
          better suited.
        </p>

        <h3 className="text-xl font-semibold mt-6 mb-3 text-[var(--foreground)]">
          5. Security Track Record
        </h3>
        <p className="text-[var(--foreground-muted)]">
          Stick with established protocols that have been audited and battle-tested.
          The biggest DEXs have handled billions in volume without major security
          incidents.
        </p>
      </section>

      {/* FAQ */}
      <section id="faq" className="mb-16">
        <h2 className="text-3xl font-bold mb-6">Frequently Asked Questions</h2>
        <FAQ items={bestDexFAQs} />
      </section>

      {/* Final CTA */}
      <section className="text-center py-8 border-t border-[var(--border)]">
        <h2 className="text-2xl font-bold mb-4">Ready to Start Trading?</h2>
        <p className="text-[var(--foreground-muted)] mb-6">
          Choose a DEX from our rankings and start trading with self-custody today.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href={topPick.affiliateLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Try {topPick.name}
          </a>
          <Link href="/reviews" className="btn-secondary">
            Read All Reviews
          </Link>
        </div>
      </section>
    </article>
  );
}
