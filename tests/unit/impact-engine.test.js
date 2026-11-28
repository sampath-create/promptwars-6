import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { calcInhaledDose, calcCigaretteEquivalence, calcCO2Abatement, calcHeatingAbatement } from '../../js/core/impact-engine.js';
import { PERSONAS } from '../../js/config/constants.js';

describe('Impact Engine — Dose, Carbon & Cigarette Equivalence', () => {
  test('Inhaled dose calculation without filtration', () => {
    // 200 µg/m³, 6 L/min, 120 min, 0 efficiency -> 200 * (6/1000) * 2 * 1 * 1000 = 2400 µg
    const dose = calcInhaledDose(200, 6, 120, 0);
    assert.equal(dose, 2400);
  });

  test('Inhaled dose calculation with 95% N95/MERV-13 filter', () => {
    // 2400 * (1 - 0.95) = 120 µg
    const dose = calcInhaledDose(200, 6, 120, 0.95);
    assert.equal(dose, 120);
  });

  test('Dose calculation adapts to infant ventilation rate', () => {
    const infant = PERSONAS.infant;
    const dose = calcInhaledDose(100, infant.ventilationRate, 60, 0);
    // 100 * (10/1000) * 1 * 1000 = 1000 µg
    assert.equal(dose, 1000);
  });

  test('Dose calculation adapts to athlete ventilation rate during workout', () => {
    const athlete = PERSONAS.athlete;
    const dose = calcInhaledDose(100, athlete.ventilationRate, 60, 0);
    // 100 * (15/1000) * 1 * 1000 = 1500 µg
    assert.equal(dose, 1500);
  });

  test('Berkeley Earth cigarette equivalence at 330 µg = 1 cigarette', () => {
    assert.equal(calcCigaretteEquivalence(330), 1);
    assert.equal(calcCigaretteEquivalence(660), 2);
    assert.equal(calcCigaretteEquivalence(165), 0.5);
  });

  test('CO₂e abatement: Petrol car vs Metro for 10km commute over 5 days', () => {
    // 10 km * 2 * 5 * (0.23 - 0.02) = 100 * 0.21 = 21 kg CO2e
    const saved = calcCO2Abatement(10, 'car_petrol', 'metro', 5);
    assert.equal(saved, 21);
  });

  test('CO₂e abatement: Diesel car vs Cycling', () => {
    // 15 km * 2 * 5 * (0.27 - 0.00) = 150 * 0.27 = 40.5 kg CO2e
    const saved = calcCO2Abatement(15, 'car_diesel', 'cycling', 5);
    assert.equal(saved, 40.5);
  });

  test('CO₂e abatement: Zero change when mode is identical', () => {
    const saved = calcCO2Abatement(10, 'metro', 'metro', 5);
    assert.equal(saved, 0);
  });

  test('Heating abatement: Biomass to Heat Pump', () => {
    // 4 hours/day * 7 * (1.2 - 0.15) = 28 * 1.05 = 29.4 kg CO2e
    const saved = calcHeatingAbatement(4);
    assert.equal(saved, 29.4);
  });

  test('Zero duration yields zero dose and zero emissions', () => {
    assert.equal(calcInhaledDose(200, 6, 0), 0);
    assert.equal(calcCO2Abatement(0, 'car_petrol', 'metro'), 0);
  });
});
