import { navigate } from '../app.js';
import { icons } from '../data.js';

export function renderOnboarding() {
  const slides = [
    {
      title: "Cuéntanos qué trámite necesitas",
      desc: "Escríbelo como si le hablaras a alguien. Tramify se encarga de entender y organizar todo para ti.",
      svg: icons.sparkle
    },
    {
      title: "Valida tus documentos al instante",
      desc: "Sube fotos de tus documentos y nuestra IA verificará que cumplan con todos los requisitos antes de presentarlos.",
      svg: icons.camera
    },
    {
      title: "Sigue tu progreso paso a paso",
      desc: "Recibe recordatorios automáticos y avanza en tu trámite sin perder tiempo ni dinero.",
      svg: icons.checkCircle
    }
  ];

  const currentSlide = parseInt(sessionStorage.getItem('onboarding_slide') || 0);
  const slide = slides[currentSlide];

  return `
    <div class="onboarding-page animate-fade-in">
      <div class="onboarding-top">
        <div class="onboarding-dots">
          ${slides.map((_, i) => `<span class="onboarding-dot ${i === currentSlide ? 'active' : ''}" style="${i === currentSlide ? 'background-color: var(--primary); width: 24px;' : 'background-color: var(--gray-300);'}"></span>`).join('')}
        </div>
        <button id="btn-skip" class="bg-transparent border-none onboarding-skip">Saltar</button>
      </div>
      
      <div class="onboarding-illustration animate-slide-up">
        <div style="width: 120px; height: 120px; border-radius: 50%; background-color: var(--primary-light); color: var(--primary); display: flex; align-items: center; justify-content: center; transform: scale(1.5);">
          ${slide.svg}
        </div>
      </div>
      
      <div class="onboarding-content animate-slide-up" style="animation-delay: 0.1s;">
        <h2 class="onboarding-title">${slide.title}</h2>
        <p class="onboarding-desc">${slide.desc}</p>
        
        <div class="mt-xl">
          <button id="btn-next" class="btn btn-primary w-full shadow-md">
            ${currentSlide === slides.length - 1 ? 'Comenzar ahora' : 'Siguiente'}
          </button>
        </div>
      </div>
    </div>
  `;
}

export function initOnboarding() {
  const btnNext = document.getElementById('btn-next');
  const btnSkip = document.getElementById('btn-skip');
  const currentSlide = parseInt(sessionStorage.getItem('onboarding_slide') || 0);

  const finishOnboarding = () => {
    sessionStorage.removeItem('onboarding_slide');
    // If user is logged in (just registered), go to home, else login
    const isLogged = window.getState ? window.getState('user') : JSON.parse(localStorage.getItem('tramify_state') || '{}').user;
    navigate(isLogged ? '#/home' : '#/login');
  };

  if (btnNext) {
    btnNext.addEventListener('click', () => {
      if (currentSlide < 2) {
        sessionStorage.setItem('onboarding_slide', currentSlide + 1);
        // Force re-render of the component since hash doesn't change
        document.getElementById('app').innerHTML = renderOnboarding();
        initOnboarding();
      } else {
        finishOnboarding();
      }
    });
  }

  if (btnSkip) {
    btnSkip.addEventListener('click', finishOnboarding);
  }
}
