/**
 * Maps DexRank slugs to DefiLlama protocol names
 * DefiLlama uses lowercase slugs, sometimes with different naming conventions
 *
 * Key patterns:
 * - Most DEXes use the same name: "uniswap" -> "uniswap"
 * - Some have suffixes: "pancakeswap" -> "pancakeswap" (or "pancakeswap-amm")
 * - Some have different names entirely
 *
 * To find a protocol's DefiLlama name:
 * 1. Check https://api.llama.fi/overview/dexs for volume data
 * 2. Check https://api.llama.fi/protocols for TVL data
 */

// Maps DexRank slug -> DefiLlama volume protocol name
export const volumeMapping: Record<string, string> = {
  // Top DEXes
  'uniswap': 'uniswap',
  'pancakeswap': 'pancakeswap',
  'jupiter': 'jupiter',
  'hyperliquid': 'hyperliquid',
  'gmx': 'gmx',
  'dydx': 'dydx',
  'raydium': 'raydium',
  'curve': 'curve',
  'aerodrome': 'aerodrome',
  '1inch': '1inch',

  // Solana DEXes
  'orca': 'orca',
  'meteora': 'meteora',
  'lifinity': 'lifinity',
  'phoenix': 'phoenix',
  'drift': 'drift',
  'marinade': 'marinade-finance',
  'sanctum': 'sanctum',
  'pump-fun': 'pump-fun',

  // Ethereum DEXes
  'sushiswap': 'sushiswap',
  'balancer': 'balancer',
  'maverick': 'maverick-protocol',
  'kyberswap': 'kyberswap',
  'paraswap': 'paraswap',
  'odos': 'odos',

  // Arbitrum DEXes
  'camelot': 'camelot',
  'trader-joe': 'trader-joe',
  'vertex': 'vertex-protocol',
  'gains-network': 'gains-network',

  // Base DEXes
  'baseswap': 'baseswap',
  'alienbase': 'alienbase',
  'synthswap': 'synthswap',
  'seamless': 'seamless-protocol',

  // BNB Chain DEXes
  'biswap': 'biswap',
  'thena': 'thena',
  'apeswap': 'apeswap',
  'babydoge': 'babydogeswap',

  // Polygon DEXes
  'quickswap': 'quickswap',

  // Avalanche DEXes
  'pangolin': 'pangolin',
  'platypus': 'platypus-finance',
};

// Maps DexRank slug -> DefiLlama TVL protocol slug
// Some protocols have different naming in the TVL API vs volume API
export const tvlMapping: Record<string, string> = {
  // Top DEXes
  'uniswap': 'uniswap',
  'pancakeswap': 'pancakeswap',
  'jupiter': 'jupiter',
  'hyperliquid': 'hyperliquid',
  'gmx': 'gmx',
  'dydx': 'dydx',
  'raydium': 'raydium',
  'curve': 'curve-dex',
  'aerodrome': 'aerodrome',
  '1inch': '1inch-network',

  // Solana DEXes
  'orca': 'orca',
  'meteora': 'meteora',
  'lifinity': 'lifinity',
  'phoenix': 'phoenix',
  'drift': 'drift',
  'marinade': 'marinade-finance',
  'sanctum': 'sanctum',
  'pump-fun': 'pump.fun',

  // Ethereum DEXes
  'sushiswap': 'sushiswap',
  'balancer': 'balancer',
  'maverick': 'maverick-protocol',
  'kyberswap': 'kyberswap',
  'paraswap': 'paraswap',
  'odos': 'odos',

  // Arbitrum DEXes
  'camelot': 'camelot',
  'trader-joe': 'trader-joe',
  'vertex': 'vertex-protocol',
  'gains-network': 'gains-network',

  // Base DEXes
  'baseswap': 'baseswap',
  'alienbase': 'alienbase',
  'synthswap': 'synthswap',
  'seamless': 'seamless-protocol',

  // BNB Chain DEXes
  'biswap': 'biswap',
  'thena': 'thena',
  'apeswap': 'apeswap',
  'babydoge': 'babydoge-swap',

  // Polygon DEXes
  'quickswap': 'quickswap-dex',

  // Avalanche DEXes
  'pangolin': 'pangolin',
  'platypus': 'platypus-finance',
};

// Maps DexRank slug -> DefiLlama derivatives/perps protocol name
// These are perpetual DEXes that use the /overview/derivatives endpoint
export const derivativesMapping: Record<string, string> = {
  'hyperliquid': 'Hyperliquid Perps',
  'gmx': 'GMX V2 Perps',  // GMX V2 is the active version
  'dydx': 'dYdX V4',       // dYdX V4 is the active version
  'drift': 'Drift Trade',
  'vertex': 'Vertex Perps',
  'gains-network': 'gTrade',
};

/**
 * Get DefiLlama volume protocol name from DexRank slug (spot DEXes)
 */
export function getVolumeProtocolName(dexSlug: string): string | undefined {
  return volumeMapping[dexSlug];
}

/**
 * Get DefiLlama derivatives protocol name from DexRank slug (perpetual DEXes)
 */
export function getDerivativesProtocolName(dexSlug: string): string | undefined {
  return derivativesMapping[dexSlug];
}

/**
 * Check if a DEX is a perpetual/derivatives DEX
 */
export function isDerivativesDex(dexSlug: string): boolean {
  return dexSlug in derivativesMapping;
}

/**
 * Get DefiLlama TVL protocol slug from DexRank slug
 */
export function getTvlProtocolSlug(dexSlug: string): string | undefined {
  return tvlMapping[dexSlug];
}
