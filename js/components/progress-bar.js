/* ==========================================================================
   TRAMIFY — Reusable Progress Bar Component
   ========================================================================== */

/**
 * Renders a progress bar with an optional label.
 * @param {Object} options
 * @param {number}  options.value    — Current progress value
 * @param {number}  options.max      — Maximum value (default: 100)
 * @param {string}  [options.color]  — Color variant: 'blue' (default) | 'orange' | 'green'
 * @param {boolean} [options.showText] — Show percentage text in the label
 * @param {string}  [options.label]  — Optional label name shown to the left
 * @returns {string} HTML string
 */
export function renderProgressBar({
  value = 0,
  max = 100,
  color = 'blue',
  showText = false,
  label = '',
} = {}) {
  const pct = Math.min(100, Math.max(0, Math.round((value / max) * 100)));

  // Determine fill class based on color variant
  let fillClass = 'progress-bar-fill';
  if (color === 'orange') fillClass += ' progress-bar-fill-orange';
  if (color === 'green') fillClass += ' progress-bar-fill-green';

  // Optional label row
  const labelHTML =
    showText || label
      ? `<div class="progress-bar-label">
          <span class="progress-bar-label-name">${label}</span>
          ${showText ? `<span class="progress-bar-label-value">${pct}%</span>` : ''}
        </div>`
      : '';

  return `
    <div class="progress-bar-wrapper">
      ${labelHTML}
      <div class="progress-bar-container" role="progressbar" aria-valuenow="${value}" aria-valuemin="0" aria-valuemax="${max}">
        <div class="${fillClass}" style="width: ${pct}%"></div>
      </div>
    </div>`;
}
