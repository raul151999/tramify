/* ==========================================================================
   TRAMIFY — SPA Router & State Management
   ========================================================================== */
console.log('App.js is loading!');

import { renderWelcome, initWelcome } from './pages/welcome.js';
import { renderOnboarding, initOnboarding } from './pages/onboarding.js';
import { renderLogin, initLogin } from './pages/login.js';
import { renderHome, initHome } from './pages/home.js';
import { renderChat, initChat } from './pages/chat.js';
import { renderTramites, initTramites } from './pages/tramites.js';
import { renderTramiteDetail, initTramiteDetail } from './pages/tramite-detail.js';
import { renderChecklist, initChecklist } from './pages/checklist.js';
import { renderDocuments, initDocuments } from './pages/documents.js';
import { renderValidationResult, initValidationResult } from './pages/validation-result.js';
import { renderPlans, initPlans } from './pages/plans.js';
import { renderProfile, initProfile } from './pages/profile.js';
import { renderUpload, initUpload } from './pages/upload.js';
import { renderNavbar } from './components/navbar.js';
/* --------------------------------------------------------------------------
   State Management
   -------------------------------------------------------------------------- */
// Initialize in-memory state from localStorage if it exists
let _state = {};
try {
  const stored = localStorage.getItem('tramify_state');
  if (stored) {
    _state = JSON.parse(stored);
  }
} catch (e) {
  console.error("Error loading state", e);
}

/**
 * Get a value from the persistent app state.
 * @param {string} key
 * @returns {*}
 */
export function getState(key) {
  return _state[key];
}

/**
 * Set a value in the persistent app state.
 * @param {string} key
 * @param {*} value
 */
export function setState(key, value) {
  _state[key] = value;
  // Persist to localStorage
  try {
    localStorage.setItem('tramify_state', JSON.stringify(_state));
  } catch (e) {
    console.error("Error saving state (maybe file is too large?)", e);
  }
}

/**
 * Initialize a state key ONLY if it doesn't already exist.
 * @param {string} key 
 * @param {*} defaultValue 
 */
export function initState(key, defaultValue) {
  if (_state[key] === undefined) {
    setState(key, defaultValue);
  }
}

/* --------------------------------------------------------------------------
   Navigation
   -------------------------------------------------------------------------- */
/**
 * Navigate to a hash route.
 * @param {string} hash — e.g. '#/home'
 */
export function navigate(hash) {
  window.location.hash = hash;
}

// Expose navigate globally so inline onclick handlers can call it
window.navigate = navigate;

/* --------------------------------------------------------------------------
   Route Definitions
   -------------------------------------------------------------------------- */
const routes = [
  {
    pattern: /^#\/welcome$/,
    render: () => renderWelcome(),
    init: () => initWelcome(),
    navbar: false,
  },
  {
    pattern: /^#\/onboarding$/,
    render: () => renderOnboarding(),
    init: () => initOnboarding(),
    navbar: false,
  },
  {
    pattern: /^#\/login$/,
    render: () => renderLogin(),
    init: () => initLogin(),
    navbar: false,
  },
  {
    pattern: /^#\/home$/,
    render: () => renderHome(),
    init: () => initHome(),
    navbar: true,
    activeTab: 'inicio',
  },
  {
    pattern: /^#\/chat$/,
    render: () => renderChat(),
    init: () => initChat(),
    navbar: false,
  },
  {
    pattern: /^#\/tramites$/,
    render: () => renderTramites(),
    init: () => initTramites(),
    navbar: true,
    activeTab: 'tramites',
  },
  {
    pattern: /^#\/tramite\/(.+)$/,
    render: (params) => renderTramiteDetail(params[0]),
    init: (params) => initTramiteDetail(params[0]),
    navbar: true,
    activeTab: 'tramites',
  },
  {
    pattern: /^#\/checklist\/(.+)$/,
    render: (params) => renderChecklist(params[0]),
    init: (params) => initChecklist(params[0]),
    navbar: true,
    activeTab: 'tramites',
  },
  {
    pattern: /^#\/documents$/,
    render: () => renderDocuments(),
    init: () => initDocuments(),
    navbar: true,
    activeTab: 'docs',
  },
  {
    pattern: /^#\/upload$/,
    render: () => renderUpload(),
    init: () => initUpload(),
    navbar: true,
    activeTab: 'tramites',
  },
  {
    pattern: /^#\/validation-result\/(.+)$/,
    render: (params) => renderValidationResult(params[0]),
    init: (params) => initValidationResult(params[0]),
    navbar: false,
  },
  {
    pattern: /^#\/plans$/,
    render: () => renderPlans(),
    init: () => initPlans(),
    navbar: false,
  },
  {
    pattern: /^#\/profile$/,
    render: () => renderProfile(),
    init: () => initProfile(),
    navbar: true,
    activeTab: 'perfil',
  },
];

/**
 * Get a value specific to the logged-in user.
 */
export function getUserState(key, defaultValue = null) {
  const user = getState('user');
  if (!user) return defaultValue;
  const usersData = getState('usersData') || {};
  const data = usersData[user.email] || {};
  return data[key] !== undefined ? data[key] : defaultValue;
}

/**
 * Set a value specific to the logged-in user.
 */
export function setUserState(key, value) {
  const user = getState('user');
  if (!user) return;
  const usersData = getState('usersData') || {};
  if (!usersData[user.email]) usersData[user.email] = {};
  usersData[user.email][key] = value;
  setState('usersData', usersData);
}

/* --------------------------------------------------------------------------
   Router
   -------------------------------------------------------------------------- */
function router() {
  const hash = window.location.hash || '#/welcome';
  console.log('Router called with hash:', hash);
  const app = document.getElementById('app');

  let matchedRoute = null;
  let params = null;

  for (const route of routes) {
    const match = hash.match(route.pattern);
    if (match) {
      matchedRoute = route;
      params = match.slice(1);
      break;
    }
  }

  if (!matchedRoute) {
    window.location.hash = '#/welcome';
    return;
  }

  // ROUTE GUARD: Protect private routes
  const publicRoutes = ['#/welcome', '#/login', '#/onboarding'];
  const isPublic = publicRoutes.includes(hash.split('?')[0]);
  const isLoggedIn = !!getState('user');

  if (!isPublic && !isLoggedIn) {
    console.warn('Unauthorized access attempt, redirecting to login');
    window.location.hash = '#/welcome';
    return;
  }

  // Build page HTML
  let html = matchedRoute.render(params);

  // Append bottom navbar if required
  if (matchedRoute.navbar) {
    html += renderNavbar(matchedRoute.activeTab);
  }

  // Inject into DOM
  app.innerHTML = html;

  // Run page init (event listeners, etc.) after DOM is updated
  requestAnimationFrame(() => {
    if (matchedRoute.init) {
      matchedRoute.init(params);
    }
  });
}

/* --------------------------------------------------------------------------
   Bootstrap
   -------------------------------------------------------------------------- */
import { tramiteSteps } from './data.js';

document.addEventListener('DOMContentLoaded', () => {
  console.log('DOMContentLoaded fired!');
  // Global reference data (not user-specific)
  initState('tramiteSteps', tramiteSteps);

  // Determine initial route
  const isLoggedIn = getState('user');

  if (!window.location.hash || window.location.hash === '#/') {
    window.location.hash = isLoggedIn ? '#/home' : '#/welcome';
  }

  // Listen for hash changes
  window.addEventListener('hashchange', router);

  // Initial render
  router();

  // Progress Simulator
  setInterval(() => {
    const user = getState('user');
    if (!user) return;
    
    let usersData = getState('usersData') || {};
    let data = usersData[user.email];
    if (!data || !data.misTramites || data.misTramites.length === 0) return;
    
    let changed = false;
    data.misTramites = data.misTramites.map(t => {
      if (t.progress < 100 && t.status === 'En progreso') {
        t.progress += Math.floor(Math.random() * 10) + 10; // Add 10-20%
        if (t.progress >= 100) {
          t.progress = 100;
          t.status = 'Completado';
          t.currentStep = 'Documento validado exitosamente';
          t.color = '#10B981'; // Green
        }
        changed = true;
      }
      return t;
    });
    
    if (changed) {
      usersData[user.email] = data;
      setState('usersData', usersData);
      
      // If we are currently viewing the tramites or home list, we re-render smoothly
      const hash = window.location.hash || '';
      if (hash === '#/tramites' || hash === '#/home' || hash.startsWith('#/tramite/')) {
        // Preserve scroll position during automatic re-render
        const scrollY = window.scrollY;
        router();
        // Restore scroll
        window.scrollTo(0, scrollY);
      }
    }
  }, 2500);
});
