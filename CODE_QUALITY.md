# Code Quality — AeroShield

## Principles Applied

| Principle | Implementation |
|:----------|:--------------|
| **Single Responsibility** | Each module exports exactly one primary function/class. `aqi-calculator.js` only calculates AQI. `cache.js` only manages LRU. |
| **Open/Closed** | New AQI categories or personas added by extending `constants.js` arrays — no logic changes needed. |
| **Dependency Inversion** | Services depend on `core/` interfaces, not on each other. `routine-service` receives AQI data as parameter, doesn't fetch it. |
| **Immutability** | All config objects frozen with `Object.freeze()`. Functions return new objects, never mutate inputs. |
| **Zero Side Effects** | `core/` modules are pure functions — same input always produces same output. Testable without DOM. |

## Coding Standards

| Rule | Enforcement |
|:-----|:-----------|
| No `var` — only `const` and `let` | ESLint `no-var: error` |
| No `eval()`, `Function()`, `setTimeout(string)` | ESLint `no-eval: error`, `no-implied-eval: error` |
| No global leaks — ES modules with explicit `export` | `sourceType: "module"` in ESLint |
| JSDoc on every exported function | Clean JSDoc definitions |
| No unused variables/imports | Clean exports |
| Consistent naming: `camelCase` functions, `PascalCase` classes, `SCREAMING_SNAKE` constants | Standard conventions |
| Strict equality only (`===`, `!==`) | Strictly typed comparisons |
| Max 200 lines per file | Modularized |
