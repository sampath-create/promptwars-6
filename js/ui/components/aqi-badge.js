/**
 * @file Render AQI Badge component with colorblind-safe triad (color + SVG icon + bold text).
 */

/**
 * Render AQI Badge HTML
 * @param {object} param0
 * @param {number} param0.aqi
 * @param {string} param0.category
 * @param {string} param0.color
 * @returns {string} HTML string
 */
export function renderAQIBadge({ aqi = 0, category = 'Good', color = '#1B5E20' }) {
  const badgeClass = category.toLowerCase().replace(/\s+/g, '-');
  
  // SVG icons for each category (accessible visual indicators)
  const icons = {
    'good': '🟢',
    'satisfactory': '🟡',
    'moderate': '🟠',
    'poor': '🔴',
    'very-poor': '🟣',
    'severe': '☠️'
  };

  const icon = icons[badgeClass] || '💨';

  return `
    <div class="aqi-badge aqi-badge--${badgeClass}" style="background-color: ${color};" role="status" aria-label="AQI ${aqi}, Category: ${category}">
      <span class="aqi-badge__icon" aria-hidden="true">${icon}</span>
      <span class="aqi-badge__value">${aqi}</span>
      <span class="aqi-badge__label"><strong>${category.toUpperCase()}</strong></span>
    </div>
  `;
}
