import { navigate, getUserState, setUserState } from '../app.js';
import { icons } from '../data.js'; // Use icons from data
import { renderHeader } from '../components/header.js';
import { renderProgressBar } from '../components/progress-bar.js';

export function renderDocuments() {
  // Try to get from user state, if empty, initialize some default docs to validate
  let docs = getUserState('documentosValidacion');
  if (!docs || docs.length === 0) {
    docs = [
      { id: 'doc1', name: 'DNI (Anverso)', status: 'pendiente' },
      { id: 'doc2', name: 'DNI (Reverso)', status: 'pendiente' },
      { id: 'doc3', name: 'Recibo de luz/agua', status: 'pendiente' }
    ];
    setUserState('documentosValidacion', docs);
  }
  
  const total = docs.length;
  const ready = docs.filter(d => d.status === 'validado').length;
  const progress = total === 0 ? 0 : Math.round((ready / total) * 100);
  
  let html = `
    <div class="page animate-fade-in">
      ${renderHeader({ title: 'Validar documentos', showBack: true, rightIcon: icons.helpCircle })}
      
      <div class="page-content">
        <p class="text-sm text-gray mb-lg animate-slide-up">Sube fotos de tus documentos. Nuestra IA verificará que estén correctos y legibles al instante.</p>
        
        <div class="flex flex-between text-sm mb-xs animate-slide-up">
          <span class="font-medium">${ready} de ${total} documentos listos</span>
          <span class="text-primary font-bold">${progress}%</span>
        </div>
        <div class="mb-lg animate-slide-up">
          ${renderProgressBar({ value: progress, color: 'blue' })}
        </div>
        
        <!-- Hidden file input for real uploads -->
        <input type="file" id="real-file-input" accept="image/*,.pdf" style="display: none;">
        
        <div class="docs-container flex flex-col gap-md">
  `;
  
  docs.forEach((doc, index) => {
    let statusClass = 'badge-dark';
    let iconColor = 'text-gray-400';
    let bgIconColor = 'bg-gray-100';
    let displayName = doc.name;
    
    if (doc.status === 'validado') {
      statusClass = 'badge-green';
      iconColor = 'text-success';
      bgIconColor = 'bg-success-light';
      if (doc.filename) {
        displayName += ` <span style="display:block; font-size:10px; font-weight:normal; color:var(--success); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; max-width: 150px;">${doc.filename}</span>`;
      }
    } else if (doc.status === 'subido') {
      statusClass = 'badge-blue';
      iconColor = 'text-primary';
      bgIconColor = 'bg-primary-light';
    }
    
    html += `
          <div class="doc-card card p-md flex flex-between align-center animate-slide-up" style="animation-delay: ${0.1 + (index * 0.1)}s" id="doc-card-${index}">
            <div class="flex gap-md align-center">
              <div class="w-12 h-12 rounded-md flex align-center justify-center ${bgIconColor} ${iconColor}" style="width: 48px; height: 48px; border-radius: var(--radius-md); display: flex; align-items: center; justify-content: center;">
                ${icons.document}
              </div>
              <div>
                <h4 class="font-bold text-sm mb-xs">${displayName}</h4>
                <div class="badge ${statusClass} text-xs" style="text-transform: capitalize;">${doc.status}</div>
              </div>
            </div>
            
            ${doc.status === 'pendiente' ? `
              <button class="doc-upload-btn" data-index="${index}" style="width: 40px; height: 40px; border-radius: 50%; background: var(--primary-light); color: var(--primary); border: none; display: flex; align-items: center; justify-content: center; cursor: pointer;">
                ${icons.plus}
              </button>
            ` : `
              <button class="bg-transparent border-none text-gray-400" style="padding: 8px;">
                ${icons.checkCircle || `<svg viewBox="0 0 24 24" width="20" height="20" stroke="var(--success)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>`}
              </button>
            `}
          </div>
    `;
  });
  
  html += `
        </div>
        
        <div class="mt-xl text-center">
          <p class="text-xs text-gray mb-md">Los documentos son validados mediante IA con los estándares de la entidad pública correspondiente.</p>
          <button class="btn btn-primary w-full shadow-md" id="btn-validar" ${ready === 0 || ready < total ? 'disabled' : ''}>
            ${icons.sparkle} Completar validación general
          </button>
        </div>
      </div>
      
      <!-- AI Processing Overlay -->
      <div id="ai-processing-overlay" style="display:none; position:fixed; top:0; left:0; right:0; bottom:0; background:rgba(255,255,255,0.9); z-index:9999; flex-direction:column; align-items:center; justify-content:center;">
        <div class="typing-indicator" style="display:flex; gap:6px; margin-bottom: 20px;">
          <span style="width:12px; height:12px; background:var(--primary); border-radius:50%; animation:bounce 1.4s infinite ease-in-out both;"></span>
          <span style="width:12px; height:12px; background:var(--primary); border-radius:50%; animation:bounce 1.4s infinite ease-in-out both; animation-delay:-0.32s;"></span>
          <span style="width:12px; height:12px; background:var(--primary); border-radius:50%; animation:bounce 1.4s infinite ease-in-out both; animation-delay:-0.16s;"></span>
        </div>
        <h3 class="text-primary font-bold mb-xs text-lg">IA de Tramify</h3>
        <p class="text-gray-600 text-sm font-medium" id="ai-processing-text">Analizando nitidez y datos del documento...</p>
      </div>
    </div>
  `;
  
  return html;
}

export function initDocuments() {
  const uploadBtns = document.querySelectorAll('.doc-upload-btn');
  const fileInput = document.getElementById('real-file-input');
  const overlay = document.getElementById('ai-processing-overlay');
  const overlayText = document.getElementById('ai-processing-text');
  let currentDocIndex = null;
  
  uploadBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      currentDocIndex = parseInt(e.currentTarget.getAttribute('data-index'));
      fileInput.click();
    });
  });
  
  if (fileInput) {
    fileInput.addEventListener('change', (e) => {
      if (e.target.files.length > 0 && currentDocIndex !== null) {
        const file = e.target.files[0];
        
        // Show AI Loading Overlay
        overlay.style.display = 'flex';
        overlayText.textContent = `Validando ${file.name}...`;
        
        setTimeout(() => {
          overlayText.textContent = "Verificando reglas de la entidad...";
          
          setTimeout(() => {
            const docs = getUserState('documentosValidacion') || [];
            
            // Mark as validated automatically by "AI"
            docs[currentDocIndex].status = 'validado';
            docs[currentDocIndex].filename = file.name;
            
            setUserState('documentosValidacion', docs);
            overlay.style.display = 'none';
            navigate('#/documents'); // Re-render to show updated progress
          }, 1500);
        }, 1500);
      }
    });
  }
  
  const btnValidar = document.getElementById('btn-validar');
  if (btnValidar) {
    btnValidar.addEventListener('click', () => {
      const docs = getUserState('documentosValidacion') || [];
      const allSubidos = docs.every(d => d.status === 'validado');
      
      if (!allSubidos) {
        alert("Faltan documentos por subir");
        return;
      }
      
      // En un sistema real esto llamaría a un backend
      // Para la demo, lo pasaremos a success si no falla
      navigate('#/validation-result/success');
    });
  }
}
