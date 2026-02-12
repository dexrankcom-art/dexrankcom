import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "DexRank terms of service. Read our terms and conditions for using our decentralized exchange comparison and review website.",
};

export default function TermsOfServicePage() {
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
          <li className="text-[var(--foreground)]">Terms of Service</li>
        </ol>
      </nav>

      <header className="mb-12">
        <h1 className="text-4xl font-bold mb-4">Terms of Service</h1>
        <p className="text-[var(--foreground-muted)]">
          Last updated: January 2026
        </p>
      </header>

      <div className="prose prose-invert max-w-none space-y-8">
        <section>
          <h2 className="text-2xl font-bold mb-4">Agreement to Terms</h2>
          <p className="text-[var(--foreground-muted)]">
            By accessing or using DexRank (dexrank.com), you agree to be bound by these
            Terms of Service. If you do not agree to these terms, please do not use our
            website.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">Description of Service</h2>
          <p className="text-[var(--foreground-muted)]">
            DexRank provides information, comparisons, reviews, and educational content
            about decentralized cryptocurrency exchanges (DEXs). Our service is for
            informational purposes only and should not be considered financial, investment,
            or trading advice.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">No Financial Advice</h2>
          <div className="card-glow p-4 bg-[var(--warning)]/10 border-[var(--warning)]/30 mb-4">
            <p className="text-[var(--foreground)] font-medium">
              ⚠️ Important: Nothing on this website constitutes financial advice.
            </p>
          </div>
          <p className="text-[var(--foreground-muted)]">
            The content on DexRank is for informational and educational purposes only.
            We are not financial advisors, and we do not provide personalized investment
            advice. Any decisions you make based on information from our website are
            your own responsibility. Always do your own research (DYOR) and consider
            consulting a qualified financial advisor before making investment decisions.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">Accuracy of Information</h2>
          <p className="text-[var(--foreground-muted)]">
            We strive to provide accurate and up-to-date information about decentralized
            exchanges. However, the cryptocurrency market is highly volatile and rapidly
            changing. We make no guarantees about the accuracy, completeness, or timeliness
            of information on our website. Trading volumes, fees, and other data may change
            without notice.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">Affiliate Disclosure</h2>
          <p className="text-[var(--foreground-muted)]">
            Some links on DexRank are affiliate links. This means we may earn a commission
            if you sign up or make transactions through these links, at no additional cost
            to you. Our affiliate relationships do not influence our rankings or reviews,
            which are based on objective criteria. We clearly disclose affiliate
            relationships where applicable.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">Third-Party Links</h2>
          <p className="text-[var(--foreground-muted)]">
            Our website contains links to third-party websites, including decentralized
            exchanges. We are not responsible for the content, privacy policies, or
            practices of these external sites. Accessing third-party websites is at your
            own risk. We encourage you to review the terms and privacy policies of any
            external sites you visit.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">Risks of Cryptocurrency Trading</h2>
          <p className="text-[var(--foreground-muted)] mb-4">
            Cryptocurrency trading involves significant risks, including but not limited to:
          </p>
          <ul className="text-[var(--foreground-muted)] space-y-2">
            <li>• Loss of some or all of your investment</li>
            <li>• High price volatility</li>
            <li>• Smart contract vulnerabilities and hacks</li>
            <li>• Regulatory changes</li>
            <li>• Liquidity risks</li>
            <li>• Impermanent loss when providing liquidity</li>
            <li>• Scams and fraudulent tokens</li>
          </ul>
          <p className="text-[var(--foreground-muted)] mt-4">
            Only trade with funds you can afford to lose. Past performance is not
            indicative of future results.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">Intellectual Property</h2>
          <p className="text-[var(--foreground-muted)]">
            All content on DexRank, including text, graphics, logos, and software, is the
            property of DexRank or its content suppliers and is protected by intellectual
            property laws. You may not reproduce, distribute, modify, or create derivative
            works without our prior written consent.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">User Conduct</h2>
          <p className="text-[var(--foreground-muted)] mb-4">
            When using our website, you agree not to:
          </p>
          <ul className="text-[var(--foreground-muted)] space-y-2">
            <li>• Use the site for any unlawful purpose</li>
            <li>• Attempt to gain unauthorized access to our systems</li>
            <li>• Interfere with the proper functioning of the website</li>
            <li>• Scrape or collect data without permission</li>
            <li>• Impersonate any person or entity</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">Limitation of Liability</h2>
          <p className="text-[var(--foreground-muted)]">
            To the fullest extent permitted by law, DexRank and its operators shall not
            be liable for any indirect, incidental, special, consequential, or punitive
            damages, including but not limited to loss of profits, data, or other
            intangible losses, resulting from your use of or inability to use our service,
            any content on the website, or any third-party services accessed through our
            website.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">Disclaimer of Warranties</h2>
          <p className="text-[var(--foreground-muted)]">
            Our service is provided &quot;as is&quot; and &quot;as available&quot; without warranties of any
            kind, either express or implied, including but not limited to implied
            warranties of merchantability, fitness for a particular purpose, and
            non-infringement. We do not warrant that the service will be uninterrupted,
            secure, or error-free.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">Indemnification</h2>
          <p className="text-[var(--foreground-muted)]">
            You agree to indemnify and hold harmless DexRank and its operators from any
            claims, damages, losses, or expenses (including legal fees) arising from your
            use of the website, violation of these terms, or infringement of any
            third-party rights.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">Changes to Terms</h2>
          <p className="text-[var(--foreground-muted)]">
            We reserve the right to modify these terms at any time. Changes will be
            effective immediately upon posting to the website. Your continued use of the
            website after changes constitutes acceptance of the modified terms.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">Governing Law</h2>
          <p className="text-[var(--foreground-muted)]">
            These terms shall be governed by and construed in accordance with applicable
            laws, without regard to conflict of law principles.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
          <p className="text-[var(--foreground-muted)]">
            If you have any questions about these Terms of Service, please contact us at:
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
      </div>
    </article>
  );
}
