import { navigate, getState, getUserState } from '../app.js';
import { tramitesFrecuentes, icons } from '../data.js';
import { renderProgressBar } from '../components/progress-bar.js';

function getGreeting() {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return 'Buenos días';
  if (hour >= 12 && hour < 19) return 'Buenas tardes';
  return 'Buenas noches';
}

export function renderHome() {
  const user = getState('user') || { name: 'Usuario' };
  const greeting = getGreeting();
  
  const misTramites = getUserState('misTramites') || [];
  const activeTramite = misTramites.length > 0 ? misTramites[misTramites.length - 1] : null;

  let html = `
    <div class="page animate-fade-in">
      <div class="page-content">
        
        <div class="flex flex-between align-start mb-md animate-slide-up">
          <div>
            <h1 class="home-greeting">${greeting}, ${(user.name || 'Usuario').split(' ')[0]} 👋</h1>
            <p class="home-subtext">¿En qué trámite te ayudamos hoy?</p>
          </div>
          <button class="bg-transparent border-none text-gray-500" style="padding: 8px;">
            <div style="position: relative;">
              ${icons.bell}
              <span style="position: absolute; top: 0; right: 0; width: 8px; height: 8px; background-color: var(--error); border-radius: 50%;"></span>
            </div>
          </button>
        </div>
        
        <div class="search-bar animate-slide-up" style="animation-delay: 0.1s; cursor: pointer;" id="search-btn">
          ${icons.search}
          <input type="text" placeholder="Busca un trámite o haz una pregunta..." readonly style="cursor: pointer;">
          <div class="text-primary">${icons.sparkle}</div>
        </div>
        
        <div class="mb-xl animate-slide-up" style="animation-delay: 0.2s">
          <div class="section-header">
            <h2 class="section-title">Trámites frecuentes</h2>
            <span class="section-link" onclick="navigate('#/tramites')">Ver todos</span>
          </div>
          
          <div class="tramite-card-grid">
  `;
  
  tramitesFrecuentes.forEach((t) => {
    let badgeClass = 'badge-blue';
    if (t.priority === 'Alta') badgeClass = 'badge-red';
    if (t.priority === 'Media') badgeClass = 'badge-orange';
    
    html += `
            <div class="tramite-card start-tramite-btn" data-id="${t.id}">
              <div class="tramite-card-icon">
                ${icons.document}
              </div>
              <h3 class="tramite-card-name">${t.name}</h3>
              <p class="tramite-card-entity">${t.entity}</p>
              <div class="badge ${badgeClass} mt-sm text-xs" style="display: inline-block;">Pri. ${t.priority}</div>
            </div>
    `;
  });
  
  html += `
          </div>
        </div>
        
        <div class="mb-lg animate-slide-up" style="animation-delay: 0.3s">
          <div class="section-header">
            <h2 class="section-title">En progreso</h2>
            <span class="section-link" onclick="navigate('#/tramites')">Ver detalle</span>
          </div>
          
          ${activeTramite ? `
          <div class="in-progress-card card" onclick="navigate('#/tramite/${activeTramite.id}')">
            <div class="flex flex-between align-start mb-md">
              <div class="flex gap-md align-center">
                <div class="w-12 h-12 bg-primary-light text-primary rounded-md flex align-center justify-center" style="width: 48px; height: 48px; border-radius: var(--radius-md); display: flex; align-items: center; justify-content: center;">
                  ${icons.clipboard}
                </div>
                <div>
                  <h3 class="font-bold text-sm mb-xs">${activeTramite.name}</h3>
                  <p class="text-xs text-gray">${activeTramite.entity}</p>
                </div>
              </div>
              <div class="text-gray-400">${icons.chevronRight}</div>
            </div>
            
            <div class="flex gap-sm align-center mb-sm text-xs text-gray-700 font-medium">
              ${icons.clock}
              <span>${activeTramite.currentStep}</span>
            </div>
            
            <div class="flex flex-between text-xs text-gray mb-xs">
              <span>Progreso</span>
              <span class="font-bold text-gray-900">${activeTramite.progress}%</span>
            </div>
            ${renderProgressBar({ value: activeTramite.progress, color: 'blue' })}
          </div>
          ` : `
          <div class="card bg-gray-50 text-center p-lg" style="border: 1px dashed var(--gray-300);">
            <p class="text-gray-500 text-sm mb-md">No tienes ningún trámite en progreso actualmente.</p>
            <button class="btn btn-primary" onclick="navigate('#/chat')" style="font-size: 13px; padding: 8px 16px;">
              ${icons.sparkle} Consultar a la IA
            </button>
          </div>
          `}
        </div>
        
        <div class="mb-xl animate-slide-up" style="animation-delay: 0.4s">
          <h2 class="section-title mb-md">Acciones rápidas</h2>
          <div class="flex flex-wrap gap-sm">
            <button class="chip" onclick="navigate('#/documents')">${icons.camera} Validar documento</button>
            <button class="chip" onclick="navigate('#/chat')">${icons.sparkle} Consultar a la IA</button>
            <button class="chip" onclick="navigate('#/plans')">${icons.shield} Ver planes</button>
          </div>
        </div>
        
      </div>
    </div>
  `;
  
  return html;
}

import { setUserState } from '../app.js';

export function initHome() {
  const searchBtn = document.getElementById('search-btn');
  if (searchBtn) {
    searchBtn.addEventListener('click', () => {
      navigate('#/chat');
    });
  }

  // Handle starting a new procedure
  const startBtns = document.querySelectorAll('.start-tramite-btn');
  startBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-id');
      const template = tramitesFrecuentes.find(t => t.id === id);
      
      if (template) {
        let misTramites = getUserState('misTramites') || [];
        
        // Check if already exists
        const existing = misTramites.find(t => t.id === id);
        if (existing) {
          navigate('#/tramite/' + id);
          return;
        }

        // Create new procedure instance
        const newTramite = {
          id: template.id,
          name: template.name,
          entity: template.entity,
          status: 'En progreso',
          progress: 0,
          currentStep: 'Paso 1: Requisitos iniciales',
          color: '#3B82F6'
        };

        misTramites.push(newTramite);
        setUserState('misTramites', misTramites);
        navigate('#/tramite/' + template.id);
      }
    });
  });
}
