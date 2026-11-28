/**
 * @file Routine Card UI component — Accessible 24-hr schedule table.
 */

/**
 * Render routine table HTML
 * @param {Array<{time: string, activity: string, safe: boolean, recommendation: string}>} items 
 * @returns {string}
 */
export function renderRoutineCard(items = []) {
  if (!items.length) return '<p>No routine items generated.</p>';

  const rows = items.map(item => `
    <tr>
      <th scope="row">${item.time}</th>
      <td><strong>${item.activity}</strong></td>
      <td class="${item.safe ? 'time-safe' : 'time-danger'}">
        <span aria-hidden="true">${item.safe ? '✓' : '⚠️'}</span>
        ${item.safe ? 'SAFE WINDOW' : 'DANGER ZONE'}
      </td>
      <td>${item.recommendation}</td>
    </tr>
  `).join('');

  return `
    <table class="routine-table" aria-label="24-Hour Low Emission Routine">
      <caption>Optimized daily activities adjusted for winter thermal inversion</caption>
      <thead>
        <tr>
          <th scope="col">Time Range</th>
          <th scope="col">Activity</th>
          <th scope="col">Status</th>
          <th scope="col">Actionable Recommendation</th>
        </tr>
      </thead>
      <tbody>
        ${rows}
      </tbody>
    </table>
  `;
}
