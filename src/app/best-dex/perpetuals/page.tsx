import { Metadata } from "next";
import Link from "next/link";
import ProtocolLogo from "@/components/ProtocolLogo";
import DexTable from "@/components/DexTable";
import FAQ from "@/components/FAQ";
import { getEnhancedDexData } from "@/lib/volume-service";

// ISR: Revalidate every hour to fetch fresh data from DefiLlama
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Best Perpetual DEX 2026 - Top Decentralized Perp Exchanges",
  description:
    "Compare the best perpetual DEXs for leverage trading in 2026. Hyperliquid, GMX, dYdX ranked by volume, fees, and features. Trade crypto with up to 100x leverage.",
  keywords: [
    "best perpetual dex",
    "best perp dex",
    "decentralized perpetual exchange",
    "hyperliquid",
    "gmx",
    "dydx",
    "leverage trading dex",
  ],
  openGraph: {
    title: "Best Perpetual DEX 2026 - Top Decentralized Perp Exchanges",
    description:
      "Compare the best perpetual DEXs for leverage trading. Trade with up to 100x leverage.",
  },
};

const perpFAQs = [
  {
    question: "What is a perpetual DEX?",
    answer:
      "A perpetual DEX is a decentralized exchange that offers perpetual futures contracts — derivatives that let you trade with leverage without an expiry date. Unlike spot trading, you can go long or short on assets with up to 100x leverage while maintaining self-custody of your funds.",
  },
  {
    question: "Which perpetual DEX has the lowest fees?",
    answer:
      "Hyperliquid offers the lowest fees at 0.025% for takers (0.01% for makers). dYdX charges 0.05% for takers with 0% maker fees. GMX charges 0.1% for opening/closing positions. All are significantly cheaper than centralized alternatives.",
  },
  {
    question: "Is leverage trading on a DEX safe?",
    answer:
      "DEX leverage trading eliminates counterparty risk since you maintain custody of your funds. However, leverage amplifies both gains and losses — you can be liquidated if the market moves against you. Start with low leverage (2-5x) and use stop losses.",
  },
  {
    question: "What's the maximum leverage on perpetual DEXs?",
    answer:
      "Hyperliquid and GMX offer up to 100x leverage on major pairs like BTC and ETH. dYdX offers up to 20x leverage. Higher leverage means higher risk of liquidation, so most experienced traders use 5-20x.",
  },
  {
    question: "Do I need KYC to trade perpetuals on a DEX?",
    answer:
      "No. Perpetual DEXs like Hyperliquid, GMX, and dYdX don't require KYC verification. You simply connect your wallet and start trading. This is a major advantage over centralized futures exchanges.",
  },
];

export default async function BestPerpetualDexPage() {
  const dexData = await getEnhancedDexData();
  const perpDexes = dexData.filter((dex) =>
    ["hyperliquid", "gmx", "dydx"].includes(dex.id)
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
          <li className="text-[var(--foreground)]">Perpetuals</li>
        </ol>
      </nav>

      {/* Header */}
      <header className="mb-12">
        <div className="flex items-center gap-3 mb-4">
          <span className="badge badge-live">
            <span className="w-2 h-2 bg-[var(--success)] rounded-full pulse"></span>
            Updated January 2026
          </span>
          <span className="badge badge-chain">⚡ Leverage Trading</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          Best Perpetual DEX 2026
        </h1>
        <p className="text-xl text-[var(--foreground-muted)] leading-relaxed">
          Trade crypto perpetual futures with up to 100x leverage on decentralized
          exchanges. No KYC, self-custody, and competitive fees. Compare
          Hyperliquid, GMX, and dYdX to find the best perp DEX for your trading style.
        </p>
      </header>

      {/* Quick winner box */}
      <div className="card-glow p-6 mb-12 bg-gradient-to-br from-[var(--background-secondary)] to-[var(--background-tertiary)]">
        <h2 className="text-lg font-semibold mb-4">🏆 Our Top Pick: Hyperliquid</h2>
        <p className="text-[var(--foreground-muted)] mb-4">
          <Link
            href="/reviews/hyperliquid"
            className="text-[var(--accent-primary)] hover:underline font-semibold"
          >
            Hyperliquid
          </Link>{" "}
          leads the perpetual DEX space with $2.8B 30d volume, the lowest fees (0.025%),
          and CEX-like execution speed. Its referral program also makes it great for earning.
        </p>
        <div className="flex flex-wrap gap-4">
          <a
            href="https://app.hyperliquid.xyz/join/DEXRANK"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            ⚡ Trade on Hyperliquid
          </a>
          <Link href="/reviews/hyperliquid" className="btn-secondary">
            Read Review
          </Link>
        </div>
      </div>

      {/* Comparison table */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6">Perpetual DEX Comparison</h2>
        <div className="card-glow p-4 md:p-6">
          <DexTable dexes={perpDexes} />
        </div>
      </section>

      {/* Detailed comparison */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6">Perpetual DEX Deep Dive</h2>

        {perpDexes.map((dex, index) => (
          <div key={dex.id} className="card-glow p-6 mb-6">
            <div className="flex items-start gap-4 mb-4">
              <ProtocolLogo src={dex.logo} name={dex.name} size="lg" />
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs text-[var(--foreground-muted)]">
                    #{index + 1}
                  </span>
                  <h3 className="text-xl font-bold">{dex.name}</h3>
                  {dex.hasReferralProgram && (
                    <span className="badge badge-live text-xs">🎁 Referral</span>
                  )}
                </div>
                <p className="text-[var(--foreground-muted)]">
                  {dex.description}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
              <div className="bg-[var(--background-tertiary)] p-3 rounded-lg">
                <div className="text-xs text-[var(--foreground-muted)]">30d Volume</div>
                <div className="font-bold text-[var(--accent-primary)] ticker">
                  {dex.volumeFormatted}
                </div>
              </div>
              <div className="bg-[var(--background-tertiary)] p-3 rounded-lg">
                <div className="text-xs text-[var(--foreground-muted)]">Trading Fee</div>
                <div className="font-bold">{dex.fees}</div>
              </div>
              <div className="bg-[var(--background-tertiary)] p-3 rounded-lg">
                <div className="text-xs text-[var(--foreground-muted)]">Max Leverage</div>
                <div className="font-bold">
                  {dex.id === "dydx" ? "20x" : "100x"}
                </div>
              </div>
              <div className="bg-[var(--background-tertiary)] p-3 rounded-lg">
                <div className="text-xs text-[var(--foreground-muted)]">Chain</div>
                <div className="font-bold">{dex.chains[0]}</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={dex.affiliateLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-sm"
              >
                Trade Now
              </a>
              <Link href={`/reviews/${dex.slug}`} className="btn-secondary text-sm">
                Full Review
              </Link>
            </div>
          </div>
        ))}
      </section>

      {/* Why use perp DEX */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6">Why Use a Perpetual DEX?</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="card-glow p-5">
            <h3 className="font-semibold mb-2 flex items-center gap-2">
              <span>🔐</span> Self-Custody
            </h3>
            <p className="text-sm text-[var(--foreground-muted)]">
              Your funds stay in your wallet until trade execution. No exchange
              holding your assets means no counterparty risk.
            </p>
          </div>
          <div className="card-glow p-5">
            <h3 className="font-semibold mb-2 flex items-center gap-2">
              <span>🌍</span> No KYC
            </h3>
            <p className="text-sm text-[var(--foreground-muted)]">
              Trade leveraged perpetuals without identity verification. Just
              connect your wallet and start trading.
            </p>
          </div>
          <div className="card-glow p-5">
            <h3 className="font-semibold mb-2 flex items-center gap-2">
              <span>💰</span> Lower Fees
            </h3>
            <p className="text-sm text-[var(--foreground-muted)]">
              Perp DEXs often have lower fees than centralized alternatives.
              Hyperliquid charges just 0.025% per trade.
            </p>
          </div>
          <div className="card-glow p-5">
            <h3 className="font-semibold mb-2 flex items-center gap-2">
              <span>🎁</span> Referral Rewards
            </h3>
            <p className="text-sm text-[var(--foreground-muted)]">
              Earn ongoing rewards by referring traders. Hyperliquid, GMX, and
              dYdX all offer generous referral programs.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6">Perpetual DEX FAQ</h2>
        <FAQ items={perpFAQs} />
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
          <Link href="/best-dex/memecoins" className="card-glow p-4 group">
            <div className="font-semibold group-hover:text-[var(--accent-primary)]">
              Best Memecoin DEX
            </div>
            <div className="text-sm text-[var(--foreground-muted)]">
              Where to trade memecoins
            </div>
          </Link>
        </div>
      </section>
    </article>
  );
}
