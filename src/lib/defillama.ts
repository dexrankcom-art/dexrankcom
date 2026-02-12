const BASE_URL = 'https://api.llama.fi';
const DEFILLAMA_DEX_URL = 'https://api.llama.fi/overview/dexs';
const DEFILLAMA_DERIVATIVES_URL = 'https://api.llama.fi/overview/derivatives';

/**
 * Simple in-memory cache to avoid redundant API calls during the same
 * server lifecycle (dev hot-reloads, multiple pages rendering at once).
 * Entries expire after CACHE_TTL_MS milliseconds.
 */
const CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes
const memoryCache = new Map<string, { data: unknown; ts: number }>();

function getCached<T>(key: string): T | undefined {
  const entry = memoryCache.get(key);
  if (entry && Date.now() - entry.ts < CACHE_TTL_MS) {
    return entry.data as T;
  }
  memoryCache.delete(key);
  return undefined;
}

function setCache(key: string, data: unknown): void {
  memoryCache.set(key, { data, ts: Date.now() });
}

/**
 * Fetch with automatic retry + exponential back-off for 429 rate-limits.
 */
async function fetchWithRetry(
  url: string,
  options?: RequestInit,
  retries = 3,
  baseDelay = 1000,
): Promise<Response> {
  for (let i = 0; i < retries; i++) {
    const res = await fetch(url, options);
    if (res.status === 429 && i < retries - 1) {
      const delay = baseDelay * Math.pow(2, i);
      await new Promise((r) => setTimeout(r, delay));
      continue;
    }
    return res;
  }
  // Should never reach here, but satisfy TS
  return fetch(url, options);
}

export interface DefiLlamaDexVolume {
  name: string;
  displayName?: string;
  total24h: number | null;
  total7d: number | null;
  total30d: number | null;
  totalAllTime?: number | null;
  change_1d?: number | null;
  change_7d?: number | null;
  change_1m?: number | null;
  chains?: string[];
  protocolType?: string;
  logo?: string;
  slug?: string;
}

export interface DefiLlamaDexResponse {
  protocols: DefiLlamaDexVolume[];
  total24h: number;
  total7d: number;
  change_1d: number;
  change_7d: number;
}

export interface DefiLlamaProtocol {
  id: string;
  name: string;
  slug: string;
  tvl: number;
  chainTvls?: Record<string, number>;
  change_1h?: number;
  change_1d?: number;
  change_7d?: number;
  category?: string;
  chains?: string[];
  logo?: string;
}

export interface DefiLlamaProtocolsResponse {
  protocols?: DefiLlamaProtocol[];
  // The API returns an array directly
}

/**
 * Fetches all DEX volumes from DefiLlama (spot DEXes)
 * Returns 24h, 7d, 30d volume for all DEXes
 */
export async function getAllDexVolumes(): Promise<DefiLlamaDexResponse | null> {
  const cached = getCached<DefiLlamaDexResponse>('dex-volumes');
  if (cached) return cached;

  try {
    const res = await fetchWithRetry(DEFILLAMA_DEX_URL, {
      next: { revalidate: 3600 }, // Cache for 1 hour
    });

    if (!res.ok) {
      console.error(`DefiLlama DEX API error: ${res.status}`);
      return null;
    }

    const data: DefiLlamaDexResponse = await res.json();
    setCache('dex-volumes', data);
    return data;
  } catch (error) {
    console.error('Failed to fetch DEX volumes from DefiLlama:', error);
    return null;
  }
}

/**
 * Fetches all derivatives/perpetual DEX volumes from DefiLlama
 * Returns 24h, 7d, 30d volume for perpetual DEXes like Hyperliquid, GMX, dYdX
 */
export async function getAllDerivativesVolumes(): Promise<DefiLlamaDexResponse | null> {
  const cached = getCached<DefiLlamaDexResponse>('derivatives-volumes');
  if (cached) return cached;

  try {
    const res = await fetchWithRetry(DEFILLAMA_DERIVATIVES_URL, {
      next: { revalidate: 3600 }, // Cache for 1 hour
    });

    if (!res.ok) {
      console.error(`DefiLlama Derivatives API error: ${res.status}`);
      return null;
    }

    const data: DefiLlamaDexResponse = await res.json();
    setCache('derivatives-volumes', data);
    return data;
  } catch (error) {
    console.error('Failed to fetch derivatives volumes from DefiLlama:', error);
    return null;
  }
}

/**
 * Fetches all protocols with TVL from DefiLlama
 */
export async function getAllProtocolsTvl(): Promise<DefiLlamaProtocol[] | null> {
  const cached = getCached<DefiLlamaProtocol[]>('protocols-tvl');
  if (cached) return cached;

  try {
    const res = await fetchWithRetry(`${BASE_URL}/protocols`, {
      next: { revalidate: 3600 }, // Cache for 1 hour
    });

    if (!res.ok) {
      console.error(`DefiLlama protocols API error: ${res.status}`);
      return null;
    }

    // API returns an array directly
    const data: DefiLlamaProtocol[] = await res.json();
    setCache('protocols-tvl', data);
    return data;
  } catch (error) {
    console.error('Failed to fetch protocols from DefiLlama:', error);
    return null;
  }
}

/**
 * Fetches TVL for a specific protocol
 */
export async function getProtocolTvl(protocolSlug: string): Promise<number | null> {
  try {
    const res = await fetch(`${BASE_URL}/tvl/${protocolSlug}`, {
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      return null;
    }

    const tvl = await res.json();
    return typeof tvl === 'number' ? tvl : null;
  } catch (error) {
    console.error(`Failed to fetch TVL for ${protocolSlug}:`, error);
    return null;
  }
}
