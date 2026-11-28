import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { calculateAQI, getAQICategory, isInversionZone } from '../../js/core/aqi-calculator.js';

describe('AQI Calculator — CPCB Piecewise Linear Engine', () => {
  test('PM2.5 = 0 -> AQI 0 (Good lower boundary)', () => {
    const res = calculateAQI(0, 'pm25');
    assert.equal(res.aqi, 0);
    assert.equal(res.category, 'Good');
  });

  test('PM2.5 = 30 -> AQI 50 (Good upper boundary)', () => {
    const res = calculateAQI(30, 'pm25');
    assert.equal(res.aqi, 50);
    assert.equal(res.category, 'Good');
  });

  test('PM2.5 = 31 -> AQI 51 (Satisfactory lower boundary)', () => {
    const res = calculateAQI(31, 'pm25');
    assert.equal(res.aqi, 51);
    assert.equal(res.category, 'Satisfactory');
  });

  test('PM2.5 = 60 -> AQI 100 (Satisfactory upper boundary)', () => {
    const res = calculateAQI(60, 'pm25');
    assert.equal(res.aqi, 100);
    assert.equal(res.category, 'Satisfactory');
  });

  test('PM2.5 = 61 -> AQI 101 (Moderate lower boundary)', () => {
    const res = calculateAQI(61, 'pm25');
    assert.equal(res.aqi, 101);
    assert.equal(res.category, 'Moderate');
  });

  test('PM2.5 = 90 -> AQI 200 (Moderate upper boundary)', () => {
    const res = calculateAQI(90, 'pm25');
    assert.equal(res.aqi, 200);
    assert.equal(res.category, 'Moderate');
  });

  test('PM2.5 = 91 -> AQI 201 (Poor lower boundary)', () => {
    const res = calculateAQI(91, 'pm25');
    assert.equal(res.aqi, 201);
    assert.equal(res.category, 'Poor');
  });

  test('PM2.5 = 120 -> AQI 300 (Poor upper boundary)', () => {
    const res = calculateAQI(120, 'pm25');
    assert.equal(res.aqi, 300);
    assert.equal(res.category, 'Poor');
  });

  test('PM2.5 = 150 -> Interpolated Very Poor AQI', () => {
    const res = calculateAQI(150, 'pm25');
    assert.equal(res.aqi, 323);
    assert.equal(res.category, 'Very Poor');
  });

  test('PM2.5 = 500 -> AQI 500 (Severe)', () => {
    const res = calculateAQI(500, 'pm25');
    assert.equal(res.aqi, 500);
    assert.equal(res.category, 'Severe');
  });

  test('getAQICategory maps numeric thresholds accurately', () => {
    assert.equal(getAQICategory(45), 'Good');
    assert.equal(getAQICategory(75), 'Satisfactory');
    assert.equal(getAQICategory(150), 'Moderate');
    assert.equal(getAQICategory(250), 'Poor');
    assert.equal(getAQICategory(350), 'Very Poor');
    assert.equal(getAQICategory(450), 'Severe');
  });

  test('isInversionZone flags danger window between 05:00 and 13:30', () => {
    assert.equal(isInversionZone(4), false);
    assert.equal(isInversionZone(5), true);
    assert.equal(isInversionZone(7.5), true);
    assert.equal(isInversionZone(13), true);
    assert.equal(isInversionZone(14), false);
  });
});
