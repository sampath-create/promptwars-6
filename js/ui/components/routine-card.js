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
      <td class="time-col"><strong>${item.time}</strong></td>
      <td><strong>${item.activity}</strong></td>
      <td>
        <span class="${item.safe ? 'time-safe' : 'time-danger'}">
          <span aria-hidden="true">${item.safe ? '✓' : '⚠️'}</span>
          ${item.safe ? 'SAFE WINDOW' : 'DANGER ZONE'}
        </span>
      </td>
      <td>${item.recommendation}</td>
    </tr>
  `).join('');

  return `
    <div class="routine-table-wrapper">
      <table class="routine-table" aria-label="24-Hour Low Emission Routine">
        <caption>Diurnal activity optimization adjusted for winter boundary layer collapse</caption>
        <thead>
          <tr>
            <th scope="col">Time Range</th>
            <th scope="col">Activity &amp; Mode</th>
            <th scope="col">Inversion Risk</th>
            <th scope="col">Actionable Recommendation</th>
          </tr>
        </thead>
        <tbody>
          ${rows}
        </tbody>
      </table>
    </div>
  `;
}
