import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Disclaimer",
  description:
    "DexRank disclaimer. Important information about the risks of cryptocurrency trading and the limitations of our DEX comparison content.",
};

export default function DisclaimerPage() {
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
          <li className="text-[var(--foreground)]">Disclaimer</li>
        </ol>
      </nav>

      <header className="mb-12">
        <h1 className="text-4xl font-bold mb-4">Disclaimer</h1>
        <p className="text-[var(--foreground-muted)]">
          Last updated: January 2026
        </p>
      </header>

      <div className="prose prose-invert max-w-none space-y-8">
        {/* Warning box */}
        <div className="card-glow p-6 bg-[var(--danger)]/10 border-[var(--danger)]/30">
          <h2 className="text-xl font-bold mb-3 text-[var(--danger)]">
            ⚠️ Important Risk Warning
          </h2>
          <p className="text-[var(--foreground)]">
            Cryptocurrency trading carries a high level of risk and may not be suitable
            for all investors. You could lose some or all of your invested capital.
            Never invest money you cannot afford to lose.
          </p>
        </div>

        <section>
          <h2 className="text-2xl font-bold mb-4">Not Financial Advice</h2>
          <p className="text-[var(--foreground-muted)]">
            The information provided on DexRank is for general informational and
            educational purposes only. It is not intended to be, and should not be
            construed as, financial advice, investment advice, trading advice, or any
            other type of advice.
          </p>
          <p className="text-[var(--foreground-muted)] mt-4">
            You should not make any investment decision based solely on the information
            provided on this website. Before making any investment decisions, you should:
          </p>
          <ul className="text-[var(--foreground-muted)] mt-4 space-y-2">
            <li>• Conduct your own research (DYOR)</li>
            <li>• Consider your own financial situation and risk tolerance</li>
            <li>• Consult with a qualified financial advisor</li>
            <li>• Understand the specific risks of cryptocurrency trading</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">No Guarantees</h2>
          <p className="text-[var(--foreground-muted)]">
            We make no representations or warranties of any kind, express or implied,
            about the completeness, accuracy, reliability, suitability, or availability
            of the information, products, services, or related graphics contained on
            this website.
          </p>
          <p className="text-[var(--foreground-muted)] mt-4">
            Any reliance you place on such information is strictly at your own risk.
            We will not be liable for any loss or damage arising from your use of this
            website.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">Cryptocurrency Risks</h2>
          <p className="text-[var(--foreground-muted)] mb-4">
            Cryptocurrency and decentralized finance (DeFi) involve significant risks:
          </p>
          
          <div className="grid gap-4">
            <div className="card-glow p-4">
              <h3 className="font-semibold mb-2">💸 Financial Risk</h3>
              <p className="text-sm text-[var(--foreground-muted)]">
                Cryptocurrency prices are highly volatile. You may lose some or all of
                your investment. Past performance is not indicative of future results.
              </p>
            </div>
            
            <div className="card-glow p-4">
              <h3 className="font-semibold mb-2">🔓 Smart Contract Risk</h3>
              <p className="text-sm text-[var(--foreground-muted)]">
                DEXs rely on smart contracts that may contain bugs or vulnerabilities.
                Even audited contracts can be exploited. Hacks and exploits have resulted
                in significant losses.
              </p>
            </div>
            
            <div className="card-glow p-4">
              <h3 className="font-semibold mb-2">⚖️ Regulatory Risk</h3>
              <p className="text-sm text-[var(--foreground-muted)]">
                Cryptocurrency regulations vary by jurisdiction and are constantly
                evolving. Regulatory changes could impact the availability or legality
                of certain services.
              </p>
            </div>
            
            <div className="card-glow p-4">
              <h3 className="font-semibold mb-2">🌊 Liquidity Risk</h3>
              <p className="text-sm text-[var(--foreground-muted)]">
                Some tokens may have low liquidity, resulting in high slippage or
                inability to exit positions. Impermanent loss can affect liquidity
                providers.
              </p>
            </div>
            
            <div className="card-glow p-4">
              <h3 className="font-semibold mb-2">🎭 Scam Risk</h3>
              <p className="text-sm text-[var(--foreground-muted)]">
                The cryptocurrency space contains scams, rug pulls, and fraudulent
                projects. Always verify contract addresses and do thorough research
                before trading.
              </p>
            </div>
            
            <div className="card-glow p-4">
              <h3 className="font-semibold mb-2">🔑 Custody Risk</h3>
              <p className="text-sm text-[var(--foreground-muted)]">
                With self-custody, you are responsible for securing your private keys.
                Lost keys mean lost funds with no recovery option.
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">Affiliate Relationships</h2>
          <p className="text-[var(--foreground-muted)]">
            DexRank participates in affiliate programs with some of the decentralized
            exchanges featured on our website. This means we may earn a commission when
            you click on certain links and sign up or trade on these platforms.
          </p>
          <p className="text-[var(--foreground-muted)] mt-4">
            While we strive to provide objective and unbiased information, you should
            be aware of these relationships. Our affiliate partnerships do not influence
            our rankings, which are based on publicly available data such as trading
            volume, fees, and features.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">Third-Party Content</h2>
          <p className="text-[var(--foreground-muted)]">
            Our website may contain links to external websites and references to
            third-party products and services. We do not control and are not responsible
            for the content, privacy policies, or practices of any third-party sites or
            services.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">Data Accuracy</h2>
          <p className="text-[var(--foreground-muted)]">
            We make reasonable efforts to ensure the accuracy of information on our
            website, including trading volumes, fees, and DEX features. However,
            cryptocurrency markets are dynamic and information can become outdated
            quickly. Always verify current information directly with the DEX before
            making trading decisions.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">Geographic Restrictions</h2>
          <p className="text-[var(--foreground-muted)]">
            Some decentralized exchanges may not be available or may be restricted in
            certain jurisdictions. It is your responsibility to ensure that your use of
            any DEX complies with the laws and regulations of your jurisdiction.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">Limitation of Liability</h2>
          <p className="text-[var(--foreground-muted)]">
            To the maximum extent permitted by applicable law, DexRank and its operators
            shall not be liable for any direct, indirect, incidental, consequential, or
            punitive damages arising from:
          </p>
          <ul className="text-[var(--foreground-muted)] mt-4 space-y-2">
            <li>• Your use of or reliance on information from this website</li>
            <li>• Any trading or investment decisions you make</li>
            <li>• Losses incurred through the use of any DEX</li>
            <li>• Technical issues, errors, or interruptions</li>
            <li>• Actions of third parties, including DEXs</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">Your Responsibility</h2>
          <p className="text-[var(--foreground-muted)]">
            By using this website, you acknowledge that:
          </p>
          <ul className="text-[var(--foreground-muted)] mt-4 space-y-2">
            <li>• You are solely responsible for your trading and investment decisions</li>
            <li>• You understand the risks involved in cryptocurrency trading</li>
            <li>• You will conduct your own research before using any DEX</li>
            <li>• You will not hold DexRank liable for any losses</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
          <p className="text-[var(--foreground-muted)]">
            If you have any questions about this disclaimer, please contact us at:
          </p>
          <p className="text-[var(--foreground-muted)] mt-2">
            Email:{" "}
            <a
              href="mailto:dexrank@gmail.com"
              className="text-[var(--accent-primary)] hover:underline"
            >
              dexrank@gmail.com
            </a>
          </p>
        </section>

        {/* Final warning */}
        <div className="card-glow p-6 bg-[var(--warning)]/10 border-[var(--warning)]/30 mt-8">
          <p className="text-[var(--foreground)] text-center font-medium">
            🚨 Remember: Only invest what you can afford to lose. Cryptocurrency trading
            is risky, and past performance does not guarantee future results.
          </p>
        </div>
      </div>
    </article>
  );
}
