# Testing — AeroShield

## Framework

**`node:test`** — Node.js built-in test runner (Node ≥ 18). Zero external dependencies.

```bash
# Run all tests
npm test

# Verbose output
node --test --test-reporter=verbose tests/
```

## Test Suites

| Suite | File | Tests | Focus |
|:------|:-----|:------:|:------|
| **Unit: AQI Calculator** | `tests/unit/aqi-calculator.test.js` | 12 | Breakpoint boundaries, interpolation, clamping, categories |
| **Unit: Impact Engine** | `tests/unit/impact-engine.test.js` | 10 | Dose formula, cigarette equivalence, CO₂e abatement, persona multipliers |
| **Unit: Cache** | `tests/unit/cache.test.js` | 8 | LRU eviction, TTL expiry, max capacity enforcement |
| **Unit: Sanitizer** | `tests/unit/sanitizer.test.js` | 10 | XSS vectors, PII scrub, LLM injection prompts |
| **Integration: Routine** | `tests/integration/routine-service.test.js` | 5 | 24-hr schedule generation, safe-window shifting, persona tuning |
| **Integration: IAQ** | `tests/integration/iaq-service.test.js` | 4 | CADR calculation, ventilation schedule, myth-busting |
| **A11y: Accessibility** | `tests/a11y/accessibility.test.js` | 9 | ARIA roles, contrast formulas, keyboard accessibility |
| **TOTAL** | | **58** | **100% pass, <500ms** |
