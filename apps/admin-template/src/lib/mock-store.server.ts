/** Delay range standing in for a round trip to an ordinary server; it varies per call, as real responses do. */
const MIN_LATENCY_MS = 600;
const MAX_LATENCY_MS = 1500;

/** The stores by key. A feature adds its own with `declare module` so each key has one known type. */
export interface MockStores {
  /** Keeps the interface open for merging; a store is never registered under a symbol. */
  readonly [reserved: symbol]: never
}

declare global {
  var adminTemplateMockStores: Partial<MockStores> | undefined;
}

type StoreKey = Exclude<keyof MockStores, symbol>;

/**
 * The store registered under `key`, seeded on first use. It is held on `globalThis` so a dev-server reload of the
 * module that uses it keeps the changes made in the browser.
 */
export function getMockStore<Key extends StoreKey>(key: Key, seed: () => MockStores[Key]): MockStores[Key] {
  const stores = (globalThis.adminTemplateMockStores ??= {});
  const store = stores[key] ?? seed();
  stores[key] = store;
  return store;
}

export async function simulateLatency(): Promise<void> {
  const latencyMs = MIN_LATENCY_MS + Math.random() * (MAX_LATENCY_MS - MIN_LATENCY_MS);
  await new Promise<void>((resolve) => {
    setTimeout(resolve, latencyMs);
  });
}
