import { Metadata } from "next";
import Link from "next/link";
import ProtocolLogo from "@/components/ProtocolLogo";
import { getEnhancedDexData } from "@/lib/volume-service";

// ISR: Revalidate every hour to fetch fresh data from DefiLlama
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "DEX Reviews - In-Depth Analysis of Top Decentralized Exchanges",
  description:
    "Read detailed reviews of the best decentralized exchanges. Compare features, fees, security, and user experience across Uniswap, Jupiter, Hyperliquid, and more.",
  openGraph: {
    title: "DEX Reviews - In-Depth Analysis of Top Decentralized Exchanges",
    description:
      "Read detailed reviews of the best decentralized exchanges. Compare features, fees, security, and user experience.",
  },
};

export default async function ReviewsPage() {
  const dexData = await getEnhancedDexData();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">DEX Reviews</h1>
        <p className="text-[var(--foreground-muted)] max-w-2xl mx-auto">
          In-depth analysis of the top decentralized exchanges. Each review
          covers fees, features, security, pros and cons, and our honest
          recommendation.
        </p>
      </div>

      {/* Reviews Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {dexData.map((dex) => (
          <Link
            key={dex.id}
            href={`/reviews/${dex.slug}`}
            className="card-glow p-6 group"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <ProtocolLogo src={dex.logo} name={dex.name} size="lg" />
                <div>
                  <h2 className="text-xl font-bold group-hover:text-[var(--accent-primary)] transition-colors">
                    {dex.name}
                  </h2>
                  <div className="flex items-center gap-1 text-sm">
                    <span className="text-[var(--accent-tertiary)]">★</span>
                    <span>{dex.rating}/5</span>
                    <span className="text-[var(--foreground-muted)]">
                      ({dex.ratingCount.toLocaleString()} reviews)
                    </span>
                  </div>
                </div>
              </div>
              {dex.hasReferralProgram && (
                <span className="badge badge-live text-xs">🎁 Referral</span>
              )}
            </div>

            <p className="text-[var(--foreground-muted)] text-sm mb-4">
              {dex.shortDescription}
            </p>

            <div className="flex flex-wrap gap-2 mb-4">
              {dex.chains.slice(0, 3).map((chain) => (
                <span key={chain} className="badge badge-chain text-xs">
                  {chain}
                </span>
              ))}
              {dex.chains.length > 3 && (
                <span className="badge badge-chain text-xs">
                  +{dex.chains.length - 3} more
                </span>
              )}
            </div>

            <div className="flex justify-between items-center pt-4 border-t border-[var(--border)]">
              <div>
                <div className="text-xs text-[var(--foreground-muted)]">
                  30d Volume
                </div>
                <div className="font-semibold text-[var(--accent-primary)] ticker">
                  {dex.volumeFormatted}
                </div>
              </div>
              <div className="text-right">
                <div className="text-xs text-[var(--foreground-muted)]">
                  Trading Fee
                </div>
                <div className="font-semibold">{dex.fees}</div>
              </div>
            </div>

            <div className="mt-4 text-center">
              <span className="text-sm text-[var(--accent-primary)] group-hover:underline">
                Read Full Review →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
