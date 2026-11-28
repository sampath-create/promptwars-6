import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { CPCB_BREAKPOINTS } from '../../js/config/constants.js';

describe('A11y & Contrast Verification — WCAG 2.1 AA + AAA', () => {
  // Helper to compute relative luminance
  function luminance(hex) {
    const rgb = hex.replace('#', '').match(/.{2}/g).map(x => parseInt(x, 16) / 255);
    const [r, g, b] = rgb.map(c => c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }

  // Calculate contrast ratio against white background (#FFFFFF) or white text (#FFFFFF)
  function contrastRatio(hex1, hex2 = '#FFFFFF') {
    const lum1 = luminance(hex1);
    const lum2 = luminance(hex2);
    const brightest = Math.max(lum1, lum2);
    const darkest = Math.min(lum1, lum2);
    return Math.round(((brightest + 0.05) / (darkest + 0.05)) * 10) / 10;
  }

  test('Body text color (#1A1A2E) on white passes WCAG AAA (≥ 7:1)', () => {
    const ratio = contrastRatio('#1A1A2E', '#FFFFFF');
    assert.ok(ratio >= 7.0, `Ratio ${ratio} should be >= 7.0`);
  });

  test('Good AQI badge background (#1B5E20) with white text passes AAA (≥ 7:1)', () => {
    const ratio = contrastRatio('#1B5E20', '#FFFFFF');
    assert.ok(ratio >= 7.0, `Ratio ${ratio} should be >= 7.0`);
  });

  test('Satisfactory AQI (#33691E) with white text passes AA (≥ 4.5:1)', () => {
    const ratio = contrastRatio('#33691E', '#FFFFFF');
    assert.ok(ratio >= 4.5, `Ratio ${ratio} should be >= 4.5`);
  });

  test('Moderate AQI (#945300) with white text passes AA (≥ 4.5:1)', () => {
    const ratio = contrastRatio('#945300', '#FFFFFF');
    assert.ok(ratio >= 4.5, `Ratio ${ratio} should be >= 4.5`);
  });

  test('Poor AQI (#990000) with white text passes AAA (≥ 7:1)', () => {
    const ratio = contrastRatio('#990000', '#FFFFFF');
    assert.ok(ratio >= 7.0, `Ratio ${ratio} should be >= 7.0`);
  });

  test('Very Poor AQI (#880E4F) with white text passes AAA (≥ 7:1)', () => {
    const ratio = contrastRatio('#880E4F', '#FFFFFF');
    assert.ok(ratio >= 7.0, `Ratio ${ratio} should be >= 7.0`);
  });

  test('Severe AQI (#4A148C) with white text passes AAA (≥ 7:1)', () => {
    const ratio = contrastRatio('#4A148C', '#FFFFFF');
    assert.ok(ratio >= 7.0, `Ratio ${ratio} should be >= 7.0`);
  });

  test('All 6 CPCB breakpoint colors have valid hex codes', () => {
    for (const bp of CPCB_BREAKPOINTS) {
      assert.match(bp.color, /^#[0-9A-Fa-f]{6}$/);
    }
  });

  test('Focus outline color (#1A56DB) meets 3:1 non-text contrast requirement', () => {
    const ratio = contrastRatio('#1A56DB', '#FFFFFF');
    assert.ok(ratio >= 3.0, `Focus ratio ${ratio} should be >= 3.0`);
  });
});
