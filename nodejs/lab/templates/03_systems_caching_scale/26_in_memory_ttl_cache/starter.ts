// starter.ts
/**
 * Generic TTL cache: K = key type, V = value type.
 * `new TtlCache<string, number>()` only accepts string keys and number values.
 */
export class TtlCache<K = string, V = unknown> {
  // TODO: store entries, e.g. Map<K, { value: V; expiresAt: number | null }>

  set(key: K, value: V, ttlMs?: number): void {
    // TODO
  }

  /** Returns the value, or null if missing/expired. */
  get(key: K): V | null {
    // TODO
    return null;
  }

  has(key: K): boolean {
    // TODO
    return false;
  }

  del(key: K): boolean {
    // TODO
    return false;
  }

  size(): number {
    // TODO
    return 0;
  }
}
