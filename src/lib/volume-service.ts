import { DEX, dexData, formatVolume } from './data';
import { getAllDexVolumes, getAllDerivativesVolumes, getAllProtocolsTvl, DefiLlamaDexVolume, DefiLlamaProtocol } from './defillama';
import { volumeMapping, derivativesMapping, tvlMapping, isDerivativesDex } from './dex-mapping';

export interface EnhancedDEX extends DEX {
  liveData?: {
    volume7d?: number;
    volume30d?: number;
    tvl?: number;
    lastUpdated: Date;
  };
}

/**
 * Find volume data for a DEX from DefiLlama spot DEX response
 */
function findSpotVolumeData(
  dexSlug: string,
  protocols: DefiLlamaDexVolume[]
): DefiLlamaDexVolume | undefined {
  const defiLlamaName = volumeMapping[dexSlug];
  if (!defiLlamaName) return undefined;

  // Try exact match first (case-insensitive)
  return protocols.find(
    (p) => p.name.toLowerCase() === defiLlamaName.toLowerCase()
  );
}

/**
 * Find volume data for a perpetual DEX from DefiLlama derivatives response
 */
function findDerivativesVolumeData(
  dexSlug: string,
  protocols: DefiLlamaDexVolume[]
): DefiLlamaDexVolume | undefined {
  const defiLlamaName = derivativesMapping[dexSlug];
  if (!defiLlamaName) return undefined;

  // Try exact match first (case-insensitive)
  return protocols.find(
    (p) => p.name.toLowerCase() === defiLlamaName.toLowerCase()
  );
}

/**
 * Find TVL data for a DEX from DefiLlama protocols response
 */
function findTvlData(
  dexSlug: string,
  protocols: DefiLlamaProtocol[]
): DefiLlamaProtocol | undefined {
  const defiLlamaSlug = tvlMapping[dexSlug];
  if (!defiLlamaSlug) return undefined;

  // Match by slug (case-insensitive)
  return protocols.find(
    (p) => p.slug?.toLowerCase() === defiLlamaSlug.toLowerCase() ||
           p.name?.toLowerCase() === defiLlamaSlug.toLowerCase()
  );
}

/**
 * Merge static DEX data with live data from DefiLlama
 * Falls back to static data if API calls fail
 * Fetches from both spot DEX and derivatives (perps) endpoints
 */
export async function getEnhancedDexData(): Promise<EnhancedDEX[]> {
  // Fetch all APIs in parallel
  const [spotVolumeResponse, derivativesVolumeResponse, tvlProtocols] = await Promise.all([
    getAllDexVolumes(),
    getAllDerivativesVolumes(),
    getAllProtocolsTvl(),
  ]);

  const spotProtocols = spotVolumeResponse?.protocols ?? [];
  const derivativesProtocols = derivativesVolumeResponse?.protocols ?? [];
  const protocols = tvlProtocols ?? [];

  return dexData.map((dex) => {
    // Check if this is a perpetual DEX (use derivatives endpoint) or spot DEX
    let volumeData: DefiLlamaDexVolume | undefined;
    if (isDerivativesDex(dex.slug)) {
      volumeData = findDerivativesVolumeData(dex.slug, derivativesProtocols);
    } else {
      volumeData = findSpotVolumeData(dex.slug, spotProtocols);
    }

    const tvlData = findTvlData(dex.slug, protocols);

    // Get live values or fall back to static
    const liveVolume30d = volumeData?.total30d ?? null;
    const liveTvl = tvlData?.tvl ?? null;

    // Use live data if available, otherwise fall back to static
    const volume30d = liveVolume30d !== null && liveVolume30d > 0
      ? liveVolume30d
      : dex.volume30d;
    const tvl = liveTvl !== null && liveTvl > 0
      ? liveTvl
      : dex.tvl;

    return {
      ...dex,
      volume30d,
      volumeFormatted: formatVolume(volume30d),
      tvl,
      tvlFormatted: tvl ? formatVolume(tvl) : dex.tvlFormatted,
      liveData: (liveVolume30d !== null || liveTvl !== null) ? {
        volume7d: volumeData?.total7d ?? undefined,
        volume30d: liveVolume30d ?? undefined,
        tvl: liveTvl ?? undefined,
        lastUpdated: new Date(),
      } : undefined,
    };
  });
}

/**
 * Get enhanced data for a single DEX by slug
 */
export async function getEnhancedDexBySlug(slug: string): Promise<EnhancedDEX | undefined> {
  const allDexes = await getEnhancedDexData();
  return allDexes.find((dex) => dex.slug === slug);
}

/**
 * Get top DEXes sorted by live volume
 */
export async function getTopEnhancedDexes(limit: number = 5): Promise<EnhancedDEX[]> {
  const allDexes = await getEnhancedDexData();
  return [...allDexes]
    .sort((a, b) => b.volume30d - a.volume30d)
    .slice(0, limit);
}

/**
 * Get enhanced DEXes filtered by chain
 */
export async function getEnhancedDexesByChain(chainName: string): Promise<EnhancedDEX[]> {
  const allDexes = await getEnhancedDexData();
  return allDexes.filter((dex) =>
    dex.chains.some((c) => c.toLowerCase().includes(chainName.toLowerCase()))
  );
}
