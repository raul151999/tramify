import { navigate, getState, setState } from '../app.js';
import { chatFlows, icons } from '../data.js';
import { renderHeader } from '../components/header.js';

export function renderChat() {
  // Always start fresh for demo purposes
  const messages = getState('chat_messages') || [
    { type: 'bot', text: 'Hola, soy tu asistente de trámites. **¿En qué puedo ayudarte hoy?**' }
  ];
  
  let html = `
    <div class="page page-no-nav flex flex-col h-screen" style="height: 100vh; overflow: hidden; padding-bottom: 0;">
      ${renderHeader({ title: 'Asistente Tramify', showBack: true, rightIcon: icons.info, rightAction: '#/profile' })}
      
      <div class="chat-container" style="flex: 1; display: flex; flex-direction: column; overflow: hidden; background-color: var(--white);">
        <div id="chat-messages" class="chat-messages" style="flex: 1; overflow-y: auto; padding: 20px; display: flex; flex-direction: column; gap: 16px;">
  `;
  
  // Render messages
  messages.forEach(msg => {
    if (msg.type === 'bot') {
      html += renderBotMessage(msg);
    } else {
      html += renderUserMessage(msg);
    }
  });
  
  html += `
        </div>
        
        <div id="typing-indicator" class="typing-indicator hidden" style="padding: 0 20px 10px 20px; display: none; align-items: center; gap: 6px;">
          <div class="w-8 h-8 rounded-full bg-secondary text-white flex align-center justify-center font-bold text-xs mr-sm" style="width: 32px; height: 32px; border-radius: 50%; flex-shrink: 0; background-color: var(--secondary); display: flex; justify-content: center; align-items: center; font-size: 12px; margin-right: 8px;">T</div>
          <div style="background-color: var(--gray-100); padding: 12px 16px; border-radius: 16px 16px 16px 0; display: flex; gap: 4px;">
            <div class="typing-dot" style="width: 6px; height: 6px; background: var(--gray-400); border-radius: 50%; animation: typingBounce 1.4s infinite ease-in-out both;"></div>
            <div class="typing-dot" style="width: 6px; height: 6px; background: var(--gray-400); border-radius: 50%; animation: typingBounce 1.4s infinite ease-in-out both; animation-delay: 0.16s;"></div>
            <div class="typing-dot" style="width: 6px; height: 6px; background: var(--gray-400); border-radius: 50%; animation: typingBounce 1.4s infinite ease-in-out both; animation-delay: 0.32s;"></div>
          </div>
        </div>
        
        <div class="chat-input-area" style="padding: 12px 16px; border-top: 1px solid var(--gray-200); display: flex; align-items: center; gap: 8px; background: white; padding-bottom: max(12px, env(safe-area-inset-bottom));">
          <button class="text-gray-400 bg-transparent border-none" style="padding: 8px;">${icons.attach}</button>
          <input type="text" id="chat-input" class="chat-input" placeholder="Escribe tu mensaje..." style="flex: 1; padding: 12px 16px; border: 1px solid var(--gray-200); border-radius: var(--radius-full); outline: none; font-family: inherit;">
          <button id="chat-send" class="chat-send" style="width: 40px; height: 40px; border-radius: 50%; background: var(--primary); color: white; border: none; display: flex; align-items: center; justify-content: center; cursor: pointer;">
            ${icons.send}
          </button>
        </div>
      </div>
    </div>
  `;
  
  return html;
}

function renderBotMessage(msg) {
  let content = msg.text ? `<div style="background-color: var(--gray-50); border-radius: 0 16px 16px 16px; padding: 14px 16px; max-width: 280px; font-size: 14px; line-height: 1.5; color: var(--gray-900);">${formatText(msg.text)}</div>` : '';
  
  if (msg.options) {
    content += `<div class="mt-sm flex flex-col gap-sm w-full" style="max-width: 280px;">`;
    msg.options.forEach(opt => {
      content += `<button class="chat-option-btn" data-next="${opt.nextNode}" data-flow="${opt.flowId || ''}" style="padding: 12px 16px; border: 1px solid var(--primary); color: var(--primary); background: transparent; border-radius: var(--radius-md); font-size: 14px; font-weight: 500; text-align: left; cursor: pointer; transition: all 0.2s;">${opt.text}</button>`;
    });
    content += `</div>`;
  }
  
  if (msg.guideCard) {
    content += `
      <div class="guide-card mt-sm animate-fade-scale" style="background-color: var(--secondary); border-radius: var(--radius-lg); padding: 16px; color: white; max-width: 280px;">
        <h4 style="font-size: 16px; font-weight: 700; margin-bottom: 4px;">${msg.guideCard.title}</h4>
        <p style="font-size: 13px; color: rgba(255,255,255,0.7); margin-bottom: 12px;">${msg.guideCard.subtitle}</p>
        <div style="display: flex; flex-direction: column; gap: 8px;">
    `;
    
    msg.guideCard.items.forEach(item => {
      content += `
          <div style="display: flex; align-items: center; gap: 10px; padding: 8px 0; border-top: 1px solid rgba(255,255,255,0.15);">
            <div style="color: var(--primary-light);">${icons[item.icon] || icons.info}</div>
            <div>
              <div style="font-size: 12px; color: rgba(255,255,255,0.6);">${item.label}</div>
              <div style="font-size: 14px; font-weight: 600;">${item.value}</div>
            </div>
          </div>
      `;
    });
    
    content += `</div></div>`;
  }
  
  if (msg.actionButtons) {
    content += `<div class="action-buttons flex gap-sm mt-sm animate-slide-up" style="max-width: 280px;">`;
    msg.actionButtons.forEach(btn => {
      if (btn.action === 'navigate') {
        content += `<button class="btn btn-${btn.style === 'primary' ? 'primary' : 'secondary'}" style="flex: 1; padding: 10px; font-size: 13px;" onclick="navigate('${btn.route}')">${btn.text}</button>`;
      } else {
        content += `<button class="chat-action-msg-btn btn btn-${btn.style === 'primary' ? 'primary' : 'secondary'}" data-next="${btn.nextNode}" style="flex: 1; padding: 10px; font-size: 13px;">${btn.text}</button>`;
      }
    });
    content += `</div>`;
  }
  
  // Suggestion chips at start
  if (msg.suggestions) {
    content += `
      <div class="mt-md flex flex-col align-center">
        <span class="text-xs text-gray-400 mb-sm">Sugerencias rápidas</span>
        <div class="flex flex-wrap justify-center gap-sm">
    `;
    msg.suggestions.forEach(sug => {
      content += `<button class="chip chat-suggestion-btn" data-flow="${sug.flowId}" style="padding: 8px 14px; border-radius: var(--radius-full); border: 1.5px solid var(--gray-200); background: white; font-size: 13px;">${sug.text}</button>`;
    });
    content += `</div></div>`;
  }

  return `
    <div class="message-bot animate-slide-up" style="display: flex; gap: 10px; align-items: flex-start;">
      <div class="message-bot-avatar" style="width: 36px; height: 36px; border-radius: 50%; background-color: var(--secondary); color: white; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 14px; flex-shrink: 0;">T</div>
      <div style="display: flex; flex-direction: column;">
        ${content}
      </div>
    </div>
  `;
}

function renderUserMessage(msg) {
  return `
    <div class="message-user animate-slide-up" style="display: flex; justify-content: flex-end;">
      <div class="message-user-bubble" style="background-color: var(--primary); color: white; border-radius: 16px 16px 0 16px; padding: 14px 16px; max-width: 280px; font-size: 14px; line-height: 1.5;">
        ${msg.text}
      </div>
    </div>
  `;
}

function formatText(text) {
  // Simple markdown-like formatter for **bold**
  return text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
}

export function initChat() {
  const messagesContainer = document.getElementById('chat-messages');
  const input = document.getElementById('chat-input');
  const sendBtn = document.getElementById('chat-send');
  const typingIndicator = document.getElementById('typing-indicator');
  
  // Track current flow state
  let currentFlow = null;
  let currentFlowId = null;
  
  // If first time, render suggestions manually here since they are not in state
  const stateMessages = getState('chat_messages');
  if (!stateMessages || stateMessages.length === 1) {
    const firstMsg = document.querySelector('.message-bot > div:last-child');
    if (firstMsg && !firstMsg.querySelector('.chat-suggestion-btn')) {
      const suggestionsHTML = `
        <div class="mt-md flex flex-col align-center w-full" style="max-width: 280px;">
          <span class="text-xs text-gray-400 mb-sm">Sugerencias rápidas</span>
          <div class="flex flex-wrap justify-center gap-sm">
            ${chatFlows.initialSuggestions.map(s => 
              `<button class="chip chat-suggestion-btn" data-flow="${s.flowId}" style="padding: 8px 14px; border-radius: var(--radius-full); border: 1.5px solid var(--gray-200); background: white; font-size: 13px;">${s.text}</button>`
            ).join('')}
          </div>
        </div>
      `;
      firstMsg.insertAdjacentHTML('beforeend', suggestionsHTML);
      setupOptionListeners();
    }
  }

  function scrollToBottom() {
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  }
  
  scrollToBottom();

  function simulateTypingAndRespond(nodeData) {
    typingIndicator.style.display = 'flex';
    scrollToBottom();
    
    setTimeout(() => {
      typingIndicator.style.display = 'none';
      
      const botMsgHtml = renderBotMessage(nodeData);
      typingIndicator.insertAdjacentHTML('beforebegin', botMsgHtml);
      scrollToBottom();
      setupOptionListeners();
      
      if (nodeData.followUp) {
        setTimeout(() => {
          typingIndicator.style.display = 'flex';
          scrollToBottom();
          setTimeout(() => {
            typingIndicator.style.display = 'none';
            const followUpHtml = renderBotMessage(nodeData.followUp);
            typingIndicator.insertAdjacentHTML('beforebegin', followUpHtml);
            scrollToBottom();
            setupOptionListeners();
          }, 1000);
        }, 1500);
      }
      
      if (nodeData.redirect) {
        setTimeout(() => {
          navigate(nodeData.redirect);
        }, 2000);
      }
      
    }, 1000 + Math.random() * 800); // 1-1.8s typing delay
  }

  function handleUserInput(text, isSilent = false) {
    if (!text.trim()) return;
    
    if (!isSilent) {
      const userHtml = renderUserMessage({ text });
      typingIndicator.insertAdjacentHTML('beforebegin', userHtml);
      scrollToBottom();
    }
    
    // Keyword matching logic
    const lowerText = text.toLowerCase();
    
    if (!currentFlowId) {
      // Try to match a flow
      let matchedFlow = 'default';
      
      if (lowerText.includes('empresa') || lowerText.includes('constituir') || lowerText.includes('negocio')) {
        matchedFlow = 'constituir-empresa';
      } else if (lowerText.includes('municipal') || lowerText.includes('subsanar') || lowerText.includes('licencia de func')) {
        matchedFlow = 'requerimiento-municipal';
      } else if (lowerText.includes('poder') || lowerText.includes('notarial')) {
        matchedFlow = 'poder-notarial';
      } else if (lowerText.includes('validar') || lowerText.includes('documento')) {
        matchedFlow = 'validar-documentos';
      } else if (lowerText.includes('trámite') || lowerText.includes('progreso')) {
        matchedFlow = 'ver-tramites';
      } else if (lowerText.includes('licencia') || lowerText.includes('conducir') || lowerText.includes('brevete')) {
        matchedFlow = 'licencia-conducir';
      } else if (lowerText.includes('antecedentes') || lowerText.includes('penales') || lowerText.includes('policiales')) {
        matchedFlow = 'antecedentes-penales';
      } else if (lowerText.includes('ruc') || lowerText.includes('sunat')) {
        matchedFlow = 'obtener-ruc';
      } else if (lowerText.includes('pasaporte') || lowerText.includes('migraciones')) {
        matchedFlow = 'pasaporte';
      } else if (lowerText.includes('partida') || lowerText.includes('nacimiento') || lowerText.includes('reniec')) {
        matchedFlow = 'partida-nacimiento';
      }
      
      currentFlowId = matchedFlow;
      currentFlow = chatFlows[matchedFlow];
      simulateTypingAndRespond(currentFlow.start);
    } else {
      // Free text inside a flow doesn't work well without NLP, just give a generic fallback or repeat current step
      simulateTypingAndRespond({
        text: 'Para ayudarte mejor con este trámite, por favor selecciona una de las opciones mostradas arriba, o dime "cancelar" para empezar otro trámite.'
      });
      if (lowerText.includes('cancelar')) {
        currentFlowId = null;
        currentFlow = null;
      }
    }
  }

  function setupOptionListeners() {
    // Suggestion chips
    document.querySelectorAll('.chat-suggestion-btn').forEach(btn => {
      // only add once
      if (btn.dataset.listening) return;
      btn.dataset.listening = 'true';
      
      btn.addEventListener('click', (e) => {
        const text = e.target.innerText;
        const flowId = e.target.getAttribute('data-flow');
        
        // Remove suggestions from view
        const suggContainer = e.target.closest('.mt-md');
        if (suggContainer) suggContainer.remove();
        
        // Add user message
        const userHtml = renderUserMessage({ text });
        typingIndicator.insertAdjacentHTML('beforebegin', userHtml);
        
        // Start flow
        currentFlowId = flowId;
        currentFlow = chatFlows[flowId];
        simulateTypingAndRespond(currentFlow.start);
      });
    });
    
    // Regular options
    document.querySelectorAll('.chat-option-btn').forEach(btn => {
      if (btn.dataset.listening) return;
      btn.dataset.listening = 'true';
      
      btn.addEventListener('click', (e) => {
        const text = e.target.innerText;
        const nextNodeId = e.target.getAttribute('data-next');
        const nextFlowId = e.target.getAttribute('data-flow');
        
        // Hide options container
        e.target.closest('.flex-col.gap-sm').style.display = 'none';
        
        // Add user message
        const userHtml = renderUserMessage({ text });
        typingIndicator.insertAdjacentHTML('beforebegin', userHtml);
        
        if (nextFlowId) {
          currentFlowId = nextFlowId;
          currentFlow = chatFlows[nextFlowId];
          simulateTypingAndRespond(currentFlow.start);
        } else if (nextNodeId && currentFlow && currentFlow[nextNodeId]) {
          // Special logic to create a new procedure when "iniciar" is hit
          if (nextNodeId === 'iniciar') {
            const state = getState('misTramites') || [];
            const newId = 'nuevo-tramite-' + Date.now();
            state.push({
              id: newId,
              name: 'Constitución de EIRL',
              entity: 'SUNARP - SUNAT',
              status: 'Pendiente',
              progress: 0,
              currentStep: 'Paso 1: Reunir documentos',
              color: 'var(--primary)'
            });
            setState('misTramites', state);
            
            // Also initialize steps for it
            const stepsState = getState('tramiteSteps') || {};
            stepsState[newId] = [
              { number: 1, title: 'Reunir documentos', desc: 'Sube los documentos requeridos', status: 'current', actionText: 'Requerimos tus documentos para avanzar', primaryAction: {text: 'Subir documentos', route: '#/documents'} },
              { number: 2, title: 'Reserva de nombre', desc: 'Trámite en SUNARP', status: 'pending' },
              { number: 3, title: 'Apertura de cuenta', desc: 'Depósito de capital', status: 'pending' }
            ];
            setState('tramiteSteps', stepsState);
            
            // Update the chat node's followUp route to point to the new detail page
            const node = JSON.parse(JSON.stringify(currentFlow[nextNodeId]));
            if (node.followUp && node.followUp.actionButtons && node.followUp.actionButtons[0]) {
               node.followUp.actionButtons[0].route = '#/tramite/' + newId;
               node.followUp.actionButtons[0].text = 'Ver mi nuevo trámite';
            }
            simulateTypingAndRespond(node);
          } else {
            simulateTypingAndRespond(currentFlow[nextNodeId]);
          }
        }
      });
    });
    
    // Action buttons inside follow-ups
    document.querySelectorAll('.chat-action-msg-btn').forEach(btn => {
      if (btn.dataset.listening) return;
      btn.dataset.listening = 'true';
      
      btn.addEventListener('click', (e) => {
        const text = e.target.innerText;
        const nextNodeId = e.target.getAttribute('data-next');
        
        // Add user message
        const userHtml = renderUserMessage({ text });
        typingIndicator.insertAdjacentHTML('beforebegin', userHtml);
        
        if (nextNodeId && currentFlow && currentFlow[nextNodeId]) {
          simulateTypingAndRespond(currentFlow[nextNodeId]);
        }
      });
    });
  }

  // Input event listeners
  if (sendBtn && input) {
    sendBtn.addEventListener('click', () => {
      const text = input.value;
      input.value = '';
      handleUserInput(text);
    });
    
    input.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        const text = input.value;
        input.value = '';
        handleUserInput(text);
      }
    });
  }
  
  setupOptionListeners();
}
