import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "DEX Guides - Learn How to Use Decentralized Exchanges",
  description:
    "Comprehensive guides for using decentralized exchanges. Learn how DEXs work, compare DEX vs CEX, understand fees, and start trading crypto safely.",
  openGraph: {
    title: "DEX Guides - Learn How to Use Decentralized Exchanges",
    description:
      "Comprehensive guides for using decentralized exchanges.",
  },
};

const guides = [
  {
    slug: "how-to-use-dex",
    title: "How to Use a DEX",
    description:
      "Step-by-step guide to making your first trade on a decentralized exchange. From wallet setup to your first swap.",
    readTime: "8 min read",
    difficulty: "Beginner",
    icon: "🎓",
  },
  {
    slug: "dex-vs-cex",
    title: "DEX vs CEX: Complete Comparison",
    description:
      "Understand the differences between decentralized and centralized exchanges. Pros, cons, and when to use each.",
    readTime: "10 min read",
    difficulty: "Beginner",
    icon: "⚖️",
  },
  {
    slug: "dex-fees-explained",
    title: "DEX Fees Explained",
    description:
      "Everything you need to know about trading fees, gas costs, slippage, and how to minimize your trading costs.",
    readTime: "6 min read",
    difficulty: "Intermediate",
    icon: "💰",
  },
];

export default function GuidesPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">DEX Guides</h1>
        <p className="text-[var(--foreground-muted)] max-w-2xl mx-auto">
          Everything you need to know about decentralized exchanges. From
          beginner basics to advanced trading strategies.
        </p>
      </div>

      {/* Guides grid */}
      <div className="space-y-6">
        {guides.map((guide) => (
          <Link
            key={guide.slug}
            href={`/guides/${guide.slug}`}
            className="card-glow p-6 flex flex-col md:flex-row gap-6 group block"
          >
            <div className="text-5xl w-16 h-16 flex items-center justify-center bg-[var(--background-tertiary)] rounded-xl shrink-0">
              {guide.icon}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <span className="badge badge-chain text-xs">
                  {guide.difficulty}
                </span>
                <span className="text-xs text-[var(--foreground-muted)]">
                  {guide.readTime}
                </span>
              </div>
              <h2 className="text-xl font-bold mb-2 group-hover:text-[var(--accent-primary)] transition-colors">
                {guide.title}
              </h2>
              <p className="text-[var(--foreground-muted)]">
                {guide.description}
              </p>
            </div>
            <div className="flex items-center">
              <span className="text-[var(--accent-primary)] group-hover:translate-x-1 transition-transform">
                Read Guide →
              </span>
            </div>
          </Link>
        ))}
      </div>

      {/* Coming soon */}
      <div className="mt-12 p-8 bg-[var(--background-secondary)] rounded-xl border border-[var(--border)] text-center">
        <h2 className="text-xl font-bold mb-2">More Guides Coming Soon</h2>
        <p className="text-[var(--foreground-muted)] mb-4">
          We&apos;re working on more in-depth guides covering advanced topics like
          liquidity provision, yield farming, and perpetual trading.
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          <span className="badge badge-chain">Liquidity Providing</span>
          <span className="badge badge-chain">Perpetual Trading</span>
          <span className="badge badge-chain">DeFi Safety</span>
          <span className="badge badge-chain">Token Research</span>
        </div>
      </div>
    </div>
  );
}
