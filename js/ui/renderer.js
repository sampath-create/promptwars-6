/**
 * @file UI Renderer: Batched DOM updates, event delegation, and tab coordination.
 */

import { sanitizeText } from '../security/sanitizer.js';

/**
 * Replace container children safely with batched DOM fragment.
 * @param {HTMLElement} container 
 * @param {string} htmlContent 
 */
export function setContent(container, htmlContent) {
  if (!container) return;
  const parser = new DOMParser();
  const doc = parser.parseFromString(htmlContent, 'text/html');
  const fragment = document.createDocumentFragment();

  while (doc.body.firstChild) {
    fragment.appendChild(doc.body.firstChild);
  }

  container.replaceChildren(fragment);
}

/**
 * Set text content safely (prevents any HTML execution)
 * @param {HTMLElement} element 
 * @param {string} text 
 */
export function setText(element, text) {
  if (!element) return;
  element.textContent = sanitizeText(text);
}

/**
 * Activate a tab panel and update ARIA attributes
 * @param {string} activeTabId 
 * @param {string} activePanelId 
 */
export function switchTab(activeTabId, activePanelId) {
  const tabs = document.querySelectorAll('[role="tab"]');
  const panels = document.querySelectorAll('[role="tabpanel"]');

  tabs.forEach(tab => {
    const isSelected = tab.id === activeTabId;
    tab.setAttribute('aria-selected', isSelected ? 'true' : 'false');
  });

  panels.forEach(panel => {
    if (panel.id === activePanelId) {
      panel.classList.remove('panel--hidden');
      panel.classList.add('panel--active');
    } else {
      panel.classList.remove('panel--active');
      panel.classList.add('panel--hidden');
    }
  });
}
