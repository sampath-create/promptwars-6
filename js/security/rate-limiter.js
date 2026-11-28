/**
 * @file Sliding window rate limiter to prevent local DoS and API exhaustion.
 */

import { RATE_LIMIT } from '../config/constants.js';

export class RateLimiter {
  #timestamps = [];
  #maxRequests;
  #windowMs;

  /**
   * @param {number} [maxRequests=30] 
   * @param {number} [windowMs=60000] 
   */
  constructor(maxRequests = RATE_LIMIT.maxRequests, windowMs = RATE_LIMIT.windowMs) {
    this.#maxRequests = maxRequests;
    this.#windowMs = windowMs;
  }

  /**
   * Check if action is allowed under current rate limits.
   * @returns {{allowed: boolean, retryAfter: number}}
   */
  check() {
    const now = Date.now();
    this.#timestamps = this.#timestamps.filter(ts => now - ts < this.#windowMs);

    if (this.#timestamps.length >= this.#maxRequests) {
      const oldest = this.#timestamps[0];
      const retryAfter = Math.ceil((this.#windowMs - (now - oldest)) / 1000);
      return { allowed: false, retryAfter };
    }

    this.#timestamps.push(now);
    return { allowed: true, retryAfter: 0 };
  }

  /**
   * Reset the rate limiter window.
   */
  reset() {
    this.#timestamps = [];
  }
}
