/**
 * @file AeroShield — Configuration Constants
 * All values are frozen. No runtime mutation.
 */

/** CPCB (India) AQI breakpoints for PM2.5 */
export const CPCB_BREAKPOINTS = Object.freeze([
  { lo: 0,   hi: 30,  aqiLo: 0,   aqiHi: 50,   category: 'Good',         color: '#1B5E20' },
  { lo: 31,  hi: 60,  aqiLo: 51,  aqiHi: 100,  category: 'Satisfactory', color: '#33691E' },
  { lo: 61,  hi: 90,  aqiLo: 101, aqiHi: 200,  category: 'Moderate',     color: '#945300' },
  { lo: 91,  hi: 120, aqiLo: 201, aqiHi: 300,  category: 'Poor',         color: '#990000' },
  { lo: 121, hi: 250, aqiLo: 301, aqiHi: 400,  category: 'Very Poor',    color: '#880E4F' },
  { lo: 251, hi: 500, aqiLo: 401, aqiHi: 500,  category: 'Severe',       color: '#4A148C' },
]);

/** Family vulnerability personas with biological multipliers */
export const PERSONAS = Object.freeze({
  healthy:    { label: 'Healthy Adult',            multiplier: 1.0,  ventilationRate: 6,  description: 'Standard adult, no respiratory conditions' },
  infant:     { label: 'Infant / Young Child',     multiplier: 1.75, ventilationRate: 10, description: 'Developing lungs, higher breathing rate per kg' },
  asthmatic:  { label: 'Asthmatic / Respiratory',  multiplier: 1.85, ventilationRate: 8,  description: 'Hyper-reactive airways, PM₂.₅ triggers bronchospasm' },
  senior:     { label: 'Senior Citizen (65+)',     multiplier: 1.65, ventilationRate: 6,  description: 'Reduced lung elasticity, comorbid cardiovascular risk' },
  athlete:    { label: 'Athlete / High-Intensity', multiplier: 1.5,  ventilationRate: 15, description: 'Elevated minute ventilation during exercise' },
  commuter:   { label: 'Daily Commuter',           multiplier: 1.25, ventilationRate: 7,  description: 'Prolonged roadside exposure during peak traffic' },
});

/** Emission factors (kg CO₂e per km) — IPCC/DEFRA 2023 */
export const EMISSION_FACTORS = Object.freeze({
  car_petrol: 0.23,
  car_diesel: 0.27,
  metro:      0.02,
  cycling:    0.00,
  ebike:      0.01,
});

/** Heating emission factors (kg CO₂e per hour) */
export const HEATING_FACTORS = Object.freeze({
  biomass:    1.2,
  heatpump:   0.15,
  electric:   0.3,
  gas:        0.2,
});

/** Thermal inversion model parameters */
export const INVERSION_MODEL = Object.freeze({
  collapseHour: 5,    // Boundary layer collapses ~5 AM
  breakHour: 13.5,    // Solar heating breaks inversion ~1:30 PM
  minBoundaryLayer: 125,  // meters
  maxBoundaryLayer: 600,  // meters
});

/** Corsi-Rosenthal box parameters */
export const CORSI_ROSENTHAL = Object.freeze({
  fanCFM: 400,           // 20" box fan typical
  filterEfficiency: 0.95, // MERV-13
  targetACH: 4,          // Air changes per hour
});

/** Berkeley Earth cigarette equivalence: 330 µg PM₂.₅ inhaled ≈ 1 cigarette */
export const CIGARETTE_EQUIVALENCE_UG = 330;

/** Rate limiter config */
export const RATE_LIMIT = Object.freeze({
  maxRequests: 30,
  windowMs: 60000, // 1 minute
});
