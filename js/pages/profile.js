import { navigate, getState, setState } from '../app.js';
import { icons } from '../data.js';
import { renderNavbar } from '../components/navbar.js';
import { renderHeader } from '../components/header.js';

export function renderProfile() {
  const user = getState('user') || { name: 'Invitado', email: '', plan: 'gratuito' };
  
  let html = `
    <div class="page animate-fade-in">
      ${renderHeader({ title: 'Perfil', showBack: false })}
      
      <div class="page-content">
        <div class="flex flex-col align-center text-center mt-md mb-xl animate-slide-up">
          <div class="w-20 h-20 bg-primary-light text-primary rounded-full flex align-center justify-center text-3xl font-bold mb-md" style="width: 80px; height: 80px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 32px; background-color: var(--primary-light); color: var(--primary); margin-bottom: 16px;">
            ${user.name ? user.name.charAt(0).toUpperCase() : 'U'}
          </div>
          <h2 class="text-xl font-bold mb-xs">${user.name}</h2>
          <p class="text-gray text-sm mb-sm">${user.email}</p>
          <div class="badge badge-blue">Plan ${user.plan.charAt(0).toUpperCase() + user.plan.slice(1)}</div>
        </div>
        
        <div class="card mb-lg p-0 overflow-hidden animate-slide-up" style="animation-delay: 0.1s; padding: 0;">
          <a href="#/plans" class="flex flex-between align-center p-md border-b" style="padding: 16px; border-bottom: 1px solid var(--gray-100); text-decoration: none; color: inherit; display: flex; align-items: center; justify-content: space-between;">
            <div class="flex align-center gap-md" style="display: flex; align-items: center; gap: 12px;">
              <div class="text-primary">${icons.sparkle}</div>
              <span class="font-medium">Mi plan</span>
            </div>
            <div class="text-gray-400">${icons.chevronRight}</div>
          </a>
          
          <a href="#/profile" class="flex flex-between align-center p-md border-b" style="padding: 16px; border-bottom: 1px solid var(--gray-100); text-decoration: none; color: inherit; display: flex; align-items: center; justify-content: space-between;">
            <div class="flex align-center gap-md" style="display: flex; align-items: center; gap: 12px;">
              <div class="text-gray-500">${icons.bell}</div>
              <span class="font-medium">Notificaciones</span>
            </div>
            <div class="text-gray-400">${icons.chevronRight}</div>
          </a>
          
          <a href="#/profile" class="flex flex-between align-center p-md border-b" style="padding: 16px; border-bottom: 1px solid var(--gray-100); text-decoration: none; color: inherit; display: flex; align-items: center; justify-content: space-between;">
            <div class="flex align-center gap-md" style="display: flex; align-items: center; gap: 12px;">
              <div class="text-gray-500">${icons.helpCircle}</div>
              <span class="font-medium">Ayuda y soporte</span>
            </div>
            <div class="text-gray-400">${icons.chevronRight}</div>
          </a>
          
          <a href="#/profile" class="flex flex-between align-center p-md border-b" style="padding: 16px; border-bottom: 1px solid var(--gray-100); text-decoration: none; color: inherit; display: flex; align-items: center; justify-content: space-between;">
            <div class="flex align-center gap-md" style="display: flex; align-items: center; gap: 12px;">
              <div class="text-gray-500">${icons.fileText}</div>
              <span class="font-medium">Términos y condiciones</span>
            </div>
            <div class="text-gray-400">${icons.chevronRight}</div>
          </a>
          
          <a href="#/profile" class="flex flex-between align-center p-md" style="padding: 16px; text-decoration: none; color: inherit; display: flex; align-items: center; justify-content: space-between;">
            <div class="flex align-center gap-md" style="display: flex; align-items: center; gap: 12px;">
              <div class="text-gray-500">${icons.settings}</div>
              <span class="font-medium">Configuración</span>
            </div>
            <div class="text-gray-400">${icons.chevronRight}</div>
          </a>
        </div>
        
        <button id="btn-logout" class="btn btn-secondary w-full text-error animate-slide-up" style="animation-delay: 0.2s; color: var(--error);">
          ${icons.logOut} Cerrar sesión
        </button>
      </div>
    </div>
  `;
  return html;
}

export function initProfile() {
  const btnLogout = document.getElementById('btn-logout');
  if (btnLogout) {
    btnLogout.addEventListener('click', () => {
      // Clear user from state
      setState('user', null);
      // Clear onboarding flag just in case they want to see it again for a new account
      sessionStorage.removeItem('onboarding_slide');
      navigate('#/welcome');
    });
  }
}
