import { navigate, getState, setState } from '../app.js';
import { checklists, icons } from '../data.js';
import { renderHeader } from '../components/header.js';
import { renderProgressBar } from '../components/progress-bar.js';

export function renderChecklist(id) {
  // Try to get from state first, otherwise use default data
  const listData = getState(`checklist_${id}`) || checklists[id] || checklists['licencia-conducir'];
  const total = listData.items.length;
  const completed = listData.items.filter(i => i.done).length;
  const progress = Math.round((completed / total) * 100);
  
  let html = `
    <div class="page page-no-nav animate-fade-in">
      ${renderHeader({ title: 'Requisitos del trámite', showBack: true })}
      
      <div class="page-content">
        <div class="badge badge-blue mb-sm animate-slide-up">${listData.tramiteName}</div>
        <h2 class="text-xl font-bold mb-md animate-slide-up">Lista de requisitos</h2>
        
        <div class="card p-md mb-lg animate-slide-up">
          <div class="flex flex-between text-sm mb-xs">
            <span class="font-medium">${completed} de ${total} requisitos</span>
            <span class="text-primary font-bold">${progress}%</span>
          </div>
          ${renderProgressBar({ value: progress, color: 'blue' })}
        </div>
        
        <div class="checklist-container">
  `;
  
  listData.items.forEach((item, index) => {
    html += `
          <div class="checklist-item flex gap-md align-start mb-md p-md card animate-slide-up" style="animation-delay: ${0.1 + (index * 0.05)}s; border-color: ${item.done ? 'var(--success-border)' : 'var(--gray-200)'}; cursor: pointer;" data-id="${id}" data-index="${index}">
            <div class="checklist-check mt-xs" style="flex-shrink: 0; width: 24px; height: 24px; border-radius: 50%; border: 2px solid ${item.done ? 'var(--success)' : 'var(--gray-300)'}; background-color: ${item.done ? 'var(--success)' : 'transparent'}; color: white; display: flex; align-items: center; justify-content: center;">
              ${item.done ? icons.check : ''}
            </div>
            
            <div class="flex-1">
              <h4 class="font-medium text-sm ${item.done ? 'text-gray-500' : 'text-gray-900'}" style="${item.done ? 'text-decoration: line-through;' : ''}">${item.title}</h4>
              ${item.desc ? `<p class="text-xs text-gray mt-xs">${item.desc}</p>` : ''}
            </div>
            
            <button class="btn-icon bg-transparent text-gray-400" onclick="event.stopPropagation(); alert('Info: ${item.title}')">
              ${icons.info}
            </button>
          </div>
    `;
  });
  
  html += `
        </div>
      </div>
      
      <div class="bottom-action-bar" style="position: fixed; bottom: 0; left: 50%; transform: translateX(-50%); width: 100%; max-width: 430px; padding: 16px 20px; background: white; border-top: 1px solid var(--gray-200); box-shadow: 0 -4px 12px rgba(0,0,0,0.05); z-index: 100;">
        <button class="btn btn-primary w-full" onclick="navigate('back')" ${completed === 0 ? 'disabled' : ''}>
          Guardar progreso
        </button>
      </div>
    </div>
  `;
  
  return html;
}

export function initChecklist() {
  const items = document.querySelectorAll('.checklist-item');
  items.forEach(item => {
    item.addEventListener('click', (e) => {
      const id = item.getAttribute('data-id');
      const index = parseInt(item.getAttribute('data-index'));
      
      // Get current state
      const listData = getState(`checklist_${id}`) || JSON.parse(JSON.stringify(checklists[id] || checklists['licencia-conducir']));
      
      // Toggle
      listData.items[index].done = !listData.items[index].done;
      
      // Save state
      setState(`checklist_${id}`, listData);
      
      // Re-render
      navigate(`#/checklist/${id}`);
    });
  });
}
