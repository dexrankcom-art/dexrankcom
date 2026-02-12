import { Metadata } from "next";
import Link from "next/link";
import DexTable from "@/components/DexTable";
import FAQ from "@/components/FAQ";
import { getEnhancedDexData } from "@/lib/volume-service";

// ISR: Revalidate every hour to fetch fresh data from DefiLlama
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Best Memecoin DEX 2026 - Where to Trade Meme Coins",
  description:
    "Find the best DEX for trading memecoins in 2026. Compare Jupiter (Solana), Uniswap (Ethereum), and PancakeSwap (BSC) for buying DOGE, SHIB, PEPE, and new meme tokens.",
  keywords: [
    "best memecoin dex",
    "best dex for memecoins",
    "where to buy memecoins",
    "solana memecoin dex",
    "pepe trading",
    "memecoin trading",
  ],
  openGraph: {
    title: "Best Memecoin DEX 2026 - Where to Trade Meme Coins",
    description:
      "Find the best DEX for trading memecoins. Jupiter, Uniswap, and PancakeSwap compared.",
  },
};

const memecoinFAQs = [
  {
    question: "What's the best DEX for trading memecoins?",
    answer:
      "Jupiter (Solana) is currently the best DEX for memecoins due to Solana's low fees, fast transactions, and the concentration of new meme token launches on the network. For Ethereum memecoins like PEPE, Uniswap is the go-to. PancakeSwap is best for BSC memecoins.",
  },
  {
    question: "Why are memecoins mostly on Solana now?",
    answer:
      "Solana's sub-cent transaction fees and fast confirmation times make it ideal for memecoin trading where speed matters and trade sizes are often small. Pump.fun and other Solana launchpads have made it easy to create and trade new tokens.",
  },
  {
    question: "How do I avoid memecoin scams?",
    answer:
      "Check if liquidity is locked, verify the contract on the blockchain explorer, look for renounced ownership, check holder distribution (avoid tokens where one wallet holds >10%), and never invest more than you can afford to lose. Use tools like RugCheck or BirdEye to analyze tokens.",
  },
  {
    question: "What fees should I expect when trading memecoins?",
    answer:
      "On Solana (Jupiter), expect near-zero network fees. On Ethereum (Uniswap), gas fees can be $5-50+ depending on congestion. Trading fees are typically 0.25-0.3%. Watch out for tokens with high sell taxes (some scam tokens have 90%+ taxes).",
  },
  {
    question: "Should I use a DEX aggregator for memecoins?",
    answer:
      "Yes! Aggregators like Jupiter (Solana) and 1inch (EVM) find the best prices across multiple DEXs and can reduce slippage on low-liquidity memecoins. They're especially useful for larger trades.",
  },
];

export default async function BestMemecoinDexPage() {
  const dexData = await getEnhancedDexData();
  const memecoinDexes = dexData.filter((dex) =>
    ["jupiter", "raydium", "uniswap", "pancakeswap", "aerodrome"].includes(dex.id)
  );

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
          <li>
            <Link href="/best-dex" className="hover:text-[var(--foreground)]">
              Best DEX
            </Link>
          </li>
          <li>/</li>
          <li className="text-[var(--foreground)]">Memecoins</li>
        </ol>
      </nav>

      {/* Header */}
      <header className="mb-12">
        <div className="flex items-center gap-3 mb-4">
          <span className="badge badge-live">
            <span className="w-2 h-2 bg-[var(--success)] rounded-full pulse"></span>
            Updated January 2026
          </span>
          <span className="badge badge-chain">🐸 Meme Trading</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          Best Memecoin DEX 2026
        </h1>
        <p className="text-xl text-[var(--foreground-muted)] leading-relaxed">
          Where to trade memecoins with low fees and deep liquidity. Compare the
          top DEXs for buying and selling PEPE, BONK, WIF, and the latest meme
          tokens across Solana, Ethereum, and BSC.
        </p>
      </header>

      {/* Quick winner box */}
      <div className="card-glow p-6 mb-12 bg-gradient-to-br from-[var(--background-secondary)] to-[var(--background-tertiary)]">
        <h2 className="text-lg font-semibold mb-4">🏆 Our Top Pick: Jupiter (Solana)</h2>
        <p className="text-[var(--foreground-muted)] mb-4">
          <Link
            href="/reviews/jupiter"
            className="text-[var(--accent-primary)] hover:underline font-semibold"
          >
            Jupiter
          </Link>{" "}
          is the best DEX for memecoin trading thanks to Solana&apos;s ultra-low fees
          (&lt;$0.01), instant transactions, and the fact that most new memecoins
          launch on Solana. It aggregates liquidity from Raydium, Orca, and other
          sources for the best prices.
        </p>
        <div className="flex flex-wrap gap-4">
          <a
            href="https://jup.ag"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            🪐 Trade on Jupiter
          </a>
          <Link href="/reviews/jupiter" className="btn-secondary">
            Read Review
          </Link>
        </div>
      </div>

      {/* Chain breakdown */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6">Best DEX by Chain for Memecoins</h2>
        
        <div className="space-y-4">
          {/* Solana */}
          <div className="card-glow p-6">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-3xl">◎</span>
              <h3 className="text-xl font-bold">Solana Memecoins</h3>
              <span className="badge badge-live text-xs">🔥 Most Active</span>
            </div>
            <p className="text-[var(--foreground-muted)] mb-4">
              Solana dominates the memecoin space in 2026. With sub-cent fees and
              instant transactions, it&apos;s where most new meme tokens launch via
              Pump.fun and similar platforms.
            </p>
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="badge badge-chain">BONK</span>
              <span className="badge badge-chain">WIF</span>
              <span className="badge badge-chain">POPCAT</span>
              <span className="badge badge-chain">MEW</span>
            </div>
            <div className="flex gap-3">
              <Link href="/reviews/jupiter" className="btn-primary text-sm">
                Jupiter →
              </Link>
              <Link href="/reviews/raydium" className="btn-secondary text-sm">
                Raydium →
              </Link>
            </div>
          </div>

          {/* Ethereum */}
          <div className="card-glow p-6">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-3xl">⟠</span>
              <h3 className="text-xl font-bold">Ethereum Memecoins</h3>
            </div>
            <p className="text-[var(--foreground-muted)] mb-4">
              Ethereum is home to OG memecoins and still sees major launches.
              Higher gas fees mean it&apos;s better for larger trades. Use L2s like
              Base for lower fees.
            </p>
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="badge badge-chain">PEPE</span>
              <span className="badge badge-chain">SHIB</span>
              <span className="badge badge-chain">FLOKI</span>
              <span className="badge badge-chain">MOG</span>
            </div>
            <div className="flex gap-3">
              <Link href="/reviews/uniswap" className="btn-primary text-sm">
                Uniswap →
              </Link>
              <Link href="/chains/base-dex" className="btn-secondary text-sm">
                Base DEXs →
              </Link>
            </div>
          </div>

          {/* BSC */}
          <div className="card-glow p-6">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-3xl">🟡</span>
              <h3 className="text-xl font-bold">BSC Memecoins</h3>
            </div>
            <p className="text-[var(--foreground-muted)] mb-4">
              BNB Chain (BSC) has low fees and was the memecoin hub before Solana.
              Still active for certain communities and has deep PancakeSwap liquidity.
            </p>
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="badge badge-chain">BABYDOGE</span>
              <span className="badge badge-chain">FLOKI</span>
              <span className="badge badge-chain">SAFEMOON</span>
            </div>
            <div className="flex gap-3">
              <Link href="/reviews/pancakeswap" className="btn-primary text-sm">
                PancakeSwap →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison table */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6">Memecoin DEX Comparison</h2>
        <div className="card-glow p-4 md:p-6">
          <DexTable dexes={memecoinDexes} />
        </div>
      </section>

      {/* Safety tips */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6">⚠️ Memecoin Safety Tips</h2>
        <div className="card-glow p-6 bg-[var(--warning)]/5 border-[var(--warning)]/30">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <h3 className="font-semibold mb-2 text-[var(--warning)]">Before Buying</h3>
              <ul className="text-sm text-[var(--foreground-muted)] space-y-1">
                <li>✓ Check if liquidity is locked (use RugCheck)</li>
                <li>✓ Verify contract on block explorer</li>
                <li>✓ Check holder distribution</li>
                <li>✓ Look for renounced ownership</li>
                <li>✓ Check for sell taxes in contract</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-2 text-[var(--warning)]">While Trading</h3>
              <ul className="text-sm text-[var(--foreground-muted)] space-y-1">
                <li>✓ Set realistic slippage (5-15% for new tokens)</li>
                <li>✓ Start with small test buys</li>
                <li>✓ Take profits on the way up</li>
                <li>✓ Never invest more than you can lose</li>
                <li>✓ Be wary of &quot;guaranteed&quot; moonshots</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Tools section */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6">Useful Memecoin Tools</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="card-glow p-4">
            <h3 className="font-semibold mb-2">🔍 Research</h3>
            <ul className="text-sm text-[var(--foreground-muted)] space-y-1">
              <li>• DEXScreener</li>
              <li>• BirdEye (Solana)</li>
              <li>• DEXTools</li>
            </ul>
          </div>
          <div className="card-glow p-4">
            <h3 className="font-semibold mb-2">🛡️ Safety</h3>
            <ul className="text-sm text-[var(--foreground-muted)] space-y-1">
              <li>• RugCheck</li>
              <li>• TokenSniffer</li>
              <li>• GoPlus Security</li>
            </ul>
          </div>
          <div className="card-glow p-4">
            <h3 className="font-semibold mb-2">📊 Tracking</h3>
            <ul className="text-sm text-[var(--foreground-muted)] space-y-1">
              <li>• CoinGecko</li>
              <li>• Step Finance (Solana)</li>
              <li>• Zapper (EVM)</li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6">Memecoin Trading FAQ</h2>
        <FAQ items={memecoinFAQs} />
      </section>

      {/* Related pages */}
      <section className="pt-8 border-t border-[var(--border)]">
        <h2 className="text-xl font-bold mb-4">Related Guides</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <Link href="/best-dex" className="card-glow p-4 group">
            <div className="font-semibold group-hover:text-[var(--accent-primary)]">
              Best DEX 2026
            </div>
            <div className="text-sm text-[var(--foreground-muted)]">
              Complete DEX comparison guide
            </div>
          </Link>
          <Link href="/chains/solana-dex" className="card-glow p-4 group">
            <div className="font-semibold group-hover:text-[var(--accent-primary)]">
              Best Solana DEX
            </div>
            <div className="text-sm text-[var(--foreground-muted)]">
              All Solana DEXs compared
            </div>
          </Link>
        </div>
      </section>
    </article>
  );
}
