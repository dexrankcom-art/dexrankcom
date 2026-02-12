import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "DEX vs CEX - Complete Comparison Guide 2026",
  description:
    "Understand the key differences between decentralized exchanges (DEX) and centralized exchanges (CEX). Learn the pros and cons of each and when to use them.",
  openGraph: {
    title: "DEX vs CEX - Complete Comparison Guide 2026",
    description:
      "Understand the key differences between DEX and CEX exchanges.",
  },
};

export default function DexVsCexPage() {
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
          <li className="text-[var(--foreground)]">DEX vs CEX</li>
        </ol>
      </nav>

      {/* Header */}
      <header className="mb-12">
        <div className="flex items-center gap-3 mb-4">
          <span className="badge badge-chain">Beginner</span>
          <span className="text-sm text-[var(--foreground-muted)]">
            10 min read
          </span>
        </div>
        <h1 className="text-4xl font-bold mb-4">
          DEX vs CEX: Which Exchange Type is Right for You?
        </h1>
        <p className="text-xl text-[var(--foreground-muted)]">
          A comprehensive comparison of decentralized and centralized
          cryptocurrency exchanges to help you choose the best option.
        </p>
      </header>

      {/* Content */}
      <div className="prose prose-invert max-w-none">
        {/* Quick comparison table */}
        <div className="card-glow p-6 mb-8 overflow-x-auto">
          <h2 className="text-lg font-semibold mb-4 mt-0">⚡ Quick Comparison</h2>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--border)]">
                <th className="text-left py-2">Feature</th>
                <th className="text-left py-2 text-[var(--accent-primary)]">DEX</th>
                <th className="text-left py-2">CEX</th>
              </tr>
            </thead>
            <tbody className="text-[var(--foreground-muted)]">
              <tr className="border-b border-[var(--border)]">
                <td className="py-2">Custody</td>
                <td className="py-2 text-[var(--success)]">Self-custody ✓</td>
                <td className="py-2">Exchange holds funds</td>
              </tr>
              <tr className="border-b border-[var(--border)]">
                <td className="py-2">KYC Required</td>
                <td className="py-2 text-[var(--success)]">No ✓</td>
                <td className="py-2">Yes</td>
              </tr>
              <tr className="border-b border-[var(--border)]">
                <td className="py-2">Token Selection</td>
                <td className="py-2 text-[var(--success)]">Unlimited ✓</td>
                <td className="py-2">Limited listings</td>
              </tr>
              <tr className="border-b border-[var(--border)]">
                <td className="py-2">Trading Fees</td>
                <td className="py-2">0-0.3% + gas</td>
                <td className="py-2 text-[var(--success)]">0.1-0.5% ✓</td>
              </tr>
              <tr className="border-b border-[var(--border)]">
                <td className="py-2">Fiat On/Off Ramp</td>
                <td className="py-2">Limited</td>
                <td className="py-2 text-[var(--success)]">Yes ✓</td>
              </tr>
              <tr className="border-b border-[var(--border)]">
                <td className="py-2">Customer Support</td>
                <td className="py-2">Community only</td>
                <td className="py-2 text-[var(--success)]">Dedicated team ✓</td>
              </tr>
              <tr>
                <td className="py-2">Hack Risk</td>
                <td className="py-2 text-[var(--success)]">Smart contract ✓</td>
                <td className="py-2">Exchange holds funds</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-2xl font-bold mt-8 mb-4">
          What is a CEX (Centralized Exchange)?
        </h2>
        <p className="text-[var(--foreground-muted)]">
          A <strong className="text-[var(--foreground)]">centralized exchange (CEX)</strong> like
          Coinbase, Binance, or Kraken operates as an intermediary between buyers and sellers.
          When you use a CEX:
        </p>
        <ul className="text-[var(--foreground-muted)]">
          <li>You create an account and verify your identity (KYC)</li>
          <li>You deposit funds into the exchange&apos;s wallet</li>
          <li>The exchange matches your orders with other traders</li>
          <li>Your funds remain on the exchange until you withdraw</li>
        </ul>

        <h2 className="text-2xl font-bold mt-8 mb-4">
          What is a DEX (Decentralized Exchange)?
        </h2>
        <p className="text-[var(--foreground-muted)]">
          A <strong className="text-[var(--foreground)]">decentralized exchange (DEX)</strong> like
          Uniswap, Jupiter, or PancakeSwap operates without a central authority:
        </p>
        <ul className="text-[var(--foreground-muted)]">
          <li>No account creation or identity verification required</li>
          <li>You connect your own wallet and trade directly</li>
          <li>Smart contracts execute trades automatically</li>
          <li>Your funds never leave your wallet until the trade executes</li>
        </ul>

        <h2 className="text-2xl font-bold mt-8 mb-4">DEX Advantages</h2>
        
        <div className="card-glow p-5 my-6">
          <h3 className="text-lg font-semibold mb-3 text-[var(--success)] mt-0">
            ✓ Self-Custody
          </h3>
          <p className="text-[var(--foreground-muted)] mb-0">
            Your funds stay in your wallet until the moment of trade. This eliminates the risk
            of exchange hacks or insolvency (remember FTX?). &quot;Not your keys, not your coins&quot;
            applies perfectly here.
          </p>
        </div>

        <div className="card-glow p-5 my-6">
          <h3 className="text-lg font-semibold mb-3 text-[var(--success)] mt-0">
            ✓ Privacy
          </h3>
          <p className="text-[var(--foreground-muted)] mb-0">
            No KYC verification required. Simply connect your wallet and start trading. This
            is important for users who value privacy or live in regions with restrictive
            regulations.
          </p>
        </div>

        <div className="card-glow p-5 my-6">
          <h3 className="text-lg font-semibold mb-3 text-[var(--success)] mt-0">
            ✓ Token Access
          </h3>
          <p className="text-[var(--foreground-muted)] mb-0">
            Trade any token with a liquidity pool, not just exchange-listed assets. This
            gives you access to new projects, memecoins, and niche tokens before they hit
            centralized exchanges.
          </p>
        </div>

        <div className="card-glow p-5 my-6">
          <h3 className="text-lg font-semibold mb-3 text-[var(--success)] mt-0">
            ✓ Censorship Resistance
          </h3>
          <p className="text-[var(--foreground-muted)] mb-0">
            No central authority can freeze your funds, block your trades, or lock your account.
            The protocol runs on immutable smart contracts.
          </p>
        </div>

        <h2 className="text-2xl font-bold mt-8 mb-4">CEX Advantages</h2>

        <div className="card-glow p-5 my-6">
          <h3 className="text-lg font-semibold mb-3 text-[var(--accent-secondary)] mt-0">
            ✓ Fiat On/Off Ramps
          </h3>
          <p className="text-[var(--foreground-muted)] mb-0">
            Easily buy crypto with a bank account or credit card, and sell back to fiat. DEXs
            have limited fiat options, making CEXs the entry/exit point for most users.
          </p>
        </div>

        <div className="card-glow p-5 my-6">
          <h3 className="text-lg font-semibold mb-3 text-[var(--accent-secondary)] mt-0">
            ✓ Lower Fees (Sometimes)
          </h3>
          <p className="text-[var(--foreground-muted)] mb-0">
            CEXs often have lower trading fees, especially on high-volume pairs. On Ethereum
            mainnet, DEX gas fees can exceed CEX trading fees for small trades.
          </p>
        </div>

        <div className="card-glow p-5 my-6">
          <h3 className="text-lg font-semibold mb-3 text-[var(--accent-secondary)] mt-0">
            ✓ User Experience
          </h3>
          <p className="text-[var(--foreground-muted)] mb-0">
            CEXs have familiar interfaces similar to stock trading apps. No wallet setup,
            no gas management, no transaction signing. Great for beginners.
          </p>
        </div>

        <div className="card-glow p-5 my-6">
          <h3 className="text-lg font-semibold mb-3 text-[var(--accent-secondary)] mt-0">
            ✓ Customer Support
          </h3>
          <p className="text-[var(--foreground-muted)] mb-0">
            When things go wrong, you can contact customer support. With DEXs, you&apos;re on your
            own — no one can reverse a transaction or recover lost funds.
          </p>
        </div>

        <h2 className="text-2xl font-bold mt-8 mb-4">When to Use a DEX</h2>
        <ul className="text-[var(--foreground-muted)]">
          <li>
            <strong className="text-[var(--foreground)]">Trading new/niche tokens</strong> — DEXs
            list tokens immediately via liquidity pools
          </li>
          <li>
            <strong className="text-[var(--foreground)]">Privacy-focused trading</strong> — No KYC
            or account required
          </li>
          <li>
            <strong className="text-[var(--foreground)]">Long-term holding</strong> — Keep funds
            in your own wallet
          </li>
          <li>
            <strong className="text-[var(--foreground)]">DeFi activities</strong> — Swap before/
            after yield farming, lending, etc.
          </li>
          <li>
            <strong className="text-[var(--foreground)]">On L2s or Solana</strong> — Gas fees are
            minimal, making DEXs very competitive
          </li>
        </ul>

        <h2 className="text-2xl font-bold mt-8 mb-4">When to Use a CEX</h2>
        <ul className="text-[var(--foreground-muted)]">
          <li>
            <strong className="text-[var(--foreground)]">Buying with fiat</strong> — Bank transfers
            and credit cards are CEX strengths
          </li>
          <li>
            <strong className="text-[var(--foreground)]">High-frequency trading</strong> — Lower
            fees and faster execution
          </li>
          <li>
            <strong className="text-[var(--foreground)]">Just getting started</strong> — Simpler
            interface with customer support
          </li>
          <li>
            <strong className="text-[var(--foreground)]">Large positions</strong> — Better
            liquidity and lower slippage on major pairs
          </li>
          <li>
            <strong className="text-[var(--foreground)]">Cashing out to bank</strong> — Sell crypto
            and withdraw fiat
          </li>
        </ul>

        <h2 className="text-2xl font-bold mt-8 mb-4">The Verdict</h2>
        <div className="card-glow p-6 my-6">
          <p className="text-[var(--foreground-muted)] mb-0">
            <strong className="text-[var(--foreground)]">Most crypto users should use both.</strong>{" "}
            Use a CEX for fiat on/off ramps and major trades. Use a DEX for accessing new tokens,
            DeFi activities, and maintaining self-custody of long-term holdings. The two complement
            each other well.
          </p>
        </div>
      </div>

      {/* CTA */}
      <div className="mt-12 p-6 card-glow text-center">
        <h2 className="text-xl font-bold mb-3">Ready to Try a DEX?</h2>
        <p className="text-[var(--foreground-muted)] mb-4">
          Explore our top-rated decentralized exchanges.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/best-dex" className="btn-primary">
            Compare DEXs
          </Link>
          <Link href="/guides/how-to-use-dex" className="btn-secondary">
            Learn How to Use a DEX
          </Link>
        </div>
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
              Step-by-step beginner guide
            </div>
          </Link>
          <Link href="/guides/dex-fees-explained" className="card-glow p-4 group">
            <div className="font-semibold group-hover:text-[var(--accent-primary)]">
              DEX Fees Explained
            </div>
            <div className="text-sm text-[var(--foreground-muted)]">
              Understanding trading costs
            </div>
          </Link>
        </div>
      </div>
    </article>
  );
}
