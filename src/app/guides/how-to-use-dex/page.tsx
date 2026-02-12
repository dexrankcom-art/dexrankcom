import { Metadata } from "next";
import Link from "next/link";
import ProtocolLogo from "@/components/ProtocolLogo";
import { DEX_LOGOS } from "@/lib/dex-logos";

export const metadata: Metadata = {
  title: "How to Use a DEX - Complete Beginner's Guide 2026",
  description:
    "Learn how to use a decentralized exchange step by step. From setting up a wallet to making your first swap, this beginner guide covers everything you need to know.",
  openGraph: {
    title: "How to Use a DEX - Complete Beginner's Guide 2026",
    description: "Learn how to use a decentralized exchange step by step.",
  },
};

export default function HowToUseDexPage() {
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
          <li className="text-[var(--foreground)]">How to Use a DEX</li>
        </ol>
      </nav>

      {/* Header */}
      <header className="mb-12">
        <div className="flex items-center gap-3 mb-4">
          <span className="badge badge-chain">Beginner</span>
          <span className="text-sm text-[var(--foreground-muted)]">
            8 min read
          </span>
        </div>
        <h1 className="text-4xl font-bold mb-4">
          How to Use a DEX: Complete Beginner&apos;s Guide
        </h1>
        <p className="text-xl text-[var(--foreground-muted)]">
          Everything you need to know to make your first trade on a
          decentralized exchange, from wallet setup to executing swaps.
        </p>
      </header>

      {/* Content */}
      <div className="prose prose-invert max-w-none">
        <div className="card-glow p-6 mb-8">
          <h2 className="text-lg font-semibold mb-3 mt-0">📋 What You&apos;ll Learn</h2>
          <ul className="text-[var(--foreground-muted)] space-y-1 mb-0">
            <li>What a DEX is and how it differs from Coinbase/Binance</li>
            <li>How to set up a crypto wallet</li>
            <li>How to connect your wallet to a DEX</li>
            <li>How to execute your first swap</li>
            <li>Common mistakes to avoid</li>
          </ul>
        </div>

        <h2 className="text-2xl font-bold mt-8 mb-4">
          Step 1: Understand What a DEX Is
        </h2>
        <p className="text-[var(--foreground-muted)]">
          A <strong className="text-[var(--foreground)]">decentralized exchange (DEX)</strong> is
          a platform for trading cryptocurrencies without a central authority. Unlike Coinbase or
          Binance, a DEX:
        </p>
        <ul className="text-[var(--foreground-muted)]">
          <li>Never holds your funds — you trade directly from your wallet</li>
          <li>Doesn&apos;t require account creation or identity verification</li>
          <li>Operates via smart contracts on a blockchain</li>
          <li>Allows trading of any token with available liquidity</li>
        </ul>

        <h2 className="text-2xl font-bold mt-8 mb-4">
          Step 2: Set Up a Crypto Wallet
        </h2>
        <p className="text-[var(--foreground-muted)]">
          Before using a DEX, you need a self-custody wallet. Here are the most popular options:
        </p>

        <div className="grid md:grid-cols-2 gap-4 my-6">
          <div className="card-glow p-4">
            <h3 className="font-semibold mb-2">For Ethereum/L2s</h3>
            <ul className="text-sm text-[var(--foreground-muted)] space-y-1">
              <li>• MetaMask (browser extension)</li>
              <li>• Rainbow (mobile)</li>
              <li>• Rabby (browser extension)</li>
            </ul>
          </div>
          <div className="card-glow p-4">
            <h3 className="font-semibold mb-2">For Solana</h3>
            <ul className="text-sm text-[var(--foreground-muted)] space-y-1">
              <li>• Phantom (browser + mobile)</li>
              <li>• Solflare (browser + mobile)</li>
              <li>• Backpack (browser + mobile)</li>
            </ul>
          </div>
        </div>

        <div className="bg-[var(--warning)]/10 border border-[var(--warning)]/30 rounded-lg p-4 my-6">
          <p className="text-sm mb-0">
            <strong className="text-[var(--warning)]">⚠️ Important:</strong> Write down your seed
            phrase and store it safely offline. Anyone with your seed phrase can access your funds.
            Never share it with anyone or enter it on websites.
          </p>
        </div>

        <h2 className="text-2xl font-bold mt-8 mb-4">
          Step 3: Get Crypto in Your Wallet
        </h2>
        <p className="text-[var(--foreground-muted)]">
          You need cryptocurrency to trade and pay for transaction fees. Options include:
        </p>
        <ul className="text-[var(--foreground-muted)]">
          <li>
            <strong className="text-[var(--foreground)]">Buy directly:</strong> Many wallets
            (MetaMask, Phantom) let you buy crypto with a card
          </li>
          <li>
            <strong className="text-[var(--foreground)]">Transfer from exchange:</strong> Buy on
            Coinbase/Binance and withdraw to your wallet address
          </li>
          <li>
            <strong className="text-[var(--foreground)]">Receive from someone:</strong> Have
            someone send crypto to your wallet address
          </li>
        </ul>

        <h2 className="text-2xl font-bold mt-8 mb-4">
          Step 4: Connect to a DEX
        </h2>
        <p className="text-[var(--foreground-muted)]">
          Now you&apos;re ready to connect to a DEX. Let&apos;s use{" "}
          <Link href="/reviews/uniswap" className="text-[var(--accent-primary)]">
            Uniswap
          </Link>{" "}
          as an example:
        </p>
        <ol className="text-[var(--foreground-muted)]">
          <li>Go to <strong className="text-[var(--foreground)]">app.uniswap.org</strong></li>
          <li>Click &quot;Connect&quot; in the top right</li>
          <li>Select your wallet (MetaMask, etc.)</li>
          <li>Approve the connection in your wallet popup</li>
          <li>You&apos;re connected! Your wallet address appears in the corner</li>
        </ol>

        <h2 className="text-2xl font-bold mt-8 mb-4">
          Step 5: Make Your First Swap
        </h2>
        <p className="text-[var(--foreground-muted)]">
          With your wallet connected, you can now swap tokens:
        </p>
        <ol className="text-[var(--foreground-muted)]">
          <li>Select the token you want to <strong className="text-[var(--foreground)]">sell</strong> (e.g., ETH)</li>
          <li>Select the token you want to <strong className="text-[var(--foreground)]">buy</strong> (e.g., USDC)</li>
          <li>Enter the amount to swap</li>
          <li>Review the quote (check the exchange rate and fees)</li>
          <li>Click &quot;Swap&quot; and confirm in your wallet</li>
          <li>Wait for the transaction to confirm on the blockchain</li>
        </ol>

        <div className="bg-[var(--accent-primary)]/10 border border-[var(--accent-primary)]/30 rounded-lg p-4 my-6">
          <p className="text-sm mb-0">
            <strong className="text-[var(--accent-primary)]">💡 Tip:</strong> Start with a small
            amount to get comfortable with the process. You can always do larger trades once you
            understand how it works.
          </p>
        </div>

        <h2 className="text-2xl font-bold mt-8 mb-4">
          Common Mistakes to Avoid
        </h2>
        <ul className="text-[var(--foreground-muted)]">
          <li>
            <strong className="text-[var(--foreground)]">Forgetting gas fees:</strong> Always keep
            some native token (ETH, SOL) for transaction fees
          </li>
          <li>
            <strong className="text-[var(--foreground)]">Wrong network:</strong> Make sure your
            wallet is on the correct blockchain network
          </li>
          <li>
            <strong className="text-[var(--foreground)]">High slippage:</strong> For large trades,
            check the price impact before confirming
          </li>
          <li>
            <strong className="text-[var(--foreground)]">Fake tokens:</strong> Verify token
            contract addresses on official sources
          </li>
          <li>
            <strong className="text-[var(--foreground)]">Phishing sites:</strong> Always verify
            you&apos;re on the official DEX URL
          </li>
        </ul>

        <h2 className="text-2xl font-bold mt-8 mb-4">Next Steps</h2>
        <p className="text-[var(--foreground-muted)]">
          Congratulations! You&apos;ve learned the basics of using a DEX. Here are some next steps:
        </p>
        <ul className="text-[var(--foreground-muted)]">
          <li>
            <Link href="/guides/dex-fees-explained" className="text-[var(--accent-primary)]">
              Learn about DEX fees
            </Link>{" "}
            to minimize trading costs
          </li>
          <li>
            <Link href="/best-dex" className="text-[var(--accent-primary)]">
              Compare different DEXs
            </Link>{" "}
            to find the best one for your needs
          </li>
          <li>
            Explore chain-specific DEXs like{" "}
            <Link href="/reviews/jupiter" className="text-[var(--accent-primary)]">
              Jupiter on Solana
            </Link>
          </li>
        </ul>
      </div>

      {/* CTA */}
      <div className="mt-12 p-6 card-glow text-center">
        <h2 className="text-xl font-bold mb-3">Ready to Try a DEX?</h2>
        <p className="text-[var(--foreground-muted)] mb-4">
          Check out our top-rated decentralized exchanges and start trading today.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/reviews/uniswap" className="btn-primary inline-flex items-center gap-2">
            <ProtocolLogo src={DEX_LOGOS.uniswap} name="Uniswap" size="sm" />
            <span>Try Uniswap</span>
          </Link>
          <Link href="/reviews/jupiter" className="btn-secondary inline-flex items-center gap-2">
            <ProtocolLogo src={DEX_LOGOS.jupiter} name="Jupiter" size="sm" />
            <span>Try Jupiter</span>
          </Link>
        </div>
      </div>

      {/* Related guides */}
      <div className="mt-12 pt-8 border-t border-[var(--border)]">
        <h2 className="text-lg font-bold mb-4">Related Guides</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <Link href="/guides/dex-vs-cex" className="card-glow p-4 group">
            <div className="font-semibold group-hover:text-[var(--accent-primary)]">
              DEX vs CEX
            </div>
            <div className="text-sm text-[var(--foreground-muted)]">
              Compare decentralized and centralized exchanges
            </div>
          </Link>
          <Link href="/guides/dex-fees-explained" className="card-glow p-4 group">
            <div className="font-semibold group-hover:text-[var(--accent-primary)]">
              DEX Fees Explained
            </div>
            <div className="text-sm text-[var(--foreground-muted)]">
              Understand trading fees, gas, and slippage
            </div>
          </Link>
        </div>
      </div>
    </article>
  );
}
