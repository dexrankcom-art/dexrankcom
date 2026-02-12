import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us - DexRank",
  description:
    "Get in touch with the DexRank team. Contact us for questions, feedback, partnership inquiries, or DEX listing requests.",
  openGraph: {
    title: "Contact Us - DexRank",
    description:
      "Get in touch with the DexRank team. Contact us for questions, feedback, or partnership inquiries.",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
