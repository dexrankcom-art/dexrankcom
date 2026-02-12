const ICON_BASE = "https://icons.llamao.fi/icons";

const protocolIcon = (slug: string) => `${ICON_BASE}/protocols/${slug}?w=64&h=64`;
const chainIcon = (slug: string) => `${ICON_BASE}/chains/rsz_${slug}?w=64&h=64`;

// Centralized DEX logo mapping (uses DefiLlama protocol slugs)
export const DEX_LOGOS: Record<string, string> = {
  uniswap: protocolIcon("uniswap"),
  pancakeswap: protocolIcon("pancakeswap"),
  jupiter: protocolIcon("jupiter"),
  hyperliquid: protocolIcon("hyperliquid"),
  gmx: protocolIcon("gmx"),
  dydx: protocolIcon("dydx"),
  raydium: protocolIcon("raydium"),
  curve: protocolIcon("curve"),
  aerodrome: protocolIcon("aerodrome"),
  "1inch": protocolIcon("1inch"),
  orca: protocolIcon("orca"),
  meteora: protocolIcon("meteora"),
  lifinity: protocolIcon("lifinity"),
  phoenix: protocolIcon("phoenix"),
  drift: protocolIcon("drift"),
  marinade: protocolIcon("marinade-finance"),
  sanctum: protocolIcon("sanctum"),
  "pump-fun": protocolIcon("pump-fun"),
  sushiswap: protocolIcon("sushiswap"),
  balancer: protocolIcon("balancer"),
  maverick: protocolIcon("maverick-protocol"),
  kyberswap: protocolIcon("kyberswap"),
  paraswap: protocolIcon("paraswap"),
  odos: protocolIcon("odos"),
  camelot: protocolIcon("camelot"),
  "trader-joe": protocolIcon("trader-joe"),
  vertex: protocolIcon("vertex-protocol"),
  "gains-network": protocolIcon("gains-network"),
  baseswap: protocolIcon("baseswap"),
  alienbase: protocolIcon("alienbase"),
  synthswap: protocolIcon("synthswap"),
  seamless: protocolIcon("seamless-protocol"),
  biswap: protocolIcon("biswap"),
  thena: protocolIcon("thena"),
  apeswap: protocolIcon("apeswap"),
  babydoge: protocolIcon("babydogeswap"),
  quickswap: protocolIcon("quickswap"),
  pangolin: protocolIcon("pangolin"),
  platypus: protocolIcon("platypus-finance"),
};

// Chain logo mapping (DefiLlama chain slugs)
export const CHAIN_LOGOS: Record<string, string> = {
  ethereum: chainIcon("ethereum"),
  solana: chainIcon("solana"),
  base: chainIcon("base"),
  arbitrum: chainIcon("arbitrum"),
  bsc: chainIcon("bsc"),
  polygon: chainIcon("polygon"),
  avalanche: chainIcon("avalanche"),
};

export function getDexLogoUrl(id: string): string | undefined {
  return DEX_LOGOS[id];
}

export function getChainLogoUrl(id: string): string | undefined {
  return CHAIN_LOGOS[id];
}
