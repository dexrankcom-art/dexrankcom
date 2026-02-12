import Link from "next/link";
import ProtocolLogo from "./ProtocolLogo";
import { Chain } from "@/lib/data";

interface ChainGridProps {
  chains: Chain[];
}

export default function ChainGrid({ chains }: ChainGridProps) {
  return (
    <div className="chain-grid">
      {chains.map((chain) => (
        <Link
          key={chain.id}
          href={`/chains/${chain.slug}`}
          className="chain-card group"
        >
          <div className="mb-2">
            <ProtocolLogo src={chain.logo} name={chain.name} size="lg" />
          </div>
          <div className="font-semibold group-hover:text-[var(--accent-primary)] transition-colors">
            {chain.name}
          </div>
          <div className="text-xs text-[var(--foreground-muted)] mt-1">
            {chain.dexCount} DEXs
          </div>
        </Link>
      ))}
    </div>
  );
}
