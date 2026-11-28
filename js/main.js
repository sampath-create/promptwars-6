/**
 * @file Main application coordinator.
 */

import { fetchAQI } from './services/aqi-service.js';
import { generateRoutine } from './services/routine-service.js';
import { getIAQHacks } from './services/iaq-service.js';
import { getAIRecommendation } from './services/ai-assistant.js';
import { calcInhaledDose, calcCigaretteEquivalence, calcCO2Abatement } from './core/impact-engine.js';
import { PERSONAS } from './config/constants.js';
import { renderAQIBadge } from './ui/components/aqi-badge.js';
import { renderRoutineCard } from './ui/components/routine-card.js';
import { renderHackCard } from './ui/components/hack-card.js';
import { renderImpactMeter } from './ui/components/impact-meter.js';
import { setContent, switchTab } from './ui/renderer.js';

let currentAQIState = {
  city: 'Delhi',
  aqi: 280,
  category: 'Poor',
  color: '#B71C1C'
};

async function updateCityAQI(city) {
  const aqiStatus = document.getElementById('aqi-status');
  const smogAlert = document.getElementById('smog-alert');

  try {
    const data = await fetchAQI(city);
    currentAQIState = data;
    setContent(aqiStatus, renderAQIBadge(data));

    if (data.aqi >= 301) {
      smogAlert.classList.remove('alert--hidden');
      smogAlert.className = 'alert alert--severe';
      smogAlert.textContent = `⚠️ SEVERE SMOG ALERT: AQI is ${data.aqi} (${data.category}) in ${data.city}. Avoid outdoor activities and seal indoor air.`;
    } else {
      smogAlert.classList.add('alert--hidden');
    }
  } catch (_e) {
    setContent(aqiStatus, '<p>Unable to retrieve live AQI.</p>');
  }
}

function handleContextSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const city = form.city.value.trim() || 'Delhi';
  const personaKey = form.persona.value;
  const commuteKm = Number(form.commuteKm.value) || 10;
  const roomVolume = Number(form.roomVolume.value) || 40;

  updateCityAQI(city);

  // 1. Generate & render Routine
  const routine = generateRoutine({ persona: personaKey, baseAqi: currentAQIState.aqi, commuteKm });
  setContent(document.getElementById('routine-output'), renderRoutineCard(routine));

  // 2. Generate & render IAQ Hacks
  const hacks = getIAQHacks(roomVolume);
  const hacksHtml = hacks.map(h => renderHackCard(h)).join('');
  setContent(document.getElementById('iaq-output'), hacksHtml);

  // 3. Generate & render Impact Scorecard
  const persona = PERSONAS[personaKey] || PERSONAS.healthy;
  const rawDose = calcInhaledDose(currentAQIState.aqi, persona.ventilationRate, 120, 0);
  const protectedDose = calcInhaledDose(currentAQIState.aqi, persona.ventilationRate, 120, 0.95);
  const doseSavedUg = Math.round((rawDose - protectedDose) * 10) / 10;
  const cigarettesAvoided = calcCigaretteEquivalence(doseSavedUg);
  const co2SavedKg = calcCO2Abatement(commuteKm, 'car_petrol', 'metro');

  setContent(document.getElementById('impact-output'), renderImpactMeter({
    doseSavedUg,
    cigarettesAvoided,
    co2SavedKg,
    mode: 'Metro'
  }));
}

async function handleAIQuestion(e) {
  e.preventDefault();
  const input = document.getElementById('ai-input');
  const responseBox = document.getElementById('ai-response');
  const question = input.value.trim();

  if (!question) return;

  responseBox.textContent = 'Analyzing and generating guidance…';
  const answer = await getAIRecommendation(question, {
    city: currentAQIState.city,
    aqi: currentAQIState.aqi
  });

  responseBox.textContent = answer;
  input.value = '';
}

export function init() {
  // Bind form listeners
  const contextForm = document.getElementById('context-form');
  if (contextForm) contextForm.addEventListener('submit', handleContextSubmit);

  const aiForm = document.getElementById('ai-form');
  if (aiForm) aiForm.addEventListener('submit', handleAIQuestion);

  // Bind tab navigation
  const tablist = document.querySelector('[role="tablist"]');
  if (tablist) {
    tablist.addEventListener('click', (e) => {
      const tab = e.target.closest('[role="tab"]');
      if (!tab) return;
      const targetPanel = tab.getAttribute('aria-controls');
      switchTab(tab.id, targetPanel);
    });
  }

  // Initial load
  updateCityAQI('Delhi');
}

if (typeof window !== 'undefined') {
  window.addEventListener('DOMContentLoaded', init);
}
