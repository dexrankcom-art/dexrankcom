import { Metadata } from "next";
import Link from "next/link";
import ProtocolLogo from "@/components/ProtocolLogo";
import { chainData } from "@/lib/data";
import { getEnhancedDexData } from "@/lib/volume-service";

// ISR: Revalidate every hour to fetch fresh data from DefiLlama
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Best DEX by Blockchain - Ethereum, Solana, Base, Arbitrum & More",
  description:
    "Find the best decentralized exchange for your blockchain. Compare DEXs on Ethereum, Solana, Base, Arbitrum, BNB Chain, and more.",
  openGraph: {
    title: "Best DEX by Blockchain - Ethereum, Solana, Base, Arbitrum & More",
    description: "Find the best decentralized exchange for your blockchain.",
  },
};

export default async function ChainsPage() {
  const dexes = await getEnhancedDexData();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">DEXs by Blockchain</h1>
        <p className="text-[var(--foreground-muted)] max-w-2xl mx-auto">
          Each blockchain has its own DeFi ecosystem with different DEXs. Find
          the best decentralized exchange for your preferred chain.
        </p>
      </div>

      {/* Chain cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {chainData.map((chain) => {
          const chainDexes = dexes.filter((dex) =>
            dex.chains.some((c) => c.toLowerCase().includes(chain.name.toLowerCase()))
          );
          const topDex = chainDexes[0];

          return (
            <Link
              key={chain.id}
              href={`/chains/${chain.slug}`}
              className="card-glow p-6 group"
            >
              <div className="flex items-center gap-4 mb-4">
                <div
                  className="text-4xl w-14 h-14 flex items-center justify-center rounded-full"
                  style={{ backgroundColor: `${chain.color}20` }}
                >
                  <ProtocolLogo src={chain.logo} name={chain.name} size="md" />
                </div>
                <div>
                  <h2 className="text-xl font-bold group-hover:text-[var(--accent-primary)] transition-colors">
                    Best {chain.name} DEX
                  </h2>
                  <p className="text-sm text-[var(--foreground-muted)]">
                    {chain.dexCount} DEXs available
                  </p>
                </div>
              </div>

              <p className="text-[var(--foreground-muted)] text-sm mb-4 line-clamp-2">
                {chain.description}
              </p>

              {topDex && (
                <div className="p-3 bg-[var(--background-tertiary)] rounded-lg mb-4">
                  <div className="text-xs text-[var(--foreground-muted)] mb-1">
                    Top DEX on {chain.name}
                  </div>
                  <div className="flex items-center gap-2">
                    <ProtocolLogo src={topDex.logo} name={topDex.name} size="sm" />
                    <span className="font-semibold">{topDex.name}</span>
                    <span className="text-[var(--accent-primary)] ticker text-sm ml-auto">
                      {topDex.volumeFormatted}
                    </span>
                  </div>
                </div>
              )}

              <div className="text-center">
                <span className="text-sm text-[var(--accent-primary)] group-hover:underline">
                  View all {chain.name} DEXs →
                </span>
              </div>
            </Link>
          );
        })}
      </div>

      {/* SEO content */}
      <section className="mt-16 max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold mb-4 text-center">
          How to Choose the Right Chain for DEX Trading
        </h2>
        <div className="prose prose-invert max-w-none text-[var(--foreground-muted)]">
          <p>
            Different blockchains offer different trade-offs when it comes to
            decentralized trading. Here&apos;s what to consider:
          </p>
          <ul className="space-y-2 mt-4">
            <li>
              <strong className="text-[var(--foreground)]">Ethereum:</strong>{" "}
              Deepest liquidity but higher gas fees. Best for large trades
              where slippage matters more than fees.
            </li>
            <li>
              <strong className="text-[var(--foreground)]">Solana:</strong>{" "}
              Ultra-fast transactions with minimal fees. Great for active
              traders and smaller positions.
            </li>
            <li>
              <strong className="text-[var(--foreground)]">Base:</strong>{" "}
              Coinbase&apos;s L2 offers low fees with growing liquidity. Emerging
              ecosystem with less competition.
            </li>
            <li>
              <strong className="text-[var(--foreground)]">Arbitrum:</strong>{" "}
              Ethereum L2 with mature DeFi. Good balance of fees and liquidity.
            </li>
            <li>
              <strong className="text-[var(--foreground)]">BNB Chain:</strong>{" "}
              Very low fees, popular for memecoins. Centralization trade-offs.
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
