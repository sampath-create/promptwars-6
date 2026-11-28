/**
 * @file Indoor Air Quality (IAQ) Service: CADR, DIY Corsi-Rosenthal, and Ventilation Protocols.
 */

import { CORSI_ROSENTHAL } from '../config/constants.js';

/**
 * Calculate Clean Air Delivery Rate (CADR) for DIY box filters.
 * @param {number} [cfm=400] - Fan volumetric airflow in CFM
 * @param {number} [efficiency=0.95] - MERV-13 filter efficiency (0-1)
 * @returns {{cadrCFM: number, cadrM3H: number}}
 */
export function calcCADR(cfm = CORSI_ROSENTHAL.fanCFM, efficiency = CORSI_ROSENTHAL.filterEfficiency) {
  const cadrCFM = Math.round(cfm * efficiency);
  const cadrM3H = Math.round(cadrCFM * 1.69901); // 1 CFM = 1.69901 m³/h
  return { cadrCFM, cadrM3H };
}

/**
 * Determine required CADR and air change times for a room.
 * @param {number} roomVolumeM3 
 * @param {number} [targetACH=4] 
 * @returns {{requiredCADR: number, actualCADR: number, achieveACH: number, minutesPerAirChange: number}}
 */
export function evaluateRoomIAQ(roomVolumeM3, targetACH = CORSI_ROSENTHAL.targetACH) {
  const v = Math.max(10, Number(roomVolumeM3) || 40);
  const requiredCADR = Math.round(v * targetACH);
  const { cadrM3H } = calcCADR();
  const achieveACH = Math.round((cadrM3H / v) * 10) / 10;
  const minutesPerAirChange = Math.round((60 / achieveACH) * 10) / 10;

  return {
    requiredCADR,
    actualCADR: cadrM3H,
    achieveACH,
    minutesPerAirChange
  };
}

/**
 * Get curated, scientifically verified IAQ hacks and myth-busters.
 * @param {number} roomVolumeM3 
 * @returns {Array<{title: string, tag: string, description: string, steps: string[], cost: string}>}
 */
export function getIAQHacks(roomVolumeM3 = 40) {
  const { cadrCFM, cadrM3H } = calcCADR();
  const room = evaluateRoomIAQ(roomVolumeM3);

  return [
    {
      title: 'DIY Corsi-Rosenthal Air Purifier Box',
      tag: `CADR: ${cadrCFM} CFM (${cadrM3H} m³/h)`,
      description: `Outperforms commercial purifiers at 1/5th cost. Delivers ~${room.achieveACH} ACH for your ${roomVolumeM3} m³ room.`,
      steps: [
        'Obtain a standard 20" box fan and four 20x20x2" MERV-13 pleated HVAC filters.',
        'Tape the four filters together in a cube structure with airflow arrows pointing inward.',
        'Use cardboard for the bottom base and tape the fan facing upward on top.',
        'Seal all edge seams with duct tape to prevent air bypass.'
      ],
      cost: '₹3,000 - ₹4,500 ($40 - $55)'
    },
    {
      title: 'Strategic 4-ACH Ventilation Protocol',
      tag: 'Thermal Inversion Aligned',
      description: 'Exchange indoor CO₂ without saturating your home with particulate smog.',
      steps: [
        'Keep windows firmly closed during 05:00 - 10:00 (peak nocturnal inversion).',
        'Open opposite windows for 15 minutes between 13:00 - 15:00 when boundary layer is high.',
        'Immediately switch DIY air cleaner to maximum speed post-ventilation for 30 minutes.'
      ],
      cost: 'Free'
    },
    {
      title: 'Evidence-Based Myth Buster: Snake Plants vs Smog',
      tag: 'Scientific Fact Check',
      description: 'Popular houseplants do NOT filter PM₂.₅ particles.',
      steps: [
        'Houseplants only marginally absorb gaseous VOCs in sealed NASA chambers, not PM₂.₅ particulate matter.',
        'Rely on mechanical filtration (MERV-13 or HEPA) rather than botanical claims during smog emergencies.'
      ],
      cost: 'Saves money'
    }
  ];
}
