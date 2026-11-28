import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { LRUCache } from '../../js/core/cache.js';

describe('Core Cache — LRU + TTL In-Memory Engine', () => {
  test('Sets and retrieves a value', () => {
    const cache = new LRUCache(10, 5000);
    cache.set('city_delhi', { aqi: 280 });
    assert.deepEqual(cache.get('city_delhi'), { aqi: 280 });
  });

  test('Returns undefined for nonexistent key', () => {
    const cache = new LRUCache(10, 5000);
    assert.equal(cache.get('missing'), undefined);
  });

  test('Expires items past TTL', async () => {
    const cache = new LRUCache(10, 50); // 50ms TTL
    cache.set('temp', 'value');
    assert.equal(cache.get('temp'), 'value');
    await new Promise(r => setTimeout(r, 60));
    assert.equal(cache.get('temp'), undefined);
  });

  test('Evicts least recently used item when capacity is exceeded', () => {
    const cache = new LRUCache(3, 10000);
    cache.set('a', 1);
    cache.set('b', 2);
    cache.set('c', 3);
    cache.set('d', 4); // should evict 'a'

    assert.equal(cache.get('a'), undefined);
    assert.equal(cache.get('b'), 2);
    assert.equal(cache.get('c'), 3);
    assert.equal(cache.get('d'), 4);
  });

  test('Accessing an item refreshes its LRU priority', () => {
    const cache = new LRUCache(3, 10000);
    cache.set('a', 1);
    cache.set('b', 2);
    cache.set('c', 3);
    
    // Access 'a' to make it recent
    cache.get('a');

    // Add 'd' -> should evict 'b' instead of 'a'
    cache.set('d', 4);

    assert.equal(cache.get('a'), 1);
    assert.equal(cache.get('b'), undefined);
  });

  test('Overwriting existing key does not duplicate size', () => {
    const cache = new LRUCache(5, 5000);
    cache.set('k', 10);
    cache.set('k', 20);
    assert.equal(cache.get('k'), 20);
    assert.equal(cache.size, 1);
  });

  test('Clear empties all records', () => {
    const cache = new LRUCache(5, 5000);
    cache.set('x', 1);
    cache.set('y', 2);
    cache.clear();
    assert.equal(cache.size, 0);
    assert.equal(cache.get('x'), undefined);
  });

  test('Handles non-string values including objects and arrays', () => {
    const cache = new LRUCache(5, 5000);
    cache.set('obj', { complex: [1, 2, 3] });
    assert.deepEqual(cache.get('obj'), { complex: [1, 2, 3] });
  });
});
