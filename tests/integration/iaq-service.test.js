import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { calcCADR, evaluateRoomIAQ, getIAQHacks } from '../../js/services/iaq-service.js';

describe('Integration — IAQ Service', () => {
  test('Calculates Corsi-Rosenthal Clean Air Delivery Rate (CADR)', () => {
    // 400 CFM * 0.95 = 380 CFM
    const { cadrCFM, cadrM3H } = calcCADR(400, 0.95);
    assert.equal(cadrCFM, 380);
    assert.equal(cadrM3H, 646); // 380 * 1.69901 ≈ 646
  });

  test('Evaluates room ACH requirements for 40 m³ bedroom', () => {
    const result = evaluateRoomIAQ(40, 4);
    assert.equal(result.requiredCADR, 160); // 40 * 4 = 160 m³/h
    assert.ok(result.actualCADR > result.requiredCADR);
    assert.ok(result.achieveACH >= 4);
  });

  test('Returns 3 comprehensive hacks including Corsi-Rosenthal and myth buster', () => {
    const hacks = getIAQHacks(45);
    assert.equal(hacks.length, 3);
    assert.ok(hacks[0].title.includes('Corsi-Rosenthal'));
    assert.ok(hacks[1].title.includes('Ventilation'));
    assert.ok(hacks[2].title.includes('Myth Buster'));
  });

  test('Myth buster clarifies houseplant particulate limitations', () => {
    const hacks = getIAQHacks(45);
    const myth = hacks.find(h => h.title.includes('Myth'));
    assert.ok(myth.description.includes('NOT filter PM₂.₅'));
  });
});
