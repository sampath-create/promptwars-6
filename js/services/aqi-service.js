/**
 * @file Air Quality Service: Open-Meteo fetching + Diurnal Inversion Model.
 */

import { LRUCache } from '../core/cache.js';
import { calculateAQI, isInversionZone } from '../core/aqi-calculator.js';
import { INVERSION_MODEL } from '../config/constants.js';

const cache = new LRUCache(100, 600000); // 10 min TTL

/**
 * Model diurnal thermal inversion based on hour of the day.
 * Returns multiplier for pollution concentration.
 * @param {number} hour (0-23)
 * @returns {{multiplier: number, boundaryLayer: number, isInversion: boolean}}
 */
export function modelInversion(hour) {
  const isInversion = isInversionZone(hour);
  if (isInversion) {
    // Nocturnal boundary layer collapses to 125-200m
    const progress = Math.abs(hour - 7) / 6.5; // Peak trap around 7 AM
    const boundaryLayer = Math.round(INVERSION_MODEL.minBoundaryLayer + progress * 150);
    const multiplier = Math.round((1.6 - progress * 0.4) * 100) / 100;
    return { multiplier, boundaryLayer, isInversion: true };
  }
  // Daytime solar breakdown allows boundary layer to expand
  const boundaryLayer = INVERSION_MODEL.maxBoundaryLayer;
  return { multiplier: 0.75, boundaryLayer, isInversion: false };
}

/**
 * Fetch Air Quality for a given city via Open-Meteo or deterministic fallback.
 * @param {string} city 
 * @returns {Promise<{city: string, pm25: number, aqi: number, category: string, color: string, hourly: Array}>}
 */
export async function fetchAQI(city = 'Delhi') {
  const cacheKey = `aqi_${city.toLowerCase().trim()}`;
  const cached = cache.get(cacheKey);
  if (cached) return cached;

  try {
    // 1. Geocoding
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;
    const geoRes = await fetch(geoUrl);
    if (!geoRes.ok) throw new Error('Geocoding failed');
    const geoData = await geoRes.json();
    if (!geoData.results || geoData.results.length === 0) throw new Error('City not found');
    const { latitude, longitude, name } = geoData.results[0];

    // 2. Fetch air quality
    const aqiUrl = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${latitude}&longitude=${longitude}&hourly=pm2_5,pm10&current=pm2_5`;
    const aqiRes = await fetch(aqiUrl);
    if (!aqiRes.ok) throw new Error('AQI fetch failed');
    const aqiData = await aqiRes.json();

    const currentPm25 = aqiData.current?.pm2_5 ?? 150;
    const { aqi, category, color } = calculateAQI(currentPm25, 'pm25');

    const result = {
      city: name,
      pm25: currentPm25,
      aqi,
      category,
      color,
      hourly: aqiData.hourly?.pm2_5?.slice(0, 24) || []
    };

    cache.set(cacheKey, result);
    return result;
  } catch (_err) {
    // Deterministic winter smog fallback if offline or network error
    const defaultPm25 = city.toLowerCase().includes('delhi') ? 285 : 120;
    const { aqi, category, color } = calculateAQI(defaultPm25, 'pm25');
    const fallback = {
      city: city || 'Delhi (Simulated)',
      pm25: defaultPm25,
      aqi,
      category,
      color,
      hourly: [210, 230, 250, 280, 310, 340, 350, 320, 270, 200, 150, 120, 100, 95, 90, 110, 140, 180, 220, 250, 270, 260, 240, 220]
    };
    cache.set(cacheKey, fallback);
    return fallback;
  }
}
