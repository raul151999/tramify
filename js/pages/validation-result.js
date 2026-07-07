import { navigate, getState, setState } from '../app.js';
import { icons } from '../data.js';

export function renderValidationResult(type) {
  const isSuccess = type === 'success';
  
  const title = isSuccess ? 'Documentos validados' : 'Documento incompleto';
  const subtitle = isSuccess 
    ? 'La IA ha verificado correctamente todos los documentos subidos.'
    : 'Hemos detectado problemas con uno de los documentos subidos.';
    
  const cardBorder = isSuccess ? 'var(--success)' : 'var(--error)';
  const iconBg = isSuccess ? 'var(--success-light)' : 'var(--error-light)';
  const iconColor = isSuccess ? 'var(--success)' : 'var(--error)';
  const iconSvg = isSuccess ? icons.check : icons.alertTriangle;
  
  let html = `
    <div class="page page-no-nav flex flex-col justify-center animate-fade-in" style="min-height: 100vh; padding: 20px;">
      
      <div class="validation-card card-elevated animate-slide-up" style="border: 2px solid ${cardBorder}; padding: 32px 24px; text-align: center; margin-bottom: 24px; border-radius: 16px;">
        
        <div class="validation-icon mx-auto mb-lg" style="width: 80px; height: 80px; border-radius: 50%; background-color: ${iconBg}; color: ${iconColor}; display: flex; align-items: center; justify-content: center; margin-left: auto; margin-right: auto;">
          <div style="transform: scale(1.5);">${iconSvg}</div>
        </div>
        
        <h2 class="text-xl font-bold mb-sm">${title}</h2>
        <p class="text-sm text-gray mb-lg">${subtitle}</p>
      </div>
      
      <div class="animate-slide-up" style="animation-delay: 0.2s;">
        ${isSuccess ? `
          <button class="btn btn-primary w-full mb-md" id="btn-success">
            Continuar trámite
          </button>
        ` : `
          <button class="btn btn-primary w-full mb-md" id="btn-error">
            ${icons.camera} Volver a intentar
          </button>
        `}
      </div>
      
    </div>
  `;
  
  return html;
}

export function initValidationResult(type) {
  const isSuccess = type === 'success';
  
  if (isSuccess) {
    const btnSuccess = document.getElementById('btn-success');
    if (btnSuccess) {
      btnSuccess.addEventListener('click', () => {
        // Mark all 'subido' as 'validado'
        const docs = getState('documentosValidacion') || [];
        docs.forEach(d => {
          if (d.status === 'subido') {
            d.status = 'validado';
          }
        });
        setState('documentosValidacion', docs);
        
        // Find the active procedure and update its step if waiting for docs
        const misTramites = getState('misTramites') || [];
        if (misTramites.length > 0) {
          const active = misTramites[misTramites.length - 1]; // latest one
          active.progress = Math.min(100, active.progress + 25);
          if (active.currentStep.includes('Paso 1')) {
             active.currentStep = 'Paso 2: Aprobación en proceso';
          }
          setState('misTramites', misTramites);
          
          navigate('#/tramite/' + active.id);
        } else {
          navigate('#/tramites');
        }
      });
    }
  } else {
    const btnError = document.getElementById('btn-error');
    if (btnError) {
      btnError.addEventListener('click', () => {
        // Revert subido to pendiente for demo simplicity
        const docs = getState('documentosValidacion') || [];
        docs.forEach(d => {
          if (d.status === 'subido') {
            d.status = 'pendiente';
            delete d.filename;
          }
        });
        setState('documentosValidacion', docs);
        
        navigate('#/documents');
      });
    }
  }
}
