/**
 * @file Pure AQI calculation engine — CPCB (India) piecewise-linear interpolation.
 * Zero dependencies. Zero side effects. Deterministic.
 */

import { CPCB_BREAKPOINTS } from '../config/constants.js';

/**
 * Calculate AQI from pollutant concentration using CPCB breakpoints.
 * @param {number} concentration - Pollutant concentration (µg/m³ for PM2.5)
 * @param {string} [pollutant='pm25'] - Pollutant type (only pm25 supported)
 * @returns {{aqi: number, category: string, color: string}}
 */
export function calculateAQI(concentration, pollutant = 'pm25') {
  if (pollutant !== 'pm25') {
    // defaults or unsupported
  }
  const c = Math.max(0, Math.min(500, Number(concentration) || 0));

  for (const bp of CPCB_BREAKPOINTS) {
    if (c >= bp.lo && c <= bp.hi) {
      const aqi = Math.round(
        ((bp.aqiHi - bp.aqiLo) / (bp.hi - bp.lo)) * (c - bp.lo) + bp.aqiLo
      );
      return { aqi, category: bp.category, color: bp.color };
    }
  }

  // Fallback (for c >= 500 or boundary edge)
  return { aqi: 500, category: 'Severe', color: '#4A148C' };
}

/**
 * Get the AQI category name for a given AQI value.
 * @param {number} aqi - AQI value (0-500)
 * @returns {string} Category name
 */
export function getAQICategory(aqi) {
  if (aqi <= 50) return 'Good';
  if (aqi <= 100) return 'Satisfactory';
  if (aqi <= 200) return 'Moderate';
  if (aqi <= 300) return 'Poor';
  if (aqi <= 400) return 'Very Poor';
  return 'Severe';
}

/**
 * Determine if a time-of-day is in the "danger zone" (thermal inversion active).
 * @param {number} hour - Hour of day (0-23, can be fractional)
 * @returns {boolean} True if inversion is active (high pollution risk)
 */
export function isInversionZone(hour) {
  const { collapseHour, breakHour } = { collapseHour: 5, breakHour: 13.5 };
  return hour >= collapseHour && hour < breakHour;
}
