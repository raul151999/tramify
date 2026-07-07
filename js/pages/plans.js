import { navigate, getState, setState } from '../app.js';
import { planes, icons } from '../data.js';
import { renderHeader } from '../components/header.js';

export function renderPlans() {
  const currentPlanId = getState('user')?.plan || 'gratuito';

  // Toggle state
  const isAnnual = getState('plans_isAnnual') || false;
  
  let html = `
    <div class="page page-no-nav animate-fade-in">
      ${renderHeader({ title: 'Planes', showBack: true, backRoute: '#/profile' })}
      
      <div class="page-content plans-header">
        <div class="plans-shield text-primary">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
            <path d="M9 12l2 2 4-4"></path>
          </svg>
        </div>
        
        <div class="badge badge-blue mb-sm">Tramify</div>
        <h1 class="text-2xl font-bold mb-xs">Desbloquea todo el potencial de Tramify</h1>
        <p class="text-gray text-sm mb-md">Gestiona más trámites, valida documentos con IA y guarda toda tu información de forma segura.</p>
        
        <div class="badge badge-green text-xs animate-fade-scale">Ahorra 20%</div>
        
        <div class="plan-toggle">
          <button class="plan-toggle-btn ${!isAnnual ? 'active' : ''}" id="btn-mensual">Mensual</button>
          <button class="plan-toggle-btn ${isAnnual ? 'active' : ''}" id="btn-anual">Anual</button>
        </div>
      </div>
      
      <div class="page-content pt-0 pb-xl">
  `;

  planes.forEach(plan => {
    const isPopular = plan.popular;
    const isCurrent = currentPlanId === plan.id;
    
    // Calculate price based on toggle (simplified logic for UI)
    let displayPrice = plan.price;
    if (isAnnual && plan.price > 0) {
      displayPrice = (plan.price * 0.8).toFixed(2);
    }
    
    html += `
        <div class="plan-card animate-slide-up ${isPopular ? 'popular' : ''}" style="animation-delay: ${plan.id === 'pro' ? '0.1s' : (plan.id === 'empresas' ? '0.2s' : '0s')}">
          ${isPopular ? `<div class="plan-popular-badge">Más popular</div>` : ''}
          
          <div class="flex flex-between mb-sm">
            <div class="plan-name">${plan.name}</div>
            <div class="text-primary">${icons[plan.icon] || ''}</div>
          </div>
          
          <div class="mb-md">
            ${plan.pricePrefix ? `<span class="text-sm text-gray mr-xs">${plan.pricePrefix}</span>` : ''}
            <span class="plan-price">S/${displayPrice}</span>
            <span class="plan-price-period">/${plan.period}</span>
          </div>
          
          <ul class="plan-features">
            ${plan.features.map(f => `
              <li class="plan-feature">
                ${icons.checkCircle}
                <span>${f}</span>
              </li>
            `).join('')}
          </ul>
          
          <button class="btn ${plan.ctaStyle === 'primary' ? 'btn-primary' : 'btn-secondary'} w-full mt-md">
            ${isCurrent ? 'Plan actual' : plan.cta}
          </button>
          
          ${plan.trial ? `<div class="text-center text-xs text-gray mt-sm">${plan.trial}</div>` : ''}
        </div>
    `;
  });

  html += `
        <div class="text-center mt-lg mb-lg">
          <a href="#/plans" class="text-primary font-medium text-sm text-decoration-none">
            ${icons.barChart || ''} Comparar planes
          </a>
        </div>
        <p class="text-center text-xs text-gray pb-md">Puedes cancelar tu suscripción en cualquier momento.</p>
      </div>
    </div>
  `;
  return html;
}

export function initPlans() {
  const btnMensual = document.getElementById('btn-mensual');
  const btnAnual = document.getElementById('btn-anual');
  
  if (btnMensual && btnAnual) {
    btnMensual.addEventListener('click', () => {
      setState('plans_isAnnual', false);
      navigate('#/plans-refresh'); // Hack to re-render, a proper framework would handle this better
      setTimeout(() => navigate('#/plans'), 10);
    });
    
    btnAnual.addEventListener('click', () => {
      setState('plans_isAnnual', true);
      navigate('#/plans-refresh');
      setTimeout(() => navigate('#/plans'), 10);
    });
  }
}
