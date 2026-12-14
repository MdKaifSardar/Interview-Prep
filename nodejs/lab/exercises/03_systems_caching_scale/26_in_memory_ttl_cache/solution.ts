// solution.ts
type Entry<V> = { value: V; expiresAt: number | null };

export class TtlCache<K = string, V = unknown> {
  private store = new Map<K, Entry<V>>();

  set(key: K, value: V, ttlMs?: number): void {
    const expiresAt = ttlMs ? Date.now() + ttlMs : null;
    this.store.set(key, { value, expiresAt });
  }

  get(key: K): V | null {
    const entry = this.store.get(key);
    if (!entry) return null;

    if (entry.expiresAt && Date.now() > entry.expiresAt) {
      this.store.delete(key);
      return null;
    }

    return entry.value;
  }

  has(key: K): boolean {
    return this.get(key) !== null;
  }

  del(key: K): boolean {
    return this.store.delete(key);
  }

  size(): number {
    // Purge expired before returning count
    const now = Date.now();
    for (const [key, entry] of this.store) {
      if (entry.expiresAt && now > entry.expiresAt) {
        this.store.delete(key);
      }
    }
    return this.store.size;
  }
}
