/* ==========================================================================
   TRAMIFY — Bottom Navigation Bar Component
   ========================================================================== */

/**
 * Renders the bottom navigation bar with 4 tabs.
 * @param {string} activeTab — 'inicio' | 'tramites' | 'docs' | 'perfil'
 * @returns {string} HTML string
 */
export function renderNavbar(activeTab = 'inicio') {
  const tabs = [
    {
      id: 'inicio',
      label: 'Inicio',
      route: '#/home',
      icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
        <polyline points="9 22 9 12 15 12 15 22"/>
      </svg>`,
    },
    {
      id: 'tramites',
      label: 'Trámites',
      route: '#/tramites',
      icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
        <polyline points="14 2 14 8 20 8"/>
        <line x1="16" y1="13" x2="8" y2="13"/>
        <line x1="16" y1="17" x2="8" y2="17"/>
        <polyline points="10 9 9 9 8 9"/>
      </svg>`,
    },
    {
      id: 'docs',
      label: 'Docs',
      route: '#/documents',
      icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
      </svg>`,
    },
    {
      id: 'perfil',
      label: 'Perfil',
      route: '#/profile',
      icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
        <circle cx="12" cy="7" r="4"/>
      </svg>`,
    },
  ];

  const tabsHTML = tabs
    .map(
      (tab) => `
      <button
        class="nav-item ${activeTab === tab.id ? 'active' : ''}"
        onclick="navigate('${tab.route}')"
        aria-label="${tab.label}"
        id="nav-${tab.id}"
      >
        ${tab.icon}
        <span>${tab.label}</span>
      </button>`
    )
    .join('');

  return `<nav class="bottom-nav" id="bottom-nav" role="navigation" aria-label="Navegación principal">${tabsHTML}</nav>`;
}
