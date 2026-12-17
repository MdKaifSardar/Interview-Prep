// starter.ts
/**
 * Generic TTL cache: K = key type, V = value type.
 * `new TtlCache<string, number>()` only accepts string keys and number values.
 */
type entryType<V> = {
  value: V;
  expiresAt: number|null;
}
export class TtlCache<K = string, V = unknown> {
  // TODO: store entries, e.g. Map<K, { value: V; expiresAt: number | null }>

  private cache = new Map<K, {value: V, expiresAt: number|null}>();

  isExpired(entry: entryType<V>){ 
    return entry.expiresAt !== null && entry.expiresAt <= Date.now();
  }

  set(key: K, value: V, ttlMs?: number): void {
    // TODO
    if(ttlMs != null){
      this.cache.set(key, {value, expiresAt: Date.now()+ttlMs});
    }
    else{
      this.cache.set(key, {value, expiresAt: null});
    }
  }

  /** Returns the value, or null if missing/expired. */
  get(key: K): V | null {
    // TODO
    let entry = this.cache.get(key);
    if(!entry) return null;
    if(this.isExpired(entry)) {
      this.cache.delete(key);
      return null;
    }
    return entry.value; 
  }

  has(key: K): boolean {
    // TODO
    let entry = this.cache.get(key);
    if(!entry) return false;
    if(this.isExpired(entry)) {
      this.cache.delete(key);
      return false;
    }
    return true;
  }

  del(key: K): boolean {
    // TODO
    let entry = this.cache.get(key);
    if(!entry) return false;
    this.cache.delete(key);
    return true;
  }

  size(): number {
    // TODO
    let count=0;
    for(let [key, val] of this.cache){
      if(!val || this.isExpired(val)){
        this.cache.delete(key);
        continue;
      }
      count++;
    }
    return count;
  }
}
