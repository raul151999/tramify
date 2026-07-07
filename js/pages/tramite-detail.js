import { navigate, getUserState, getState, setState } from '../app.js';
import { icons } from '../data.js';
import { renderHeader } from '../components/header.js';

export function renderTramiteDetail(id) {
  const misTramites = getUserState('misTramites') || [];
  const tramite = misTramites.find(t => t.id === id);
  
  const allSteps = getState('tramiteSteps') || {};
  const steps = allSteps[id] || allSteps['constitucion-empresa'] || [];
  
  let badgeClass = 'badge-blue';
  if (tramite && tramite.status === 'Revisión') badgeClass = 'badge-orange';
  if (tramite && tramite.status === 'Completado') badgeClass = 'badge-green';
  
  if (!tramite) {
    return `<div class="page"><div class="page-content">Trámite no encontrado</div></div>`;
  }
  
  let html = `
    <div class="page animate-fade-in">
      ${renderHeader({ title: tramite.name, showBack: true })}
      
      <div class="page-content pt-0">
        <div class="flex flex-between align-center mb-lg mt-md animate-slide-up">
          <div class="text-sm text-gray">${tramite.entity}</div>
          <div class="badge ${badgeClass}">${tramite.status}</div>
        </div>
        
        <div class="timeline">
  `;
  
  steps.forEach((step, index) => {
    // If the step name matches the current step of the tramite, or if logic dictates
    // For demo, we just rely on step.status being 'completed', 'current', 'pending'
    // But since validation-result updates tramite.currentStep, let's sync them dynamically:
    let isCompleted = false;
    let isCurrent = false;
    let isPending = false;
    
    // Parse step numbers to compare
    const currentStepNumStr = tramite.currentStep.match(/Paso (\d+)/);
    const currentStepNum = currentStepNumStr ? parseInt(currentStepNumStr[1]) : 1;
    
    if (step.number < currentStepNum) {
      isCompleted = true;
    } else if (step.number === currentStepNum) {
      isCurrent = true;
    } else {
      isPending = true;
    }
    
    let iconContent = '';
    let iconClass = '';
    
    if (isCompleted) {
      iconContent = icons.check;
      iconClass = 'bg-success text-white border-success';
    } else if (isCurrent) {
      iconContent = step.number;
      iconClass = 'bg-primary text-white border-primary';
    } else {
      iconContent = step.number;
      iconClass = 'bg-white text-gray-400 border-gray-300';
    }
    
    html += `
          <div class="timeline-step animate-slide-up" style="animation-delay: ${0.1 + (index * 0.1)}s; position: relative; padding-left: 48px; margin-bottom: ${isCurrent ? '32px' : '24px'};">
            ${index < steps.length - 1 ? `<div style="position: absolute; left: 15px; top: 32px; bottom: ${isCurrent ? '-32px' : '-24px'}; width: 2px; background-color: ${isCompleted ? 'var(--success)' : 'var(--gray-200)'};"></div>` : ''}
            
            <div class="timeline-step-icon ${iconClass}" style="position: absolute; left: 0; top: 0; width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 14px; font-weight: 600; border: 2px solid; z-index: 2;">
              ${iconContent}
            </div>
            
            <div class="timeline-content">
              <h4 class="font-bold text-md ${isPending ? 'text-gray-500' : 'text-gray-900'}">${step.title}</h4>
              <p class="text-sm ${isPending ? 'text-gray-400' : 'text-gray-600'} mt-xs">${step.desc || ''}</p>
              
              ${isCurrent ? `
                <div class="card mt-md bg-gray-50 p-md border-0 animate-fade-scale" style="transform-origin: top left;">
                  <p class="text-sm mb-md">${step.actionText || 'Requiere tu acción para continuar.'}</p>
                  
                  <div class="flex gap-sm">
                    ${step.primaryAction ? `
                      <button class="btn btn-primary flex-1 py-sm text-sm" onclick="navigate('${step.primaryAction.route}')">
                        ${step.primaryAction.text}
                      </button>
                    ` : `
                      <button class="btn btn-primary flex-1 py-sm text-sm complete-step-btn" data-id="${id}" data-step="${step.number}">
                        Marcar como completado
                      </button>
                    `}
                  </div>
                </div>
              ` : ''}
            </div>
          </div>
    `;
  });
  
  html += `
        </div>
      </div>
    </div>
  `;
  
  return html;
}

export function initTramiteDetail() {
  const completeBtns = document.querySelectorAll('.complete-step-btn');
  completeBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = e.currentTarget.getAttribute('data-id');
      const stepNum = parseInt(e.currentTarget.getAttribute('data-step'));
      
      const misTramites = getState('misTramites') || [];
      const index = misTramites.findIndex(t => t.id === id);
      if (index !== -1) {
        misTramites[index].progress = Math.min(100, misTramites[index].progress + 25);
        misTramites[index].currentStep = `Paso ${stepNum + 1}: En revisión`;
        setState('misTramites', misTramites);
        navigate('#/tramite/' + id); // refresh
      }
    });
  });
}

