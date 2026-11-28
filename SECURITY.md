# Security — AeroShield

## Threat Model

| Threat Vector | OWASP Reference | Mitigation | Code Location |
|:-------------|:---------------|:-----------|:-------------|
| Cross-Site Scripting (XSS) | A03:2021 Injection | Zero `innerHTML` for user data. All user input rendered via `textContent`. DOMParser-based sanitizer strips `<script>`, `on*` attributes, `javascript:` URIs. | `js/security/sanitizer.js` |
| Prompt Injection (LLM) | OWASP LLM01 | 15+ regex patterns detect: "ignore previous instructions", "DAN mode", `<|system|>`, `[INST]`, "you are now", "disregard all". Input wrapped in `<<<USER_INPUT>>>` delimiters. | `js/security/sanitizer.js` → `guardPromptInjection()` |
| PII Leakage | A01:2021 Access Control | Regex scrubbing before any API call: emails, phone numbers, addresses replaced with `[REDACTED]`. | `js/security/sanitizer.js` → `scrubPII()` |
| Denial of Service | A04:2021 Insecure Design | Sliding window rate limiter: 30 requests/minute. Excess → `{allowed: false, retryAfter: seconds}`. | `js/security/rate-limiter.js` |
| CSP Violation | A05:2021 | Strict CSP meta tag in `index.html`. No `unsafe-inline`, no `unsafe-eval`. | `index.html` |
| Vulnerable Components | A06:2021 | **Zero dependencies.** No third-party packages or CDN scripts. | `package.json` |
