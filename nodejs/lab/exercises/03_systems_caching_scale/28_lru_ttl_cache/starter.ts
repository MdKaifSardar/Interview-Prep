// starter.ts
/**
 * Bounded LRU + TTL cache, generic over key (K) and value (V).
 * Hint: a Map remembers insertion order — delete + re-set a key to mark it most-recently used.
 */
export class LruTtlCache<K = string, V = unknown> {
  constructor(maxSize: number) {
    // TODO: validate maxSize (RangeError if < 1 or not an integer)
  }

  set(key: K, value: V, ttlMs?: number): void {
    // TODO
  }

  /** Returns the value, or undefined if missing/expired. */
  get(key: K): V | undefined {
    // TODO
    return undefined;
  }

  has(key: K): boolean {
    // TODO
    return false;
  }

  size(): number {
    // TODO
    return 0;
  }
}
