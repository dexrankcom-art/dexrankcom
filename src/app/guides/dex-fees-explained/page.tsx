import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "DEX Fees Explained - Trading Fees, Gas, and Slippage Guide",
  description:
    "Understand all the costs of trading on decentralized exchanges. Learn about trading fees, gas costs, slippage, and how to minimize your expenses.",
  openGraph: {
    title: "DEX Fees Explained - Trading Fees, Gas, and Slippage Guide",
    description: "Understand all the costs of trading on decentralized exchanges.",
  },
};

export default function DexFeesExplainedPage() {
  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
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
            <Link href="/guides" className="hover:text-[var(--foreground)]">
              Guides
            </Link>
          </li>
          <li>/</li>
          <li className="text-[var(--foreground)]">DEX Fees Explained</li>
        </ol>
      </nav>

      {/* Header */}
      <header className="mb-12">
        <div className="flex items-center gap-3 mb-4">
          <span className="badge badge-chain">Intermediate</span>
          <span className="text-sm text-[var(--foreground-muted)]">6 min read</span>
        </div>
        <h1 className="text-4xl font-bold mb-4">
          DEX Fees Explained: The Complete Guide
        </h1>
        <p className="text-xl text-[var(--foreground-muted)]">
          Understanding all the costs involved in trading on decentralized exchanges,
          and how to minimize them.
        </p>
      </header>

      {/* Content */}
      <div className="prose prose-invert max-w-none">
        <div className="card-glow p-6 mb-8">
          <h2 className="text-lg font-semibold mb-3 mt-0">💰 Types of DEX Costs</h2>
          <ul className="text-[var(--foreground-muted)] space-y-1 mb-0">
            <li><strong className="text-[var(--foreground)]">Trading fees</strong> — Paid to the DEX/liquidity providers</li>
            <li><strong className="text-[var(--foreground)]">Gas fees</strong> — Paid to blockchain validators</li>
            <li><strong className="text-[var(--foreground)]">Slippage</strong> — Price difference between quote and execution</li>
            <li><strong className="text-[var(--foreground)]">Price impact</strong> — How your trade moves the market</li>
          </ul>
        </div>

        <h2 className="text-2xl font-bold mt-8 mb-4">1. Trading Fees</h2>
        <p className="text-[var(--foreground-muted)]">
          Trading fees are charged by the DEX protocol and typically go to liquidity providers
          who supply the tokens being traded. Common fee tiers:
        </p>

        <div className="overflow-x-auto my-6">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--border)]">
                <th className="text-left py-2">DEX</th>
                <th className="text-left py-2">Fee</th>
                <th className="text-left py-2">Notes</th>
              </tr>
            </thead>
            <tbody className="text-[var(--foreground-muted)]">
              <tr className="border-b border-[var(--border)]">
                <td className="py-2">Jupiter</td>
                <td className="py-2 text-[var(--success)]">0%</td>
                <td className="py-2">Aggregator — pays underlying DEX fees</td>
              </tr>
              <tr className="border-b border-[var(--border)]">
                <td className="py-2">1inch</td>
                <td className="py-2 text-[var(--success)]">0%</td>
                <td className="py-2">Aggregator — pays underlying DEX fees</td>
              </tr>
              <tr className="border-b border-[var(--border)]">
                <td className="py-2">Hyperliquid</td>
                <td className="py-2 text-[var(--success)]">0.025%</td>
                <td className="py-2">Maker: 0.01%, Taker: 0.035%</td>
              </tr>
              <tr className="border-b border-[var(--border)]">
                <td className="py-2">Curve</td>
                <td className="py-2">0.04%</td>
                <td className="py-2">Optimized for stablecoin swaps</td>
              </tr>
              <tr className="border-b border-[var(--border)]">
                <td className="py-2">dYdX</td>
                <td className="py-2">0.05%</td>
                <td className="py-2">Maker: 0%, Taker: 0.05%</td>
              </tr>
              <tr className="border-b border-[var(--border)]">
                <td className="py-2">GMX</td>
                <td className="py-2">0.1%</td>
                <td className="py-2">Perpetual trades</td>
              </tr>
              <tr className="border-b border-[var(--border)]">
                <td className="py-2">PancakeSwap</td>
                <td className="py-2">0.25%</td>
                <td className="py-2">Standard AMM</td>
              </tr>
              <tr>
                <td className="py-2">Uniswap</td>
                <td className="py-2">0.3%</td>
                <td className="py-2">Standard AMM (some pools 0.01-1%)</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-2xl font-bold mt-8 mb-4">2. Gas Fees</h2>
        <p className="text-[var(--foreground-muted)]">
          Gas fees are paid to blockchain validators for processing your transaction. They vary
          dramatically by blockchain:
        </p>

        <div className="grid md:grid-cols-2 gap-4 my-6">
          <div className="card-glow p-4">
            <h3 className="font-semibold mb-2 text-[var(--danger)]">High Gas</h3>
            <ul className="text-sm text-[var(--foreground-muted)] space-y-1">
              <li>Ethereum mainnet: $5-50+</li>
              <li>Best for large trades ($10k+)</li>
            </ul>
          </div>
          <div className="card-glow p-4">
            <h3 className="font-semibold mb-2 text-[var(--success)]">Low Gas</h3>
            <ul className="text-sm text-[var(--foreground-muted)] space-y-1">
              <li>Solana: &lt;$0.01</li>
              <li>Arbitrum/Base: $0.10-0.50</li>
              <li>BNB Chain: $0.10-0.30</li>
            </ul>
          </div>
        </div>

        <div className="bg-[var(--accent-primary)]/10 border border-[var(--accent-primary)]/30 rounded-lg p-4 my-6">
          <p className="text-sm mb-0">
            <strong className="text-[var(--accent-primary)]">💡 Pro Tip:</strong> For trades under
            $1,000, consider using L2s (Arbitrum, Base, Optimism) or Solana to avoid Ethereum
            mainnet gas fees eating into your trade.
          </p>
        </div>

        <h2 className="text-2xl font-bold mt-8 mb-4">3. Slippage</h2>
        <p className="text-[var(--foreground-muted)]">
          Slippage is the difference between the expected price and the actual execution price.
          It happens because:
        </p>
        <ul className="text-[var(--foreground-muted)]">
          <li>The market moves while your transaction is pending</li>
          <li>Other trades execute before yours</li>
          <li>Limited liquidity at your target price</li>
        </ul>
        <p className="text-[var(--foreground-muted)]">
          Most DEXs let you set a <strong className="text-[var(--foreground)]">slippage tolerance</strong>{" "}
          (e.g., 0.5%). If the price moves more than this, your trade will fail instead of executing
          at a bad price.
        </p>

        <h2 className="text-2xl font-bold mt-8 mb-4">4. Price Impact</h2>
        <p className="text-[var(--foreground-muted)]">
          Price impact is how much your trade itself moves the market price. It&apos;s most
          significant for:
        </p>
        <ul className="text-[var(--foreground-muted)]">
          <li>Large trades relative to liquidity pool size</li>
          <li>Low-liquidity tokens</li>
          <li>Exotic trading pairs</li>
        </ul>
        <p className="text-[var(--foreground-muted)]">
          Always check the price impact shown by the DEX before confirming. A good rule:
        </p>
        <ul className="text-[var(--foreground-muted)]">
          <li><span className="text-[var(--success)]">Green (&lt;0.5%)</span> — Acceptable</li>
          <li><span className="text-[var(--warning)]">Yellow (0.5-2%)</span> — Consider splitting the trade</li>
          <li><span className="text-[var(--danger)]">Red (&gt;2%)</span> — Split into smaller trades or use an aggregator</li>
        </ul>

        <h2 className="text-2xl font-bold mt-8 mb-4">How to Minimize Fees</h2>

        <div className="card-glow p-5 my-6">
          <h3 className="text-lg font-semibold mb-2 mt-0">🔄 Use Aggregators</h3>
          <p className="text-[var(--foreground-muted)] mb-0">
            Aggregators like Jupiter (Solana) and 1inch (EVM) find the best prices across multiple
            DEXs and can split large orders to minimize price impact.
          </p>
        </div>

        <div className="card-glow p-5 my-6">
          <h3 className="text-lg font-semibold mb-2 mt-0">⛓️ Choose the Right Chain</h3>
          <p className="text-[var(--foreground-muted)] mb-0">
            For smaller trades, use low-gas chains like Solana, Arbitrum, or Base. Save Ethereum
            mainnet for large trades where the deeper liquidity justifies the gas cost.
          </p>
        </div>

        <div className="card-glow p-5 my-6">
          <h3 className="text-lg font-semibold mb-2 mt-0">⏰ Time Your Trades</h3>
          <p className="text-[var(--foreground-muted)] mb-0">
            Ethereum gas fees are typically lowest on weekends and during US night hours (less
            network activity). Use tools like{" "}
            <a href="https://etherscan.io/gastracker" target="_blank" rel="noopener noreferrer" className="text-[var(--accent-primary)]">
              Etherscan Gas Tracker
            </a>.
          </p>
        </div>

        <div className="card-glow p-5 my-6">
          <h3 className="text-lg font-semibold mb-2 mt-0">📊 Check Liquidity</h3>
          <p className="text-[var(--foreground-muted)] mb-0">
            Before trading, check the liquidity pool size. For large trades, stick to major pairs
            (ETH/USDC, SOL/USDC) with deep liquidity to minimize price impact.
          </p>
        </div>

        <div className="card-glow p-5 my-6">
          <h3 className="text-lg font-semibold mb-2 mt-0">🎯 Use Limit Orders</h3>
          <p className="text-[var(--foreground-muted)] mb-0">
            Some DEXs (Jupiter, 1inch, dYdX) offer limit orders. Set your desired price and wait
            for the market to come to you — zero slippage.
          </p>
        </div>

        <h2 className="text-2xl font-bold mt-8 mb-4">Real Cost Example</h2>
        <p className="text-[var(--foreground-muted)]">
          Let&apos;s calculate the total cost of a $1,000 ETH → USDC swap:
        </p>

        <div className="overflow-x-auto my-6">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--border)]">
                <th className="text-left py-2">Cost Type</th>
                <th className="text-left py-2">Ethereum</th>
                <th className="text-left py-2">Arbitrum</th>
                <th className="text-left py-2">Solana</th>
              </tr>
            </thead>
            <tbody className="text-[var(--foreground-muted)]">
              <tr className="border-b border-[var(--border)]">
                <td className="py-2">Trading Fee (0.3%)</td>
                <td className="py-2">$3.00</td>
                <td className="py-2">$3.00</td>
                <td className="py-2">$0.00*</td>
              </tr>
              <tr className="border-b border-[var(--border)]">
                <td className="py-2">Gas Fee</td>
                <td className="py-2 text-[var(--danger)]">$15.00</td>
                <td className="py-2">$0.30</td>
                <td className="py-2 text-[var(--success)]">$0.01</td>
              </tr>
              <tr className="border-b border-[var(--border)]">
                <td className="py-2">Slippage (0.1%)</td>
                <td className="py-2">$1.00</td>
                <td className="py-2">$1.00</td>
                <td className="py-2">$1.00</td>
              </tr>
              <tr className="font-semibold">
                <td className="py-2">Total</td>
                <td className="py-2 text-[var(--danger)]">$19.00 (1.9%)</td>
                <td className="py-2">$4.30 (0.43%)</td>
                <td className="py-2 text-[var(--success)]">$1.01 (0.1%)</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-[var(--foreground-muted)]">
          * Jupiter charges 0% platform fee but routes through DEXs with their own fees (~0.25%)
        </p>
      </div>

      {/* CTA */}
      <div className="mt-12 p-6 card-glow text-center">
        <h2 className="text-xl font-bold mb-3">Find the Lowest Fee DEX</h2>
        <p className="text-[var(--foreground-muted)] mb-4">
          Compare fees across all major DEXs in our rankings.
        </p>
        <Link href="/best-dex" className="btn-primary">
          Compare DEXs
        </Link>
      </div>

      {/* Related guides */}
      <div className="mt-12 pt-8 border-t border-[var(--border)]">
        <h2 className="text-lg font-bold mb-4">Related Guides</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <Link href="/guides/how-to-use-dex" className="card-glow p-4 group">
            <div className="font-semibold group-hover:text-[var(--accent-primary)]">
              How to Use a DEX
            </div>
            <div className="text-sm text-[var(--foreground-muted)]">
              Beginner&apos;s guide to DEX trading
            </div>
          </Link>
          <Link href="/guides/dex-vs-cex" className="card-glow p-4 group">
            <div className="font-semibold group-hover:text-[var(--accent-primary)]">
              DEX vs CEX
            </div>
            <div className="text-sm text-[var(--foreground-muted)]">
              Compare exchange types
            </div>
          </Link>
        </div>
      </div>
    </article>
  );
}
