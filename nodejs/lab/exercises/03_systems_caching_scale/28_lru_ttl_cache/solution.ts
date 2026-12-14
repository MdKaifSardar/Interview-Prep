// solution.ts
type Entry<V> = { value: V; expiresAt: number };

export class LruTtlCache<K = string, V = unknown> {
  private readonly maxSize: number;
  private cache = new Map<K, Entry<V>>();

  constructor(maxSize: number) {
    if (!Number.isInteger(maxSize) || maxSize < 1) {
      throw new RangeError('maxSize must be a positive integer');
    }
    this.maxSize = maxSize;
  }

  private isExpired(entry: Entry<V>): boolean {
    return entry.expiresAt !== Infinity && Date.now() >= entry.expiresAt;
  }

  private purgeExpired(): void {
    for (const [k, entry] of this.cache) {
      if (this.isExpired(entry)) {
        this.cache.delete(k);
      }
    }
  }

  set(key: K, value: V, ttlMs?: number): void {
    const expiresAt = ttlMs != null ? Date.now() + ttlMs : Infinity;
    if (this.cache.has(key)) {
      this.cache.delete(key);
    }
    this.cache.set(key, { value, expiresAt });

    if (this.cache.size > this.maxSize) {
      this.purgeExpired();
      while (this.cache.size > this.maxSize) {
        // keys() iterates oldest-first; .value is K | undefined when the map is empty
        const oldestKey = this.cache.keys().next().value;
        if (oldestKey === undefined) break;
        this.cache.delete(oldestKey);
      }
    }
  }

  get(key: K): V | undefined {
    const entry = this.cache.get(key);
    if (!entry) return undefined;
    if (this.isExpired(entry)) {
      this.cache.delete(key);
      return undefined;
    }
    // Promote to most-recently used in O(1)
    this.cache.delete(key);
    this.cache.set(key, entry);
    return entry.value;
  }

  has(key: K): boolean {
    const entry = this.cache.get(key);
    if (!entry) return false;
    if (this.isExpired(entry)) {
      this.cache.delete(key);
      return false;
    }
    return true;
  }

  size(): number {
    this.purgeExpired();
    return this.cache.size;
  }
}
