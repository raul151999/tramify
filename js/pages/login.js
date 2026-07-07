import { navigate, setState, getState } from '../app.js';
import { icons } from '../data.js';

export function renderLogin() {
  return `
    <div class="page page-no-nav flex flex-col justify-center animate-fade-in" style="min-height: 100vh; padding: 24px;">
      <div class="text-center mb-xl animate-slide-up">
        <div class="mx-auto bg-primary text-white flex align-center justify-center rounded-lg shadow-sm" style="width: 56px; height: 56px; margin: 0 auto 20px auto; border-radius: 16px;">
          ${icons.document}
        </div>
        <h2 id="auth-title" class="text-2xl font-bold mb-xs text-gray-900">Empieza ahora</h2>
        <p id="auth-subtitle" class="text-gray-500 text-sm">Ingresa a tu cuenta para continuar</p>
      </div>
      
      <div id="login-form" class="animate-slide-up" style="animation-delay: 0.1s">
        <div class="input-group" id="name-group" style="display: none;">
          <label for="name">Nombre completo</label>
          <input type="text" id="name" class="input-field" placeholder="Tu nombre" autocomplete="off">
        </div>
        
        <div class="input-group">
          <label for="email">Correo electrónico</label>
          <input type="email" id="email" class="input-field" placeholder="ejemplo@correo.com" autocomplete="off">
        </div>
        
        <div class="input-group">
          <label for="password">Contraseña</label>
          <div class="input-icon-wrapper" style="position: relative;">
            <input type="password" id="password" class="input-field" placeholder="••••••••" autocomplete="new-password">
            <button type="button" id="toggle-password" class="bg-transparent border-none text-gray-400" style="position: absolute; right: 12px; top: 50%; transform: translateY(-50%); cursor: pointer; z-index: 10; padding: 4px;">
              ${icons.eye}
            </button>
          </div>
        </div>
        
        <div class="flex flex-end mb-lg" id="forgot-password">
          <a href="#" class="text-primary text-sm font-medium text-decoration-none">¿Olvidaste tu contraseña?</a>
        </div>
        
        <div id="auth-error" class="text-sm mb-md" style="color: var(--error); display: none; text-align: center;"></div>
        
        <button type="button" id="btn-submit" class="btn btn-primary w-full shadow-md mb-md">
          Ingresar
        </button>
      </div>
      
      <div class="text-center mt-xl animate-fade-in" style="animation-delay: 0.3s;">
        <p class="text-sm text-gray-600">
          <span id="auth-toggle-text">¿No tienes cuenta?</span> <a href="#" id="auth-toggle-link" class="text-primary font-bold text-decoration-none">Regístrate</a>
        </p>
      </div>
    </div>
  `;
}

export function initLogin() {
  const form = document.getElementById('login-form');
  const togglePassword = document.getElementById('toggle-password');
  const passwordInput = document.getElementById('password');
  const nameGroup = document.getElementById('name-group');
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const authTitle = document.getElementById('auth-title');
  const authSubtitle = document.getElementById('auth-subtitle');
  const btnSubmit = document.getElementById('btn-submit');
  const forgotPassword = document.getElementById('forgot-password');
  const authToggleText = document.getElementById('auth-toggle-text');
  const authToggleLink = document.getElementById('auth-toggle-link');
  const authError = document.getElementById('auth-error');
  
  let isRegister = false;

  // Clear inputs on load
  nameInput.value = '';
  emailInput.value = '';
  passwordInput.value = '';
  
  if (togglePassword && passwordInput) {
    togglePassword.addEventListener('click', () => {
      const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
      passwordInput.setAttribute('type', type);
      togglePassword.innerHTML = type === 'password' ? icons.eye : icons.eyeOff;
    });
  }
  
  if (authToggleLink) {
    authToggleLink.addEventListener('click', (e) => {
      if (e) e.preventDefault();
      isRegister = !isRegister;
      
      // Clear inputs so the form is empty for the new mode
      nameInput.value = '';
      emailInput.value = '';
      passwordInput.value = '';
      if (authError) authError.style.display = 'none';
      
      if (isRegister) {
        nameGroup.style.display = 'block';
        nameInput.required = true;
        authTitle.textContent = 'Crea tu cuenta';
        authSubtitle.textContent = 'Regístrate para empezar a gestionar tus trámites';
        btnSubmit.textContent = 'Crear cuenta';
        forgotPassword.style.display = 'none';
        authToggleText.textContent = '¿Ya tienes cuenta?';
        authToggleLink.textContent = 'Ingresa';
      } else {
        nameGroup.style.display = 'none';
        nameInput.required = false;
        authTitle.textContent = 'Empieza ahora';
        authSubtitle.textContent = 'Ingresa a tu cuenta para continuar';
        btnSubmit.textContent = 'Ingresar';
        forgotPassword.style.display = 'flex';
        authToggleText.textContent = '¿No tienes cuenta?';
        authToggleLink.textContent = 'Regístrate';
      }
    });
    
    // Auto-switch to register mode if flag is set
    if (sessionStorage.getItem('start_register')) {
      sessionStorage.removeItem('start_register');
      authToggleLink.click();
    }
  }

  const handleAuth = () => {
    if (authError) authError.style.display = 'none';
    
    // Simple HTML5 validation fallback
    if (!emailInput.value || !passwordInput.value || (isRegister && !nameInput.value)) {
      if (authError) {
        authError.textContent = 'Por favor, completa todos los campos requeridos.';
        authError.style.display = 'block';
      }
      return;
    }
    
    const email = emailInput.value.trim().toLowerCase();
    const password = passwordInput.value;
    
    // Strict Email Validation: Must have @ and end with .com
    const emailRegex = /^[^\s@]+@[^\s@]+\.com$/;
    if (!emailRegex.test(email)) {
      if (authError) {
        authError.textContent = 'Por favor ingresa un correo válido que termine en .com (ej. correo@ejemplo.com).';
        authError.style.display = 'block';
      }
      return;
    }

    const users = getState('registeredUsers') || [];
    
    if (isRegister) {
      const exists = users.find(u => u.email === email);
      if (exists) {
        if (authError) {
          authError.textContent = 'Este correo ya está registrado. Por favor, ingresa.';
          authError.style.display = 'block';
        }
        return;
      }
      
      let name = nameInput.value.trim();
      const newUser = { name, email, password, plan: 'gratuito' };
      
      users.push(newUser);
      setState('registeredUsers', users);
      setState('user', newUser);
      
      // Explicitly initialize empty data for this new user to guarantee a clean slate
      const usersData = getState('usersData') || {};
      usersData[email] = { misTramites: [] };
      setState('usersData', usersData);
      
      // Go to onboarding directly
      navigate('#/onboarding');
    } else {
      const user = users.find(u => u.email === email);
      if (!user) {
        if (authError) {
          authError.textContent = 'Este correo no está registrado. Por favor, regístrate primero.';
          authError.style.display = 'block';
        }
        return;
      }
      
      if (user.password !== password) {
        if (authError) {
          authError.textContent = 'Contraseña incorrecta.';
          authError.style.display = 'block';
        }
        return;
      }
      
      setState('user', user);
      navigate('#/home');
    }
  };

  // Trigger on button click
  if (btnSubmit) {
    btnSubmit.addEventListener('click', (e) => {
      e.preventDefault();
      handleAuth();
    });
  }

  // Allow 'Enter' key inside inputs to trigger auth
  if (form) {
    form.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleAuth();
      }
    });
  }
}

