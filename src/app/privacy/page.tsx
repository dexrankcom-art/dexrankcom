import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "DexRank privacy policy. Learn how we collect, use, and protect your information when you use our decentralized exchange comparison website.",
};

export default function PrivacyPolicyPage() {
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
          <li className="text-[var(--foreground)]">Privacy Policy</li>
        </ol>
      </nav>

      <header className="mb-12">
        <h1 className="text-4xl font-bold mb-4">Privacy Policy</h1>
        <p className="text-[var(--foreground-muted)]">
          Last updated: January 2026
        </p>
      </header>

      <div className="prose prose-invert max-w-none space-y-8">
        <section>
          <h2 className="text-2xl font-bold mb-4">Introduction</h2>
          <p className="text-[var(--foreground-muted)]">
            DexRank (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) respects your privacy and is committed
            to protecting your personal data. This privacy policy explains how we collect,
            use, and safeguard your information when you visit our website dexrank.com.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">Information We Collect</h2>
          <p className="text-[var(--foreground-muted)] mb-4">
            We collect minimal information to provide and improve our services:
          </p>
          <ul className="text-[var(--foreground-muted)] space-y-2">
            <li>
              <strong className="text-[var(--foreground)]">Usage Data:</strong> We automatically
              collect certain information when you visit our website, including your IP address,
              browser type, pages visited, time spent on pages, and referring website.
            </li>
            <li>
              <strong className="text-[var(--foreground)]">Cookies:</strong> We use cookies and
              similar tracking technologies to enhance your experience, analyze site traffic,
              and remember your preferences (such as dark/light mode).
            </li>
            <li>
              <strong className="text-[var(--foreground)]">Contact Information:</strong> If you
              contact us via email, we collect your email address and any information you
              choose to provide in your message.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">How We Use Your Information</h2>
          <p className="text-[var(--foreground-muted)] mb-4">
            We use the information we collect to:
          </p>
          <ul className="text-[var(--foreground-muted)] space-y-2">
            <li>• Provide, maintain, and improve our website</li>
            <li>• Analyze usage patterns to enhance user experience</li>
            <li>• Respond to your inquiries and provide customer support</li>
            <li>• Send you updates about our services (if you opt in)</li>
            <li>• Detect and prevent fraud or abuse</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">Third-Party Services</h2>
          <p className="text-[var(--foreground-muted)] mb-4">
            We may use third-party services that collect information:
          </p>
          <ul className="text-[var(--foreground-muted)] space-y-2">
            <li>
              <strong className="text-[var(--foreground)]">Analytics:</strong> We use analytics
              services (such as Google Analytics) to understand how visitors use our site.
              These services may collect your IP address and usage data.
            </li>
            <li>
              <strong className="text-[var(--foreground)]">Affiliate Links:</strong> When you
              click on affiliate links to decentralized exchanges, those platforms have their
              own privacy policies governing your data.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">Cookies</h2>
          <p className="text-[var(--foreground-muted)] mb-4">
            We use the following types of cookies:
          </p>
          <ul className="text-[var(--foreground-muted)] space-y-2">
            <li>
              <strong className="text-[var(--foreground)]">Essential Cookies:</strong> Required
              for the website to function properly (e.g., theme preference).
            </li>
            <li>
              <strong className="text-[var(--foreground)]">Analytics Cookies:</strong> Help us
              understand how visitors interact with our website.
            </li>
          </ul>
          <p className="text-[var(--foreground-muted)] mt-4">
            You can control cookies through your browser settings. Disabling cookies may
            affect some website functionality.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">Data Security</h2>
          <p className="text-[var(--foreground-muted)]">
            We implement appropriate security measures to protect your information. However,
            no method of transmission over the internet is 100% secure. We cannot guarantee
            absolute security of your data.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">Your Rights</h2>
          <p className="text-[var(--foreground-muted)] mb-4">
            Depending on your location, you may have the following rights:
          </p>
          <ul className="text-[var(--foreground-muted)] space-y-2">
            <li>• Access the personal data we hold about you</li>
            <li>• Request correction of inaccurate data</li>
            <li>• Request deletion of your data</li>
            <li>• Object to processing of your data</li>
            <li>• Request data portability</li>
          </ul>
          <p className="text-[var(--foreground-muted)] mt-4">
            To exercise these rights, please contact us at{" "}
            <a
              href="mailto:dexrank@gmail.com"
              className="text-[var(--accent-primary)] hover:underline"
            >
              dexrank@gmail.com
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">Children&apos;s Privacy</h2>
          <p className="text-[var(--foreground-muted)]">
            Our website is not intended for children under 18 years of age. We do not
            knowingly collect personal information from children. If you believe we have
            collected information from a child, please contact us immediately.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">Changes to This Policy</h2>
          <p className="text-[var(--foreground-muted)]">
            We may update this privacy policy from time to time. We will notify you of any
            changes by posting the new policy on this page and updating the &quot;Last updated&quot;
            date. We encourage you to review this policy periodically.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
          <p className="text-[var(--foreground-muted)]">
            If you have any questions about this privacy policy, please contact us at:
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
