/* ==========================================================================
   TRAMIFY — Reusable Header Component
   ========================================================================== */

/**
 * Renders a sticky top header.
 * @param {Object} options
 * @param {string}  options.title       — Header title text
 * @param {boolean} [options.showBack]  — Show back arrow button
 * @param {string}  [options.backRoute] — Hash route for back button (default: history.back)
 * @param {string}  [options.rightIcon] — Inline SVG for the right action button
 * @param {string}  [options.rightAction] — JS to execute on right button click
 * @param {boolean} [options.badge]     — Show notification badge on right icon
 * @returns {string} HTML string
 */
export function renderHeader({
  title = '',
  showBack = false,
  backRoute = '',
  rightIcon = '',
  rightAction = '',
  badge = false,
} = {}) {
  // Back button
  const backBtn = showBack
    ? `<button
        class="header-back"
        onclick="${backRoute ? `navigate('${backRoute}')` : 'history.back()'}"
        aria-label="Volver"
        id="header-back-btn"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="15 18 9 12 15 6"/>
        </svg>
      </button>`
    : `<span class="header-spacer"></span>`;

  // Right action button
  const rightBtn = rightIcon
    ? `<button
        class="header-action"
        onclick="${rightAction}"
        aria-label="Acción"
        id="header-action-btn"
      >
        ${rightIcon}
        ${badge ? '<span class="header-badge"></span>' : ''}
      </button>`
    : `<span class="header-spacer"></span>`;

  return `
    <header class="app-header" id="app-header">
      ${backBtn}
      <h1 class="header-title">${title}</h1>
      ${rightBtn}
    </header>`;
}
