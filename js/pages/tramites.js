import { navigate, getUserState, setState } from '../app.js';
import { icons } from '../data.js';
import { renderHeader } from '../components/header.js';
import { renderProgressBar } from '../components/progress-bar.js';

export function renderTramites() {
  const misTramites = getUserState('misTramites') || [];
  let html = `
    <div class="page animate-fade-in" style="padding-bottom: 100px;">
      ${renderHeader({ title: 'Mis trámites', showBack: false, rightAction: "navigate('#/upload')", rightIcon: icons.plus })}
      
      <div class="page-content">
  `;
  
  // Show alert banner only if there are actual items that need action (mocking this with a simple check for 'Revisión')
  const needsAction = misTramites.find(t => t.status === 'Revisión');
  if (needsAction) {
    html += `
        <div class="alert-banner card-warning p-md mb-lg animate-slide-up">
          <div class="flex flex-between align-center">
            <div class="flex gap-sm align-center">
              <div class="text-accent-orange">${icons.alertTriangle}</div>
              <div>
                <div class="font-bold text-sm">Acción requerida</div>
                <div class="text-xs text-gray">Requiere tu atención: ${needsAction.name}</div>
              </div>
            </div>
            <button class="btn btn-primary" style="padding: 6px 12px; font-size: 12px; border-radius: var(--radius-md);" onclick="navigate('#/tramite/${needsAction.id}')">Ver trámite</button>
          </div>
        </div>
    `;
  }
  
  html += `
        <h3 class="section-title mb-md animate-slide-up" style="animation-delay: 0.1s">En proceso (${misTramites.length})</h3>
        
        <div class="flex flex-col gap-md">
  `;
  
  if (misTramites.length === 0) {
    html += `
          <div class="card bg-gray-50 text-center p-xl mt-md" style="border: 1px dashed var(--gray-300);">
            <div class="text-gray-400 mb-md flex justify-center w-full" style="display: flex; justify-content: center;">
              <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="16" y1="13" x2="8" y2="13"></line>
                <line x1="16" y1="17" x2="8" y2="17"></line>
                <polyline points="10 9 9 9 8 9"></polyline>
              </svg>
            </div>
            <h3 class="font-bold text-gray-800 mb-sm">Sin trámites activos</h3>
            <p class="text-gray-500 text-sm mb-lg">Aún no has iniciado ningún trámite. ¡Explora el catálogo para empezar!</p>
            <button class="btn btn-primary" onclick="navigate('#/home')">
              Explorar trámites
            </button>
          </div>
    `;
  }
  
  misTramites.forEach((tramite, index) => {
    let badgeClass = 'badge-blue';
    if (tramite.status === 'Revisión') badgeClass = 'badge-orange';
    if (tramite.status === 'Completado') badgeClass = 'badge-green';
    if (tramite.status === 'Pendiente') badgeClass = 'badge-dark';
    
    html += `
          <div class="tramite-list-card card animate-slide-up" style="animation-delay: ${0.2 + (index * 0.1)}s; cursor: pointer;" onclick="navigate('#/tramite/${tramite.id}')">
            <div class="flex flex-between align-start mb-sm">
              <div class="flex gap-md align-center">
                <div class="w-12 h-12 bg-gray-100 rounded-md flex align-center justify-center text-gray-500" style="width: 48px; height: 48px; border-radius: var(--radius-md); background-color: var(--gray-100); display: flex; align-items: center; justify-content: center;">
                  ${icons.document}
                </div>
                <div>
                  <h4 class="font-bold text-sm mb-xs">${tramite.name}</h4>
                  <p class="text-xs text-gray">${tramite.entity}</p>
                </div>
              </div>
              <div class="badge ${badgeClass} text-xs">${tramite.status}</div>
            </div>
            
            <div class="mt-md">
              <div class="flex flex-between text-xs text-gray mb-xs">
                <span>Progreso</span>
                <span class="font-medium text-gray-900">${tramite.progress}%</span>
              </div>
              ${renderProgressBar({ value: tramite.progress, color: tramite.color })}
            </div>
          </div>
    `;
  });
  
  html += `
        </div>
      </div>
      
      <button class="fab animate-fade-scale" onclick="navigate('#/upload')" style="position: fixed; bottom: 80px; right: 20px; width: 56px; height: 56px; border-radius: 50%; background-color: var(--primary); color: white; border: none; box-shadow: var(--shadow-lg); display: flex; align-items: center; justify-content: center; cursor: pointer; z-index: 10;">
        ${icons.plus}
      </button>
    </div>
  `;
  return html;
}

export function initTramites() {
  // No specific init logic needed
}
