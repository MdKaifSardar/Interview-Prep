// starter.ts

import { number } from "zod/v4";

/**
 * Bounded LRU + TTL cache, generic over key (K) and value (V).
 * Hint: a Map remembers insertion order — delete + re-set a key to mark it most-recently used.
 */
type entryType<V> = {
  value: V;
  expiresAt: number | undefined;
}
export class LruTtlCache<K = string, V = unknown> {
  private cache = new Map<K, entryType<V>>();  
  private maxSize;

  private isExpired (entry: entryType<V>): boolean  {
    if(entry.expiresAt){
      return entry.expiresAt <= Date.now();
    }
    else{
      return false;
    }
  }
  constructor(maxSize: number) {
    // TODO: validate maxSize (RangeError if < 1 or not an integer)
    if(!Number.isInteger(maxSize)) {
      throw new TypeError("The maxSize must be a psoitive integer");
    }
    if(maxSize < 1){
      throw new RangeError("maxSize must be greater than 1");
    }
    this.maxSize = maxSize;
  }

  set(key: K, value: V, ttlMs?: number): void {
    // TODO
    if(this.size() == this.maxSize){
      const oldest = this.cache.keys().next().value;
      if(oldest != undefined){
        this.cache.delete(oldest);
      }
    }
    if(ttlMs != null){
      this.cache.set(key, {value, expiresAt: Date.now() + ttlMs});
    }
    else{
      this.cache.set(key, {value, expiresAt: undefined});
    }
  }

  /** Returns the value, or undefined if missing/expired. */
  get(key: K): V | undefined {
    // TODO
    let entry = this.cache.get(key); 
    if(!entry){
      return undefined;
    }
    if(this.isExpired(entry)){
      this.cache.delete(key);
      return undefined;
    }
    this.cache.delete(key);
    this.set(key, entry.value);
    return entry.value;
  }

  has(key: K): boolean {
    // TODO
    const entry = this.cache.get(key);
    if(!entry){
      return false;
    }
    if(this.isExpired(entry)){
      this.cache.delete(key);
      return false;
    }
    return true;
  }

  size(): number {
    // TODO
    let size = 0;
    for(const [key, entry] of this.cache){
      if(entry!=null && this.isExpired(entry)){
        this.cache.delete(key);
      }
      else{
        size++;
      }
    }
    return size;
  }
}
