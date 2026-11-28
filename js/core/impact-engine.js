/**
 * @file Mathematical impact calculation engine.
 * Computes inhaled particulate dose, cigarette equivalence, and CO₂e abatement.
 * Pure functions — zero side effects.
 */

import { EMISSION_FACTORS, HEATING_FACTORS, CIGARETTE_EQUIVALENCE_UG } from '../config/constants.js';

/**
 * Calculate daily inhaled PM₂.₅ dose.
 * D = C × V_E × (t/60) × (1 - η)
 * @param {number} concentration - Ambient PM₂.₅ (µg/m³)
 * @param {number} ventilationRate - Minute ventilation rate (L/min)
 * @param {number} durationMinutes - Exposure duration (minutes)
 * @param {number} [filterEfficiency=0] - Filtration efficiency (0-1)
 * @returns {number} Inhaled dose in µg
 */
export function calcInhaledDose(concentration, ventilationRate, durationMinutes, filterEfficiency = 0) {
  const c = Math.max(0, Number(concentration) || 0);
  const ve = Math.max(0.1, Number(ventilationRate) || 6);
  const t = Math.max(0, Number(durationMinutes) || 0);
  const eta = Math.min(1, Math.max(0, Number(filterEfficiency) || 0));

  // V_E in L/min → m³/min (divide by 1000)
  const dose = c * (ve / 1000) * (t / 60) * (1 - eta) * 1000;
  return Math.round(dose * 100) / 100;
}

/**
 * Convert inhaled dose reduction to cigarette equivalence.
 * @param {number} doseReductionUg - Reduction in inhaled dose (µg/day)
 * @returns {number} Cigarettes avoided per day
 */
export function calcCigaretteEquivalence(doseReductionUg) {
  return Math.round((Number(doseReductionUg) / CIGARETTE_EQUIVALENCE_UG) * 100) / 100;
}

/**
 * Calculate weekly CO₂e abatement from commute mode change.
 * @param {number} distanceKm - One-way commute distance (km)
 * @param {string} fromMode - Current mode (key in EMISSION_FACTORS)
 * @param {string} toMode - Alternative mode (key in EMISSION_FACTORS)
 * @param {number} [workdays=5] - Workdays per week
 * @returns {number} Weekly CO₂e reduction (kg)
 */
export function calcCO2Abatement(distanceKm, fromMode, toMode, workdays = 5) {
  const d = Math.max(0, Number(distanceKm) || 0);
  const efFrom = EMISSION_FACTORS[fromMode] ?? 0;
  const efTo = EMISSION_FACTORS[toMode] ?? 0;
  const weekly = d * 2 * workdays * (efFrom - efTo);
  return Math.round(weekly * 100) / 100;
}

/**
 * Calculate heating CO₂e abatement (biomass → heat pump).
 * @param {number} hoursPerDay - Heating hours per day
 * @returns {number} Weekly CO₂e reduction (kg)
 */
export function calcHeatingAbatement(hoursPerDay) {
  const h = Math.max(0, Number(hoursPerDay) || 0);
  const weekly = h * 7 * (HEATING_FACTORS.biomass - HEATING_FACTORS.heatpump);
  return Math.round(weekly * 100) / 100;
}
