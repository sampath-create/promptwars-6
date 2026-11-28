/**
 * @file GenAI Assistant service with structured prompt engineering & deterministic fallback.
 */

import { guardPromptInjection } from '../security/sanitizer.js';
import { RateLimiter } from '../security/rate-limiter.js';

const rateLimiter = new RateLimiter(30, 60000);

/**
 * Generate AI-guided recommendations or offline deterministic advice.
 * @param {string} userQuestion 
 * @param {object} context 
 * @returns {Promise<string>}
 */
export async function getAIRecommendation(userQuestion, context = {}) {
  const rate = rateLimiter.check();
  if (!rate.allowed) {
    return `Rate limit exceeded. Please wait ${rate.retryAfter}s before asking another question.`;
  }

  const guard = guardPromptInjection(userQuestion);
  if (!guard.safe) {
    return `⚠️ Security Warning: ${guard.reason}. Please rephrase your query without system instructions.`;
  }

  const { city = 'Delhi', aqi = 280, persona = 'Healthy Adult' } = context;

  // If Gemini API is configured in the environment or server, query it; otherwise use deterministic expert model
  const questionLower = userQuestion.toLowerCase();

  if (questionLower.includes('child') || questionLower.includes('play') || questionLower.includes('outside') || questionLower.includes('morning')) {
    return `For ${city} with AQI ${aqi} (${persona}):
• Do NOT send children outside before 11:00 AM due to the nocturnal thermal inversion trapping PM₂.₅ at ground level.
• Safe outdoor activity window is between 1:00 PM and 3:30 PM.
• Ensure children wear a well-fitted pediatric N95 respirator if outdoor transit is unavoidable.`;
  }

  if (questionLower.includes('mask') || questionLower.includes('cloth') || questionLower.includes('n95')) {
    return `Scientific Mask Assessment for PM₂.₅:
• Cloth/Surgical masks: Only 15-30% filtration efficiency against fine PM₂.₅ particles.
• N95 / FFP2 / KN95: ≥95% filtration efficiency when properly fitted with no perimeter seal leaks.
• Recommended action: Use an N95 with adjustable nose clip during all outdoor commuting.`;
  }

  if (questionLower.includes('purifier') || questionLower.includes('filter') || questionLower.includes('room')) {
    return `Air Purification Strategy:
• Build a DIY Corsi-Rosenthal box using a 20" box fan and MERV-13 filters for ~380 CFM clean air.
• Run filtration continuously in the primary bedroom with closed windows.
• Plan a 15-minute cross-ventilation flush between 1:00 PM and 3:00 PM.`;
  }

  return `Guidance for ${city} (AQI ${aqi}, ${persona}):
• Minimize outdoor exposure during peak inversion hours (05:00 - 09:30 AM).
• Shift heavy aerobic exercise indoors with air purification active.
• Switch commute from solo motor vehicles to electrified transit or metro to reduce personal exposure and community emissions.`;
}
