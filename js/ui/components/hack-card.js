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
      <div style="display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; gap: 0.5rem;">
        <h3 class="hack-card__title" id="hack-${hack.title.toLowerCase().replace(/[^a-z0-9]/g, '-')}">${hack.title}</h3>
        <span class="hack-card__cadr">${hack.tag}</span>
      </div>
      <p>${hack.description}</p>
      <ol class="hack-card__steps">
        ${stepsList}
      </ol>
      <p style="margin-top: 0.5rem;"><small><strong>Estimated Cost:</strong> ${hack.cost}</small></p>
    </article>
  `;
}
