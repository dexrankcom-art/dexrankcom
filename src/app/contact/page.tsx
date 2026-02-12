"use client";

import { useState } from "react";
import Link from "next/link";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "general",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    // Create mailto link with form data
    const subject = encodeURIComponent(
      `[DexRank ${formData.subject}] ${formData.name}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    
    // Open email client
    window.location.href = `mailto:dexrank@gmail.com?subject=${subject}&body=${body}`;
    
    setStatus("sent");
    
    // Reset form after a delay
    setTimeout(() => {
      setFormData({ name: "", email: "", subject: "general", message: "" });
      setStatus("idle");
    }, 3000);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb */}
      <nav className="text-sm mb-8">
        <ol className="flex items-center gap-2 text-[var(--foreground-muted)]">
          <li>
            <Link href="/" className="hover:text-[var(--foreground)]">
              Home
            </Link>
          </li>
          <li>/</li>
          <li className="text-[var(--foreground)]">Contact</li>
        </ol>
      </nav>

      {/* Header */}
      <header className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
        <p className="text-[var(--foreground-muted)]">
          Have questions, feedback, or partnership inquiries? We&apos;d love to hear
          from you.
        </p>
      </header>

      {/* Contact form */}
      <div className="card-glow p-6 md:p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name */}
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium mb-2"
            >
              Your Name
            </label>
            <input
              type="text"
              id="name"
              required
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="w-full px-4 py-3 bg-[var(--background-tertiary)] border border-[var(--border)] rounded-lg focus:outline-none focus:border-[var(--accent-primary)] transition-colors"
              placeholder="John Doe"
            />
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium mb-2"
            >
              Email Address
            </label>
            <input
              type="email"
              id="email"
              required
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className="w-full px-4 py-3 bg-[var(--background-tertiary)] border border-[var(--border)] rounded-lg focus:outline-none focus:border-[var(--accent-primary)] transition-colors"
              placeholder="you@example.com"
            />
          </div>

          {/* Subject */}
          <div>
            <label
              htmlFor="subject"
              className="block text-sm font-medium mb-2"
            >
              Subject
            </label>
            <select
              id="subject"
              value={formData.subject}
              onChange={(e) =>
                setFormData({ ...formData, subject: e.target.value })
              }
              className="w-full px-4 py-3 bg-[var(--background-tertiary)] border border-[var(--border)] rounded-lg focus:outline-none focus:border-[var(--accent-primary)] transition-colors"
            >
              <option value="general">General Inquiry</option>
              <option value="partnership">Partnership / Advertising</option>
              <option value="listing">DEX Listing Request</option>
              <option value="feedback">Feedback / Suggestion</option>
              <option value="bug">Bug Report</option>
            </select>
          </div>

          {/* Message */}
          <div>
            <label
              htmlFor="message"
              className="block text-sm font-medium mb-2"
            >
              Message
            </label>
            <textarea
              id="message"
              required
              rows={5}
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              className="w-full px-4 py-3 bg-[var(--background-tertiary)] border border-[var(--border)] rounded-lg focus:outline-none focus:border-[var(--accent-primary)] transition-colors resize-none"
              placeholder="How can we help you?"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={status === "sending"}
            className="w-full btn-primary py-3 justify-center text-base disabled:opacity-50"
          >
            {status === "sending" ? (
              "Opening email client..."
            ) : status === "sent" ? (
              "✓ Email client opened!"
            ) : (
              <>
                Send Message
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
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </>
            )}
          </button>
        </form>

        {/* Direct email option */}
        <div className="mt-8 pt-6 border-t border-[var(--border)] text-center">
          <p className="text-sm text-[var(--foreground-muted)] mb-3">
            Or email us directly:
          </p>
          <a
            href="mailto:dexrank@gmail.com"
            className="inline-flex items-center gap-2 text-[var(--accent-primary)] hover:underline font-medium"
          >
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
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
            dexrank@gmail.com
          </a>
        </div>
      </div>

      {/* Additional info */}
      <div className="mt-8 grid md:grid-cols-2 gap-4">
        <div className="card-glow p-5 text-center">
          <div className="text-2xl mb-2">🤝</div>
          <h3 className="font-semibold mb-1">Partnerships</h3>
          <p className="text-sm text-[var(--foreground-muted)]">
            Interested in advertising or collaboration? Let&apos;s talk.
          </p>
        </div>
        <div className="card-glow p-5 text-center">
          <div className="text-2xl mb-2">📝</div>
          <h3 className="font-semibold mb-1">DEX Listings</h3>
          <p className="text-sm text-[var(--foreground-muted)]">
            Want your DEX featured? Submit a listing request.
          </p>
        </div>
      </div>

      {/* Response time */}
      <p className="text-center text-sm text-[var(--foreground-muted)] mt-8">
        We typically respond within 24-48 hours.
      </p>
    </div>
  );
}
