/**
 * @file Routine Service: Schedule optimizer shifting activities away from inversion hours.
 */

import { PERSONAS } from '../config/constants.js';
import { isInversionZone } from '../core/aqi-calculator.js';

/**
 * Generate a personalized 24-hour routine adapting to winter smog and user persona.
 * @param {object} options
 * @param {string} options.persona - persona key
 * @param {number} options.baseAqi - ambient AQI
 * @param {number} [options.commuteKm=10]
 * @returns {Array<{time: string, activity: string, safe: boolean, recommendation: string}>}
 */
export function generateRoutine({ persona = 'healthy', baseAqi = 250, commuteKm = 10 } = {}) {
  const profile = PERSONAS[persona] || PERSONAS.healthy;
  const isHighRisk = profile.multiplier > 1.2 || baseAqi > 200;

  return [
    {
      time: '05:00 - 08:30',
      activity: 'Morning Exercise & Outdoor Tasks',
      safe: false,
      recommendation: isInversionZone(6)
        ? `STAY INDOORS. Peak thermal inversion traps particulate matter. Shift cardio indoors. ${isHighRisk ? 'Keep windows sealed with HEPA running.' : ''}`
        : 'Moderate conditions. Outdoor walking acceptable.'
    },
    {
      time: '08:30 - 09:30',
      activity: `Morning Commute (${commuteKm} km)`,
      safe: false,
      recommendation: 'Opt for Metro/Rail or sealed AC electric bus instead of solo two-wheeler/auto to reduce direct roadside inhalation.'
    },
    {
      time: '12:00 - 15:30',
      activity: 'Outdoor Errands & Safe Ventilation Window',
      safe: true,
      recommendation: 'SAFEST WINDOW: Solar heating disperses inversion layer. Ideal time for essential outdoor chores and brief cross-ventilation.'
    },
    {
      time: '17:30 - 19:00',
      activity: 'Evening Return Commute',
      safe: false,
      recommendation: 'Smog begins building up again as surface temperature drops. Wear an N95 respirator if walking or cycling.'
    },
    {
      time: '20:00 - 23:00',
      activity: 'Indoor Leisure & Sleep Preparation',
      safe: true,
      recommendation: `Run air purification (Corsi-Rosenthal or HEPA). High-efficiency filtration reduces overnight cumulative PM₂.₅ dose for ${profile.label}.`
    }
  ];
}
