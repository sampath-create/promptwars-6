/**
 * @file Impact Meter Component: Quantifies inhaled dose, cigarette equivalence & CO₂e savings.
 */

/**
 * Render Impact Meter Card
 * @param {object} impactData 
 * @returns {string}
 */
export function renderImpactMeter(impactData) {
  const { doseSavedUg = 45, cigarettesAvoided = 0.14, co2SavedKg = 2.1, mode = 'Metro' } = impactData;

  return `
    <div class="impact-meter" aria-label="Personal and Environmental Impact Scorecard">
      <div class="impact-meter__item">
        <div>
          <div class="impact-meter__label">Inhaled PM₂.₅ Dose Prevented</div>
          <div class="impact-meter__derivation">Formula: ΔC × Minute Ventilation × Time × Filtration Efficiency</div>
        </div>
        <div class="impact-meter__value">${doseSavedUg} µg/day</div>
      </div>

      <div class="impact-meter__item">
        <div>
          <div class="impact-meter__label">Berkeley Earth Cigarette Equivalence</div>
          <div class="impact-meter__derivation">Normalized against 330 µg inhaled PM₂.₅ equivalent to 1 cigarette</div>
        </div>
        <div class="impact-meter__value">${cigarettesAvoided} cigs/day</div>
      </div>

      <div class="impact-meter__item">
        <div>
          <div class="impact-meter__label">Weekly CO₂e Emissions Abated (${mode} vs Solo Car)</div>
          <div class="impact-meter__derivation">IPCC 2006 / DEFRA 2023 factor differential over 5 commute workdays</div>
        </div>
        <div class="impact-meter__value">${co2SavedKg} kg CO₂e/week</div>
      </div>
    </div>
  `;
}
