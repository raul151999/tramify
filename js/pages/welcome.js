import { navigate } from '../app.js';
import { icons } from '../data.js';

export function renderWelcome() {
  return `
    <div class="welcome-page animate-fade-in">
      <div class="welcome-logo">
        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>
          <rect x="8" y="2" width="8" height="4" rx="1" ry="1"/>
          <path d="M9 14l2 2 4-4"/>
        </svg>
      </div>
      <h1 class="welcome-title">Tramify</h1>
      <p class="welcome-subtitle">Tus trámites, sin complicaciones.</p>
      
      <div class="welcome-dots">
        <span class="welcome-dot"></span>
        <span class="welcome-dot active"></span>
        <span class="welcome-dot"></span>
      </div>
      
      <div class="welcome-buttons">
        <button id="btn-crear-cuenta" class="btn" style="background-color: var(--white); color: var(--secondary); border: none;">
          Crear cuenta
        </button>
        <button id="btn-tengo-cuenta" class="btn" style="background-color: transparent; border: 2px solid var(--white); color: var(--white);">
          Ya tengo cuenta
        </button>
      </div>
    </div>
  `;
}

export function initWelcome() {
  const btnCrear = document.getElementById('btn-crear-cuenta');
  if (btnCrear) {
    btnCrear.addEventListener('click', () => {
      sessionStorage.setItem('start_register', 'true');
      navigate('#/login');
    });
  }

  const btnTengo = document.getElementById('btn-tengo-cuenta');
  if (btnTengo) {
    btnTengo.addEventListener('click', () => navigate('#/login'));
  }
}
