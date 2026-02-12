"use client";

import Link from "next/link";
import ProtocolLogo from "./ProtocolLogo";
import { DEX } from "@/lib/data";

interface DexTableProps {
  dexes: DEX[];
  showRank?: boolean;
}

function StarRating({ rating }: { rating: number }) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  return (
    <div className="flex items-center gap-1">
      <div className="rating">
        {[...Array(fullStars)].map((_, i) => (
          <span key={`full-${i}`} className="star">
            ★
          </span>
        ))}
        {hasHalfStar && <span className="star">★</span>}
        {[...Array(emptyStars)].map((_, i) => (
          <span key={`empty-${i}`} className="star-empty">
            ★
          </span>
        ))}
      </div>
      <span className="text-sm text-[var(--foreground-muted)] ml-1">
        {rating.toFixed(1)}
      </span>
    </div>
  );
}

export default function DexTable({ dexes, showRank = true }: DexTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="dex-table" id="compare">
        <thead>
          <tr>
            {showRank && <th className="w-12">#</th>}
            <th>DEX</th>
            <th>Chain</th>
            <th>30d Volume</th>
            <th>Fees</th>
            <th>Rating</th>
            <th className="text-right">Action</th>
          </tr>
        </thead>
        <tbody>
          {dexes.map((dex, index) => (
            <tr key={dex.id} className="animate-fade-in" style={{ animationDelay: `${index * 0.05}s` }}>
              {showRank && (
                <td className="font-mono text-[var(--foreground-muted)]">
                  {index + 1}
                </td>
              )}
              <td>
                <Link
                  href={`/reviews/${dex.slug}`}
                  className="flex items-center gap-3 hover:text-[var(--accent-primary)] transition-colors"
                >
                  <ProtocolLogo src={dex.logo} name={dex.name} size="md" />
                  <div>
                    <div className="font-semibold">{dex.name}</div>
                    {dex.hasReferralProgram && (
                      <span className="text-xs text-[var(--accent-primary)]">
                        🎁 Referral rewards
                      </span>
                    )}
                  </div>
                </Link>
              </td>
              <td>
                <div className="flex flex-wrap gap-1">
                  {dex.chains.slice(0, 3).map((chain) => (
                    <span key={chain} className="badge badge-chain">
                      {chain}
                    </span>
                  ))}
                  {dex.chains.length > 3 && (
                    <span className="badge badge-chain">
                      +{dex.chains.length - 3}
                    </span>
                  )}
                </div>
              </td>
              <td>
                <span className="ticker font-semibold text-[var(--accent-primary)]">
                  {dex.volumeFormatted}
                </span>
              </td>
              <td>
                <span
                  className={`font-medium ${
                    dex.feePercentage === 0
                      ? "text-[var(--success)]"
                      : dex.feePercentage <= 0.1
                      ? "text-[var(--accent-primary)]"
                      : ""
                  }`}
                >
                  {dex.fees}
                </span>
              </td>
              <td>
                <StarRating rating={dex.rating} />
              </td>
              <td className="text-right">
                <a
                  href={dex.affiliateLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary inline-flex"
                >
                  Trade Now
                  <svg
                    className="w-4 h-4"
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
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
