import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProtocolLogo from "@/components/ProtocolLogo";
import DexTable from "@/components/DexTable";
import { chainData, getChainBySlug } from "@/lib/data";
import { getEnhancedDexesByChain } from "@/lib/volume-service";

// ISR: Revalidate every hour to fetch fresh data from DefiLlama
export const revalidate = 3600;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return chainData.map((chain) => ({
    slug: chain.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const chain = getChainBySlug(slug);

  if (!chain) {
    return {
      title: "Chain Not Found",
    };
  }

  return {
    title: `Best ${chain.name} DEX 2026 - Top Decentralized Exchanges`,
    description: `Compare the best decentralized exchanges on ${chain.name}. ${chain.description} Find the top ${chain.name} DEX for trading with low fees and high liquidity.`,
    openGraph: {
      title: `Best ${chain.name} DEX 2026 - Top Decentralized Exchanges`,
      description: `Compare the best decentralized exchanges on ${chain.name}.`,
    },
  };
}

export default async function ChainPage({ params }: PageProps) {
  const { slug } = await params;
  const chain = getChainBySlug(slug);

  if (!chain) {
    notFound();
  }

  const chainDexes = await getEnhancedDexesByChain(chain.name);
  const topDex = chainDexes[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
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
            <Link href="/chains" className="hover:text-[var(--foreground)]">
              Chains
            </Link>
          </li>
          <li>/</li>
          <li className="text-[var(--foreground)]">{chain.name}</li>
        </ol>
      </nav>

      {/* Header */}
      <header className="mb-12">
        <div className="flex items-center gap-4 mb-4">
          <div
            className="text-5xl w-16 h-16 flex items-center justify-center rounded-full"
            style={{ backgroundColor: `${chain.color}20` }}
          >
            <ProtocolLogo src={chain.logo} name={chain.name} size="lg" />
          </div>
          <div>
            <h1 className="text-4xl font-bold">Best {chain.name} DEX 2026</h1>
            <p className="text-[var(--foreground-muted)]">
              {chain.dexCount} decentralized exchanges ranked
            </p>
          </div>
        </div>

        <p className="text-lg text-[var(--foreground-muted)] max-w-3xl">
          {chain.description}
        </p>

        {topDex && (
          <div className="mt-6 p-4 bg-[var(--accent-primary)]/10 border border-[var(--accent-primary)]/30 rounded-lg inline-flex items-center gap-4">
            <div>
              <div className="text-sm text-[var(--foreground-muted)]">
                🏆 Top Pick for {chain.name}
              </div>
              <div className="flex items-center gap-2 mt-1">
                <ProtocolLogo src={topDex.logo} name={topDex.name} size="md" />
                <span className="text-xl font-bold">{topDex.name}</span>
                <span className="text-[var(--accent-primary)]">
                  {topDex.volumeFormatted} volume
                </span>
              </div>
            </div>
            <a
              href={topDex.affiliateLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Trade Now
            </a>
          </div>
        )}
      </header>

      {/* DEX Table */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6">
          All {chain.name} Decentralized Exchanges
        </h2>
        <div className="card-glow p-6">
          {chainDexes.length > 0 ? (
            <DexTable dexes={chainDexes} />
          ) : (
            <p className="text-[var(--foreground-muted)] text-center py-8">
              No DEXs found for this chain. Check back soon!
            </p>
          )}
        </div>
      </section>

      {/* Chain-specific content */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4">
          Why Trade on {chain.name}?
        </h2>
        <div className="prose prose-invert max-w-none text-[var(--foreground-muted)]">
          <p>{chain.description}</p>
          {chain.id === "ethereum" && (
            <>
              <h3 className="text-[var(--foreground)] text-lg font-semibold mt-4">
                Ethereum DEX Advantages
              </h3>
              <ul>
                <li>Deepest liquidity for major trading pairs</li>
                <li>Most battle-tested smart contracts</li>
                <li>Widest token selection</li>
                <li>Strong security track record</li>
              </ul>
              <p>
                Consider using Ethereum L2s like Arbitrum or Base for lower fees
                while maintaining access to Ethereum liquidity.
              </p>
            </>
          )}
          {chain.id === "solana" && (
            <>
              <h3 className="text-[var(--foreground)] text-lg font-semibold mt-4">
                Solana DEX Advantages
              </h3>
              <ul>
                <li>Sub-second transaction finality</li>
                <li>Fees under $0.01 per transaction</li>
                <li>Jupiter aggregates all liquidity</li>
                <li>Growing DeFi ecosystem</li>
              </ul>
              <p>
                Jupiter is the de facto choice for Solana trading, aggregating
                liquidity from Raydium, Orca, and other sources.
              </p>
            </>
          )}
          {chain.id === "base" && (
            <>
              <h3 className="text-[var(--foreground)] text-lg font-semibold mt-4">
                Base DEX Advantages
              </h3>
              <ul>
                <li>Backed by Coinbase</li>
                <li>Low fees as an Ethereum L2</li>
                <li>Growing rapidly with new projects</li>
                <li>Less competitive for SEO!</li>
              </ul>
              <p>
                Aerodrome dominates Base with its ve(3,3) tokenomics and strong
                liquidity incentives.
              </p>
            </>
          )}
        </div>
      </section>

      {/* Related chains */}
      <section className="pt-8 border-t border-[var(--border)]">
        <h2 className="text-xl font-bold mb-4">Explore Other Chains</h2>
        <div className="flex flex-wrap gap-3">
          {chainData
            .filter((c) => c.id !== chain.id)
            .map((c) => (
              <Link
                key={c.id}
                href={`/chains/${c.slug}`}
                className="badge badge-chain text-sm py-2 px-4 hover:border-[var(--accent-primary)]"
              >
                {c.logo} {c.name}
              </Link>
            ))}
        </div>
      </section>
    </div>
  );
}
