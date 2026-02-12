import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--background-secondary)] mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <span className="text-2xl">📊</span>
              <span className="text-xl font-bold">
                Dex<span className="text-[var(--accent-primary)]">Rank</span>
              </span>
            </Link>
            <p className="text-sm text-[var(--foreground-muted)] mb-4">
              Unbiased DEX rankings updated daily. Compare fees, volume, and
              features to find your perfect decentralized exchange.
            </p>
            <div className="flex gap-4">
              <a
                href="https://twitter.com/dexrank"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--foreground-muted)] hover:text-[var(--accent-primary)] transition-colors"
                aria-label="Twitter"
              >
                𝕏
              </a>
              <a
                href="https://t.me/dexrank"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--foreground-muted)] hover:text-[var(--accent-primary)] transition-colors"
                aria-label="Telegram"
              >
                ✈️
              </a>
            </div>
          </div>

          {/* DEX Reviews */}
          <div>
            <h3 className="font-semibold text-[var(--foreground)] mb-4 text-sm uppercase tracking-wide">
              Top DEXs
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/reviews/uniswap"
                  className="text-sm text-[var(--foreground-muted)] hover:text-[var(--accent-primary)] transition-colors"
                >
                  Uniswap Review
                </Link>
              </li>
              <li>
                <Link
                  href="/reviews/jupiter"
                  className="text-sm text-[var(--foreground-muted)] hover:text-[var(--accent-primary)] transition-colors"
                >
                  Jupiter Review
                </Link>
              </li>
              <li>
                <Link
                  href="/reviews/hyperliquid"
                  className="text-sm text-[var(--foreground-muted)] hover:text-[var(--accent-primary)] transition-colors"
                >
                  Hyperliquid Review
                </Link>
              </li>
              <li>
                <Link
                  href="/reviews/pancakeswap"
                  className="text-sm text-[var(--foreground-muted)] hover:text-[var(--accent-primary)] transition-colors"
                >
                  PancakeSwap Review
                </Link>
              </li>
            </ul>
          </div>

          {/* By Chain */}
          <div>
            <h3 className="font-semibold text-[var(--foreground)] mb-4 text-sm uppercase tracking-wide">
              By Chain
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/chains/ethereum-dex"
                  className="text-sm text-[var(--foreground-muted)] hover:text-[var(--accent-primary)] transition-colors"
                >
                  Ethereum DEXs
                </Link>
              </li>
              <li>
                <Link
                  href="/chains/solana-dex"
                  className="text-sm text-[var(--foreground-muted)] hover:text-[var(--accent-primary)] transition-colors"
                >
                  Solana DEXs
                </Link>
              </li>
              <li>
                <Link
                  href="/chains/base-dex"
                  className="text-sm text-[var(--foreground-muted)] hover:text-[var(--accent-primary)] transition-colors"
                >
                  Base DEXs
                </Link>
              </li>
              <li>
                <Link
                  href="/chains/arbitrum-dex"
                  className="text-sm text-[var(--foreground-muted)] hover:text-[var(--accent-primary)] transition-colors"
                >
                  Arbitrum DEXs
                </Link>
              </li>
            </ul>
          </div>

          {/* Guides */}
          <div>
            <h3 className="font-semibold text-[var(--foreground)] mb-4 text-sm uppercase tracking-wide">
              Guides
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/guides/how-to-use-dex"
                  className="text-sm text-[var(--foreground-muted)] hover:text-[var(--accent-primary)] transition-colors"
                >
                  How to Use a DEX
                </Link>
              </li>
              <li>
                <Link
                  href="/guides/dex-vs-cex"
                  className="text-sm text-[var(--foreground-muted)] hover:text-[var(--accent-primary)] transition-colors"
                >
                  DEX vs CEX
                </Link>
              </li>
              <li>
                <Link
                  href="/guides/dex-fees-explained"
                  className="text-sm text-[var(--foreground-muted)] hover:text-[var(--accent-primary)] transition-colors"
                >
                  DEX Fees Explained
                </Link>
              </li>
              <li>
                <Link
                  href="/best-dex"
                  className="text-sm text-[var(--foreground-muted)] hover:text-[var(--accent-primary)] transition-colors"
                >
                  Best DEX 2026
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-[var(--foreground)] mb-4 text-sm uppercase tracking-wide">
              Contact
            </h3>
            <div className="space-y-4">
              <p className="text-sm text-[var(--foreground-muted)]">
                Have questions or feedback? We&apos;d love to hear from you.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-sm text-[var(--accent-primary)] hover:underline"
              >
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
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                Contact Form
              </Link>
              <div className="pt-2">
                <p className="text-xs text-[var(--foreground-muted)]">
                  For partnerships, advertising, or listing requests.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[var(--border)] mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-[var(--foreground-muted)]">
            © 2026 DexRank. All rights reserved. Not financial advice.
          </p>
          <div className="flex gap-6">
            <Link
              href="/privacy"
              className="text-xs text-[var(--foreground-muted)] hover:text-[var(--foreground)] transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="text-xs text-[var(--foreground-muted)] hover:text-[var(--foreground)] transition-colors"
            >
              Terms of Service
            </Link>
            <Link
              href="/disclaimer"
              className="text-xs text-[var(--foreground-muted)] hover:text-[var(--foreground)] transition-colors"
            >
              Disclaimer
            </Link>
          </div>
        </div>

        {/* Affiliate Disclosure */}
        <div className="mt-6 p-4 bg-[var(--background-tertiary)] rounded-lg">
          <p className="text-xs text-[var(--foreground-muted)]">
            <strong className="text-[var(--foreground)]">Affiliate Disclosure:</strong>{" "}
            Some links on this site are affiliate links. We may earn a commission if you
            sign up through our links, at no extra cost to you. This helps us maintain
            and improve DexRank. Our rankings are based on objective criteria and are not
            influenced by affiliate partnerships.
          </p>
        </div>
      </div>
    </footer>
  );
}
