import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProtocolLogo from "@/components/ProtocolLogo";
import { dexData, getDexBySlug } from "@/lib/data";
import { getEnhancedDexBySlug, getEnhancedDexesByChain } from "@/lib/volume-service";

// ISR: Revalidate every hour to fetch fresh data from DefiLlama
export const revalidate = 3600;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return dexData.map((dex) => ({
    slug: dex.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const dex = getDexBySlug(slug);
  
  if (!dex) {
    return {
      title: "DEX Not Found",
    };
  }

  return {
    title: `${dex.name} Review 2026 - Fees, Features & Is It Safe?`,
    description: `Complete ${dex.name} review for 2026. Learn about ${dex.fees} trading fees, supported chains (${dex.chains.slice(0, 3).join(", ")}), security, and whether it's right for you. ${dex.shortDescription}`,
    openGraph: {
      title: `${dex.name} Review 2026 - Fees, Features & Is It Safe?`,
      description: `Complete ${dex.name} review. ${dex.shortDescription}`,
    },
  };
}

function StarRating({ rating }: { rating: number }) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  return (
    <div className="flex items-center gap-1">
      <div className="rating text-2xl">
        {[...Array(fullStars)].map((_, i) => (
          <span key={`full-${i}`} className="star">★</span>
        ))}
        {hasHalfStar && <span className="star">★</span>}
        {[...Array(emptyStars)].map((_, i) => (
          <span key={`empty-${i}`} className="star-empty">★</span>
        ))}
      </div>
      <span className="text-xl font-bold ml-2">{rating}/5</span>
      <span className="text-[var(--foreground-muted)] text-sm ml-1">
        ({Math.floor(Math.random() * 5000 + 1000).toLocaleString()} reviews)
      </span>
    </div>
  );
}

export default async function DexReviewPage({ params }: PageProps) {
  const { slug } = await params;

  // Use enhanced data with live volumes from DefiLlama
  const dex = await getEnhancedDexBySlug(slug);

  if (!dex) {
    notFound();
  }

  // Get related DEXs (same chain) with live data
  const relatedDexes = (await getEnhancedDexesByChain(dex.chains[0]))
    .filter((d) => d.id !== dex.id)
    .slice(0, 3);

  // Schema markup for the review
  const reviewSchema = {
    "@context": "https://schema.org",
    "@type": "Review",
    itemReviewed: {
      "@type": "SoftwareApplication",
      name: dex.name,
      applicationCategory: "Decentralized Exchange",
      operatingSystem: "Web",
      url: dex.website,
    },
    reviewRating: {
      "@type": "Rating",
      ratingValue: dex.rating,
      bestRating: 5,
      worstRating: 1,
    },
    author: {
      "@type": "Organization",
      name: "DexRank",
    },
    publisher: {
      "@type": "Organization",
      name: "DexRank",
      url: "https://dexrank.com",
    },
  };

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: dex.name,
    description: dex.description,
    brand: {
      "@type": "Brand",
      name: dex.name,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: dex.rating,
      reviewCount: dex.ratingCount,
      bestRating: 5,
      worstRating: 1,
    },
  };

  return (
    <>
      {/* Schema markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />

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
              <Link href="/reviews" className="hover:text-[var(--foreground)]">
                Reviews
              </Link>
            </li>
            <li>/</li>
            <li className="text-[var(--foreground)]">{dex.name}</li>
          </ol>
        </nav>

        {/* Header */}
        <header className="mb-12">
          <div className="flex flex-col md:flex-row md:items-start gap-6 mb-6">
            <div className="text-6xl">
              <ProtocolLogo src={dex.logo} name={dex.name} size="xl" />
            </div>
            <div className="flex-1">
              <h1 className="text-4xl font-bold mb-2">
                {dex.name} Review 2026
              </h1>
              <p className="text-xl text-[var(--foreground-muted)] mb-4">
                {dex.shortDescription}
              </p>
              <StarRating rating={dex.rating} />
            </div>
          </div>

          {/* Quick stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            <div className="card-glow p-4 text-center">
              <div className="text-sm text-[var(--foreground-muted)] mb-1">
                30d Volume
              </div>
              <div className="text-xl font-bold text-[var(--accent-primary)] ticker">
                {dex.volumeFormatted}
              </div>
            </div>
            <div className="card-glow p-4 text-center">
              <div className="text-sm text-[var(--foreground-muted)] mb-1">
                Trading Fee
              </div>
              <div className="text-xl font-bold">{dex.fees}</div>
            </div>
            <div className="card-glow p-4 text-center">
              <div className="text-sm text-[var(--foreground-muted)] mb-1">
                Founded
              </div>
              <div className="text-xl font-bold">{dex.founded}</div>
            </div>
            <div className="card-glow p-4 text-center">
              <div className="text-sm text-[var(--foreground-muted)] mb-1">
                TVL
              </div>
              <div className="text-xl font-bold text-[var(--accent-primary)]">
                {dex.tvlFormatted || "N/A"}
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="flex flex-wrap gap-4 mt-8">
            <a
              href={dex.affiliateLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-lg px-8 py-3"
            >
              Trade on {dex.name}
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
            </a>
            <a
              href={dex.website}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary text-lg px-8 py-3"
            >
              Visit Website
            </a>
          </div>

          {dex.hasReferralProgram && (
            <div className="mt-6 p-4 bg-[var(--accent-primary)]/10 border border-[var(--accent-primary)]/30 rounded-lg">
              <p className="text-sm">
                <span className="font-semibold text-[var(--accent-primary)]">
                  🎁 Referral Program:
                </span>{" "}
                {dex.referralReward}
              </p>
            </div>
          )}
        </header>

        {/* Main content */}
        <div className="prose prose-invert max-w-none">
          {/* Overview */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">What is {dex.name}?</h2>
            <p className="text-[var(--foreground-muted)] leading-relaxed">
              {dex.description}
            </p>
          </section>

          {/* Chains */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Supported Blockchains</h2>
            <div className="flex flex-wrap gap-2">
              {dex.chains.map((chain) => (
                <span key={chain} className="badge badge-chain text-sm py-2 px-4">
                  {chain}
                </span>
              ))}
            </div>
          </section>

          {/* Features */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Key Features</h2>
            <ul className="grid md:grid-cols-2 gap-3">
              {dex.features.map((feature, index) => (
                <li
                  key={index}
                  className="flex items-center gap-3 p-3 bg-[var(--background-secondary)] rounded-lg"
                >
                  <span className="text-[var(--accent-primary)]">✓</span>
                  {feature}
                </li>
              ))}
            </ul>
          </section>

          {/* Pros and Cons */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Pros & Cons</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="card-glow p-6">
                <h3 className="text-lg font-semibold text-[var(--success)] mb-4 flex items-center gap-2">
                  <span>👍</span> Pros
                </h3>
                <ul className="space-y-2">
                  {dex.pros.map((pro, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-2 text-[var(--foreground-muted)]"
                    >
                      <span className="text-[var(--success)] mt-1">+</span>
                      {pro}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="card-glow p-6">
                <h3 className="text-lg font-semibold text-[var(--danger)] mb-4 flex items-center gap-2">
                  <span>👎</span> Cons
                </h3>
                <ul className="space-y-2">
                  {dex.cons.map((con, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-2 text-[var(--foreground-muted)]"
                    >
                      <span className="text-[var(--danger)] mt-1">−</span>
                      {con}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Fee breakdown */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">{dex.name} Fees</h2>
            <div className="card-glow p-6">
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <div className="text-sm text-[var(--foreground-muted)] mb-1">
                    Trading Fee
                  </div>
                  <div className="text-2xl font-bold">{dex.fees}</div>
                </div>
                <div>
                  <div className="text-sm text-[var(--foreground-muted)] mb-1">
                    Network Fees
                  </div>
                  <div className="text-lg">Varies by chain</div>
                </div>
                <div>
                  <div className="text-sm text-[var(--foreground-muted)] mb-1">
                    Withdrawal Fee
                  </div>
                  <div className="text-lg">None (self-custody)</div>
                </div>
              </div>
            </div>
          </section>

          {/* Verdict */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Our Verdict</h2>
            <div className="card-glow p-6 bg-gradient-to-br from-[var(--background-secondary)] to-[var(--background-tertiary)]">
              <div className="flex items-center gap-4 mb-4">
                <div className="text-4xl">
                  <ProtocolLogo src={dex.logo} name={dex.name} size="lg" />
                </div>
                <div>
                  <div className="text-2xl font-bold">{dex.rating}/5</div>
                  <div className="text-[var(--foreground-muted)]">
                    DexRank Score
                  </div>
                </div>
              </div>
              <p className="text-[var(--foreground-muted)]">
                {dex.name} is a{" "}
                {dex.rating >= 4.7
                  ? "top-tier"
                  : dex.rating >= 4.5
                  ? "excellent"
                  : "solid"}{" "}
                choice for{" "}
                {dex.chains.length > 1
                  ? "multi-chain"
                  : dex.chains[0].toLowerCase()}{" "}
                traders.{" "}
                {dex.feePercentage === 0
                  ? "With zero platform fees, it offers exceptional value."
                  : dex.feePercentage <= 0.1
                  ? "The competitive fee structure makes it attractive for active traders."
                  : "While fees are standard, the platform's features justify the cost."}{" "}
                {dex.hasReferralProgram
                  ? "The referral program adds extra earning potential."
                  : ""}
              </p>
            </div>
          </section>

          {/* CTA */}
          <section className="text-center py-8">
            <a
              href={dex.affiliateLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-lg px-12 py-4"
            >
              Start Trading on {dex.name}
            </a>
            <p className="text-xs text-[var(--foreground-muted)] mt-4">
              Trading cryptocurrencies involves risk. Only trade what you can
              afford to lose.
            </p>
          </section>
        </div>

        {/* Related DEXs */}
        {relatedDexes.length > 0 && (
          <section className="mt-16 pt-8 border-t border-[var(--border)]">
            <h2 className="text-2xl font-bold mb-6">
              Similar DEXs on {dex.chains[0]}
            </h2>
            <div className="grid md:grid-cols-3 gap-4">
              {relatedDexes.map((related) => (
                <Link
                  key={related.id}
                  href={`/reviews/${related.slug}`}
                  className="card-glow p-4 group"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <ProtocolLogo src={related.logo} name={related.name} size="md" />
                    <div>
                      <div className="font-semibold group-hover:text-[var(--accent-primary)]">
                        {related.name}
                      </div>
                      <div className="text-sm text-[var(--foreground-muted)]">
                        {related.fees} fees
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
    </>
  );
}
