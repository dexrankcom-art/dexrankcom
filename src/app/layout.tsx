import type { Metadata } from "next";
import { Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://dexrank.com"),
  title: {
    default: "Best Decentralized Exchanges Ranked [2026] | DexRank",
    template: "%s | DexRank",
  },
  description:
    "Compare the best decentralized exchanges (DEX) in 2026. Unbiased rankings by volume, fees, and security. Find the perfect DEX for trading crypto.",
  keywords: [
    "best decentralized exchange",
    "best dex crypto",
    "top dex exchanges",
    "dex ranking",
    "uniswap",
    "pancakeswap",
    "jupiter",
    "hyperliquid",
  ],
  authors: [{ name: "DexRank" }],
  creator: "DexRank",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://dexrank.com",
    siteName: "DexRank",
    title: "Best Decentralized Exchanges Ranked [2026]",
    description:
      "Compare the best DEXs by volume, fees, and security. Updated daily.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "DexRank - Best DEX Comparison",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Decentralized Exchanges Ranked [2026]",
    description: "Compare the best DEXs by volume, fees, and security.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  if (theme) {
                    document.documentElement.setAttribute('data-theme', theme);
                  } else if (window.matchMedia('(prefers-color-scheme: light)').matches) {
                    document.documentElement.setAttribute('data-theme', 'light');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body
        className={`${outfit.variable} ${jetbrainsMono.variable} antialiased gradient-bg min-h-screen flex flex-col`}
      >
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
