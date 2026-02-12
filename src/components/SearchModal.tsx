"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import ProtocolLogo from "./ProtocolLogo";
import { dexData, chainData, DEX, Chain } from "@/lib/data";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type SearchResult = {
  type: "dex" | "chain" | "guide";
  item: DEX | Chain | { name: string; slug: string; description: string };
};

const guides = [
  { name: "How to Use a DEX", slug: "how-to-use-dex", description: "Beginner's guide to decentralized exchanges" },
  { name: "DEX vs CEX", slug: "dex-vs-cex", description: "Comparing centralized and decentralized exchanges" },
  { name: "DEX Fees Explained", slug: "dex-fees-explained", description: "Understanding trading fees on DEXs" },
  { name: "Best DEX 2026", slug: "", description: "Our top picks for decentralized exchanges" },
];

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      setQuery("");
      setResults([]);
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
      // Cmd/Ctrl + K to open search
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        if (!isOpen) {
          // This will be handled by parent
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const searchQuery = query.toLowerCase();
    const searchResults: SearchResult[] = [];

    // Search DEXs
    dexData.forEach((dex) => {
      if (
        dex.name.toLowerCase().includes(searchQuery) ||
        dex.chains.some((c) => c.toLowerCase().includes(searchQuery))
      ) {
        searchResults.push({ type: "dex", item: dex });
      }
    });

    // Search Chains
    chainData.forEach((chain) => {
      if (chain.name.toLowerCase().includes(searchQuery)) {
        searchResults.push({ type: "chain", item: chain });
      }
    });

    // Search Guides
    guides.forEach((guide) => {
      if (
        guide.name.toLowerCase().includes(searchQuery) ||
        guide.description.toLowerCase().includes(searchQuery)
      ) {
        searchResults.push({ type: "guide", item: guide });
      }
    });

    setResults(searchResults.slice(0, 10));
  }, [query]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100]">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative max-w-2xl mx-auto mt-20 mx-4">
        <div className="bg-[var(--background-secondary)] border border-[var(--border)] rounded-xl shadow-2xl overflow-hidden">
          {/* Search Input */}
          <div className="flex items-center gap-3 p-4 border-b border-[var(--border)]">
            <svg
              className="w-5 h-5 text-[var(--foreground-muted)]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search DEXs, chains, guides..."
              className="flex-1 bg-transparent text-[var(--foreground)] placeholder-[var(--foreground-muted)] outline-none text-lg"
            />
            <kbd className="hidden sm:inline-flex items-center gap-1 px-2 py-1 text-xs text-[var(--foreground-muted)] bg-[var(--background-tertiary)] border border-[var(--border)] rounded">
              ESC
            </kbd>
          </div>

          {/* Results */}
          <div className="max-h-[60vh] overflow-y-auto">
            {query && results.length === 0 && (
              <div className="p-8 text-center text-[var(--foreground-muted)]">
                No results found for &quot;{query}&quot;
              </div>
            )}

            {results.length > 0 && (
              <div className="p-2">
                {results.map((result, index) => {
                  if (result.type === "dex") {
                    const dex = result.item as DEX;
                    return (
                      <Link
                        key={`dex-${dex.id}`}
                        href={`/reviews/${dex.slug}`}
                        onClick={onClose}
                        className="flex items-center gap-3 p-3 rounded-lg hover:bg-[var(--background-tertiary)] transition-colors"
                      >
                        <ProtocolLogo src={dex.logo} name={dex.name} size="md" />
                        <div className="flex-1">
                          <div className="font-medium">{dex.name}</div>
                          <div className="text-sm text-[var(--foreground-muted)]">
                            {dex.chains.slice(0, 3).join(", ")}
                            {dex.chains.length > 3 && ` +${dex.chains.length - 3}`}
                          </div>
                        </div>
                        <span className="text-xs text-[var(--accent-primary)] bg-[var(--accent-primary)]/10 px-2 py-1 rounded">
                          DEX
                        </span>
                      </Link>
                    );
                  }

                  if (result.type === "chain") {
                    const chain = result.item as Chain;
                    return (
                      <Link
                        key={`chain-${chain.id}`}
                        href={`/chains/${chain.slug}`}
                        onClick={onClose}
                        className="flex items-center gap-3 p-3 rounded-lg hover:bg-[var(--background-tertiary)] transition-colors"
                      >
                        <ProtocolLogo src={chain.logo} name={chain.name} size="md" />
                        <div className="flex-1">
                          <div className="font-medium">{chain.name} DEXs</div>
                          <div className="text-sm text-[var(--foreground-muted)]">
                            {chain.dexCount} exchanges
                          </div>
                        </div>
                        <span className="text-xs text-[var(--accent-secondary)] bg-[var(--accent-secondary)]/10 px-2 py-1 rounded">
                          Chain
                        </span>
                      </Link>
                    );
                  }

                  if (result.type === "guide") {
                    const guide = result.item as { name: string; slug: string; description: string };
                    const href = guide.slug ? `/guides/${guide.slug}` : "/best-dex";
                    return (
                      <Link
                        key={`guide-${index}`}
                        href={href}
                        onClick={onClose}
                        className="flex items-center gap-3 p-3 rounded-lg hover:bg-[var(--background-tertiary)] transition-colors"
                      >
                        <span className="text-2xl">📚</span>
                        <div className="flex-1">
                          <div className="font-medium">{guide.name}</div>
                          <div className="text-sm text-[var(--foreground-muted)]">
                            {guide.description}
                          </div>
                        </div>
                        <span className="text-xs text-[var(--accent-tertiary)] bg-[var(--accent-tertiary)]/10 px-2 py-1 rounded">
                          Guide
                        </span>
                      </Link>
                    );
                  }

                  return null;
                })}
              </div>
            )}

            {/* Quick Links when empty */}
            {!query && (
              <div className="p-4">
                <div className="text-xs text-[var(--foreground-muted)] uppercase tracking-wide mb-3">
                  Popular searches
                </div>
                <div className="flex flex-wrap gap-2">
                  {["Uniswap", "Jupiter", "Solana", "Ethereum", "Best DEX"].map((term) => (
                    <button
                      key={term}
                      onClick={() => setQuery(term)}
                      className="px-3 py-1.5 text-sm bg-[var(--background-tertiary)] border border-[var(--border)] rounded-lg hover:border-[var(--accent-primary)] transition-colors"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="p-3 border-t border-[var(--border)] text-xs text-[var(--foreground-muted)] flex items-center justify-between">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1">
                <kbd className="px-1.5 py-0.5 bg-[var(--background-tertiary)] border border-[var(--border)] rounded text-[10px]">↑</kbd>
                <kbd className="px-1.5 py-0.5 bg-[var(--background-tertiary)] border border-[var(--border)] rounded text-[10px]">↓</kbd>
                Navigate
              </span>
              <span className="flex items-center gap-1">
                <kbd className="px-1.5 py-0.5 bg-[var(--background-tertiary)] border border-[var(--border)] rounded text-[10px]">↵</kbd>
                Open
              </span>
            </div>
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 bg-[var(--background-tertiary)] border border-[var(--border)] rounded text-[10px]">ESC</kbd>
              Close
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
