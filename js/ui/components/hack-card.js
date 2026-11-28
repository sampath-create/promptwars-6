/**
 * @file Hack Card component for DIY air cleaners and verified protocols.
 */

/**
 * Render Hack Card HTML
 * @param {object} hack 
 * @returns {string}
 */
export function renderHackCard(hack) {
  const stepsList = hack.steps.map(step => `<li>${step}</li>`).join('');
  return `
    <article class="hack-card" aria-labelledby="hack-${hack.title.toLowerCase().replace(/[^a-z0-9]/g, '-')}">
      <div class="hack-card__header">
        <h3 class="hack-card__title" id="hack-${hack.title.toLowerCase().replace(/[^a-z0-9]/g, '-')}">${hack.title}</h3>
        <span class="hack-card__cadr">${hack.tag}</span>
      </div>
      <p style="color: var(--color-text-secondary);">${hack.description}</p>
      <ol class="hack-card__steps">
        ${stepsList}
      </ol>
      <div class="hack-card__footer">
        <span>Implementation Cost</span>
        <span class="hack-card__cost">${hack.cost}</span>
      </div>
    </article>
  `;
}
