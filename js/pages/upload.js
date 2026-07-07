import { navigate, getUserState, setUserState } from '../app.js';
import { icons } from '../data.js';
import { renderHeader } from '../components/header.js';

export function renderUpload() {
  return `
    <div class="page page-no-nav animate-fade-in">
      ${renderHeader({ title: 'Subir Documento', showBack: true, backRoute: '#/tramites' })}
      
      <div class="page-content flex flex-col h-full">
        <div class="text-center mt-xl mb-lg animate-slide-up">
          <div class="w-16 h-16 bg-primary-light text-primary rounded-full flex align-center justify-center mx-auto mb-md" style="width: 64px; height: 64px; border-radius: 50%; display: flex; align-items: center; justify-content: center; background-color: var(--primary-light); color: var(--primary); margin: 0 auto 16px auto;">
            ${icons.document}
          </div>
          <h2 class="text-xl font-bold mb-xs">Cargar nuevo trámite</h2>
          <p class="text-gray text-sm px-md">Sube el documento que deseas validar o registrar en el sistema.</p>
        </div>
        
        <div class="card mb-lg animate-slide-up" style="animation-delay: 0.1s; border: 2px dashed var(--primary-light); background-color: var(--gray-50); text-align: center; padding: 32px 16px; cursor: pointer; position: relative;" id="upload-zone">
          <input type="file" id="file-input" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; opacity: 0; cursor: pointer;" accept=".pdf,.doc,.docx,.jpg,.png">
          
          <div class="text-primary mb-md" style="transform: scale(1.5);">
            ${icons.upload}
          </div>
          <h3 class="font-bold text-gray-900 mb-xs">Haz clic o arrastra tu archivo aquí</h3>
          <p class="text-xs text-gray-500">Soporta PDF, DOCX, JPG o PNG (Max. 10MB)</p>
          
          <div id="file-preview" style="display: none; margin-top: 16px; padding: 12px; background: white; border-radius: 8px; border: 1px solid var(--gray-200);">
            <div class="flex gap-sm align-center">
              <div class="text-primary">${icons.document}</div>
              <div class="text-left flex-1" style="flex: 1; text-align: left; overflow: hidden;">
                <div id="file-name" class="font-bold text-sm text-truncate" style="white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">documento.pdf</div>
                <div class="text-xs text-gray">Listo para subir</div>
              </div>
            </div>
          </div>
        </div>
        
        <div class="mt-auto animate-slide-up" style="animation-delay: 0.2s;">
          <button id="btn-process" class="btn btn-primary w-full shadow-md" disabled style="opacity: 0.5;">
            Iniciar validación y trámite
          </button>
        </div>
      </div>
    </div>
  `;
}

export function initUpload() {
  const fileInput = document.getElementById('file-input');
  const filePreview = document.getElementById('file-preview');
  const fileNameDisplay = document.getElementById('file-name');
  const btnProcess = document.getElementById('btn-process');
  
  let selectedFileName = null;
  
  if (fileInput) {
    fileInput.addEventListener('change', (e) => {
      if (e.target.files && e.target.files.length > 0) {
        selectedFileName = e.target.files[0].name;
        fileNameDisplay.textContent = selectedFileName;
        filePreview.style.display = 'block';
        
        // Enable button
        btnProcess.disabled = false;
        btnProcess.style.opacity = '1';
      }
    });
  }
  
  if (btnProcess) {
    btnProcess.addEventListener('click', () => {
      if (!selectedFileName) return;
      
      // Generate an ID based on timestamp
      const newId = 'tramite-' + Date.now();
      
      const newTramite = {
        id: newId,
        name: 'Validación: ' + selectedFileName,
        entity: 'Sistema Tramify IA',
        status: 'En progreso',
        progress: 5, // Starts at 5%
        currentStep: 'Iniciando validación y análisis...',
        color: '#3B82F6', // Blue color for in-progress
      };
      
      // Push to user's misTramites
      let misTramites = getUserState('misTramites') || [];
      misTramites.push(newTramite);
      setUserState('misTramites', misTramites);
      
      // Redirect to tramites panel to see the progress
      navigate('#/tramites');
    });
  }
}
