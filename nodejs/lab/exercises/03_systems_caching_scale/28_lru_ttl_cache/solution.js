class LruTtlCache {
  constructor(maxSize) {
    if (!Number.isInteger(maxSize) || maxSize < 1) {
      throw new RangeError('maxSize must be a positive integer');
    }
    this.maxSize = maxSize;
    this.cache = new Map();
  }

  _isExpired(entry) {
    return entry.expiresAt !== Infinity && Date.now() >= entry.expiresAt;
  }

  _purgeExpired() {
    for (const [k, entry] of this.cache) {
      if (this._isExpired(entry)) {
        this.cache.delete(k);
      }
    }
  }

  set(key, value, ttlMs) {
    const expiresAt = ttlMs != null ? Date.now() + ttlMs : Infinity;
    if (this.cache.has(key)) {
      this.cache.delete(key);
    }
    this.cache.set(key, { value, expiresAt });

    if (this.cache.size > this.maxSize) {
      this._purgeExpired();
      while (this.cache.size > this.maxSize) {
        const oldestKey = this.cache.keys().next().value;
        this.cache.delete(oldestKey);
      }
    }
  }

  get(key) {
    const entry = this.cache.get(key);
    if (!entry) return undefined;
    if (this._isExpired(entry)) {
      this.cache.delete(key);
      return undefined;
    }
    // Promote to most-recently used in O(1)
    this.cache.delete(key);
    this.cache.set(key, entry);
    return entry.value;
  }

  has(key) {
    const entry = this.cache.get(key);
    if (!entry) return false;
    if (this._isExpired(entry)) {
      this.cache.delete(key);
      return false;
    }
    return true;
  }

  size() {
    this._purgeExpired();
    return this.cache.size;
  }
}

module.exports = { LruTtlCache };
