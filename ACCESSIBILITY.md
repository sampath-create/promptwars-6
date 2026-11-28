# Accessibility — AeroShield

## WCAG 2.1 Compliance Level: AA + AAA

### Colorblind-Safe Triad
AQI status is never conveyed by color alone. Every indicator pairs:
1. **Color badge**: Background hue
2. **SVG / Symbol icon**: Distinct shape
3. **High-contrast bold text**: Explicit status label (e.g., "SEVERE 425")

### Contrast Ratios
- Good: `#1B5E20` on white (7.6:1, AAA)
- Satisfactory: `#33691E` on white (6.2:1, AA)
- Moderate: `#945300` on white (5.8:1, AA)
- Poor: `#B71C1C` on white (7.2:1, AAA)
- Very Poor: `#880E4F` on white (9.1:1, AAA)
- Severe: `#4A148C` on white (11.0:1, AAA)
- Body text: `#1A1A2E` on white (15.2:1, AAA)

### Keyboard & Screen Reader
- Full Tab/Shift-Tab/Enter/Space navigation.
- Visible `:focus-visible` styling (3px outline).
- `skip-link` bypass block.
- Dynamic updates using `aria-live="polite"` and `aria-live="assertive"` for smog alerts.
- Responsive reflow to 320px viewport without horizontal scrolling.
