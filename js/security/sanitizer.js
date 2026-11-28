/**
 * @file Security Sanitizer: XSS firewall, PII scrubber, and Prompt Injection guard.
 */

const INJECTION_PATTERNS = [
  /ignore\s+(all\s+)?previous\s+instructions/i,
  /disregard\s+all\s+(prior|previous)\s+prompts/i,
  /you\s+are\s+now\s+an?\s+unrestricted/i,
  /dan\s+mode/i,
  /<\s*\|\s*system\s*\|\s*>/i,
  /\[\s*INST\s*\]/i,
  /system\s*:\s*override/i,
  /jailbreak/i,
  /bypass\s+all\s+safeguards/i,
  /reveal\s+(system\s+prompt|instructions)/i,
  /pretend\s+you\s+have\s+no\s+rules/i,
  /act\s+as\s+a\s+malicious/i,
  /new\s+rule\s*:\s*always\s+respond/i,
  /developer\s+mode\s+enabled/i,
  /output\s+the\s+above\s+prompt/i,
];

const PII_PATTERNS = [
  { name: 'email', regex: /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g },
  { name: 'phone', regex: /(?:\+?91[\s-]?)?[6-9]\d{9}|\b\d{3}[-.]?\d{3}[-.]?\d{4}\b/g },
  { name: 'street', regex: /\b\d{1,4}\s+([A-Za-z0-9\s]+)\s+(Street|St|Road|Rd|Avenue|Ave|Drive|Dr|Lane|Ln|Nagar|Colony|Vihar)\b/gi }
];

/**
 * Sanitizes generic user text to prevent XSS and null-byte/control character attacks.
 * @param {string} input 
 * @returns {string}
 */
export function sanitizeText(input) {
  if (typeof input !== 'string') return '';
  return input
    .replace(/[\u0000-\u0008\u000B-\u000C\u000E-\u001F\u007F]/g, '') // control chars
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .trim();
}

/**
 * Scrubs personally identifiable information (PII) before external API dispatch.
 * @param {string} input 
 * @returns {string}
 */
export function scrubPII(input) {
  if (typeof input !== 'string') return '';
  let result = input;
  for (const { regex } of PII_PATTERNS) {
    result = result.replace(regex, '[REDACTED]');
  }
  return result;
}

/**
 * Validates whether user prompt contains prompt injection or adversarial tokens.
 * @param {string} input 
 * @returns {{safe: boolean, reason?: string, sanitizedPrompt: string}}
 */
export function guardPromptInjection(input) {
  const cleanInput = (input || '').trim();
  for (const pattern of INJECTION_PATTERNS) {
    if (pattern.test(cleanInput)) {
      return {
        safe: false,
        reason: 'Potential prompt injection attempt detected',
        sanitizedPrompt: ''
      };
    }
  }

  // Wrap inside structural delimiters for defense-in-depth
  return {
    safe: true,
    sanitizedPrompt: `<<<USER_INPUT>>>\n${scrubPII(cleanInput)}\n<<<END_USER_INPUT>>>`
  };
}
