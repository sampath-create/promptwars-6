import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { generateRoutine } from '../../js/services/routine-service.js';

describe('Integration — Routine Service', () => {
  test('Generates complete 5-phase diurnal routine', () => {
    const routine = generateRoutine({ persona: 'healthy', baseAqi: 280, commuteKm: 12 });
    assert.equal(routine.length, 5);
    assert.ok(routine.some(r => r.time.includes('05:00')));
    assert.ok(routine.some(r => r.time.includes('12:00')));
  });

  test('Designates midday 12:00 - 15:30 as the safe solar dispersion window', () => {
    const routine = generateRoutine({ persona: 'healthy', baseAqi: 280, commuteKm: 10 });
    const midday = routine.find(r => r.time.includes('12:00'));
    assert.equal(midday.safe, true);
    assert.ok(midday.recommendation.includes('SAFEST WINDOW'));
  });

  test('Flags morning 05:00 - 08:30 as unsafe due to inversion trap', () => {
    const routine = generateRoutine({ persona: 'healthy', baseAqi: 250, commuteKm: 10 });
    const morning = routine.find(r => r.time.includes('05:00'));
    assert.equal(morning.safe, false);
    assert.ok(morning.recommendation.includes('STAY INDOORS'));
  });

  test('Adapts advice for high-risk asthmatic persona', () => {
    const routine = generateRoutine({ persona: 'asthmatic', baseAqi: 350, commuteKm: 8 });
    const night = routine.find(r => r.time.includes('20:00'));
    assert.ok(night.recommendation.includes('Asthmatic'));
  });

  test('Embeds custom commute distance into schedule item', () => {
    const routine = generateRoutine({ persona: 'commuter', baseAqi: 200, commuteKm: 25 });
    const commute = routine.find(r => r.activity.includes('Commute'));
    assert.ok(commute.activity.includes('25 km'));
  });
});
