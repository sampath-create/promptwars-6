/**
 * @file LRU Cache with TTL — zero dependencies, <1ms hit time.
 */

/**
 * In-memory LRU cache with time-to-live expiry.
 */
export class LRUCache {
  /** @type {Map<string, {value: *, timestamp: number}>} */
  #map;
  /** @type {number} */
  #ttl;
  /** @type {number} */
  #maxSize;

  /**
   * @param {number} [maxSize=100] - Maximum entries
   * @param {number} [ttlMs=600000] - Time-to-live in milliseconds (default 10 min)
   */
  constructor(maxSize = 100, ttlMs = 600000) {
    this.#map = new Map();
    this.#ttl = ttlMs;
    this.#maxSize = maxSize;
  }

  /**
   * Get a value from cache. Returns undefined if missing or expired.
   * @param {string} key
   * @returns {*|undefined}
   */
  get(key) {
    const entry = this.#map.get(key);
    if (!entry) return undefined;
    if (Date.now() - entry.timestamp > this.#ttl) {
      this.#map.delete(key);
      return undefined;
    }
    // Refresh position (LRU: move to end)
    this.#map.delete(key);
    this.#map.set(key, entry);
    return entry.value;
  }

  /**
   * Set a value in cache. Evicts LRU entry if at capacity.
   * @param {string} key
   * @param {*} value
   */
  set(key, value) {
    if (this.#map.has(key)) {
      this.#map.delete(key);
    } else if (this.#map.size >= this.#maxSize) {
      const firstKey = this.#map.keys().next().value;
      this.#map.delete(firstKey);
    }
    this.#map.set(key, { value, timestamp: Date.now() });
  }

  /**
   * Clear cache entries
   */
  clear() {
    this.#map.clear();
  }

  /**
   * Get current cache size
   */
  get size() {
    return this.#map.size;
  }
}
