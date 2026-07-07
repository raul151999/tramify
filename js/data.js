// =============================================
// data.js — Datos simulados para Tramify
// =============================================

// --- Usuario por defecto ---
export const defaultUser = {
  name: 'Carlos',
  email: 'carlos@ejemplo.com',
  plan: 'gratuito'
};

// --- Trámites frecuentes ---
export const tramitesFrecuentes = [
  {
    id: 'constitucion-empresa',
    name: 'Constitución de empresa',
    entity: 'SUNARP - SUNAT',
    priority: 'Alta',
    icon: 'building'
  },
  {
    id: 'subsanacion-municipal',
    name: 'Subsanación municipal',
    entity: 'Municipalidad',
    priority: 'Media',
    icon: 'cityHall'
  },
  {
    id: 'licencia-conducir',
    name: 'Licencia de conducir',
    entity: 'MTC',
    priority: 'Alta',
    icon: 'car'
  },
  {
    id: 'antecedentes-penales',
    name: 'Certificado de antecedentes',
    entity: 'Policía Nacional',
    priority: 'Baja',
    icon: 'shield'
  }
];

// --- Mis trámites activos ---
export const misTramites = [
  {
    id: 'constitucion-empresa',
    name: 'Constitución de empresa',
    entity: 'SUNARP - SUNAT',
    status: 'En progreso',
    progress: 60,
    currentStep: 'Escritura pública en notaría',
    color: '#3B82F6'
  },
  {
    id: 'lic-001',
    name: 'Licencia de conducir',
    entity: 'MTC',
    status: 'En progreso',
    progress: 40,
    currentStep: 'Examen médico',
    color: '#8B5CF6'
  },
  {
    id: 'antecedentes-001',
    name: 'Certificado de antecedentes',
    entity: 'Policía Nacional',
    status: 'Pendiente',
    progress: 10,
    currentStep: 'Solicitud en línea',
    color: '#F59E0B'
  }
];

// --- Pasos detallados por trámite ---
export const tramiteSteps = {
  'constitucion-empresa': [
    {
      step: 1,
      title: 'Búsqueda y reserva de nombre',
      description: 'Verificar disponibilidad del nombre en SUNARP y reservarlo por 30 días.',
      status: 'completed',
      expanded: false,
      date: '15 Jun 2026'
    },
    {
      step: 2,
      title: 'Elaboración de minuta',
      description: 'Redactar la minuta con los datos de los socios, capital y objeto social.',
      status: 'completed',
      expanded: false,
      date: '20 Jun 2026'
    },
    {
      step: 3,
      title: 'Escritura pública en notaría',
      description: 'Elevar la minuta a escritura pública ante un notario. Presentar DNI de todos los socios.',
      status: 'current',
      expanded: true,
      date: 'En curso'
    },
    {
      step: 4,
      title: 'Inscripción en SUNARP',
      description: 'Registrar la empresa en Registros Públicos para obtener la partida electrónica.',
      status: 'pending',
      expanded: false,
      date: 'Pendiente'
    },
    {
      step: 5,
      title: 'Obtención de RUC en SUNAT',
      description: 'Inscribir la empresa en SUNAT y obtener el Registro Único de Contribuyente.',
      status: 'pending',
      expanded: false,
      date: 'Pendiente'
    }
  ],
  'lic-001': [
    {
      step: 1,
      title: 'Recopilación de requisitos',
      description: 'Reunir DNI vigente, recibo de pago y certificado de salud.',
      status: 'completed',
      expanded: false,
      date: '25 Jun 2026'
    },
    {
      step: 2,
      title: 'Examen médico',
      description: 'Pasar el examen médico en un centro autorizado por el MTC.',
      status: 'current',
      expanded: true,
      date: 'En curso'
    },
    {
      step: 3,
      title: 'Curso de manejo',
      description: 'Completar las horas de instrucción teórica y práctica en una escuela autorizada.',
      status: 'pending',
      expanded: false,
      date: 'Pendiente'
    },
    {
      step: 4,
      title: 'Examen de conocimientos',
      description: 'Aprobar el examen teórico sobre normas de tránsito.',
      status: 'pending',
      expanded: false,
      date: 'Pendiente'
    },
    {
      step: 5,
      title: 'Examen de manejo práctico',
      description: 'Aprobar la evaluación de manejo en circuito y vía pública.',
      status: 'pending',
      expanded: false,
      date: 'Pendiente'
    }
  ]
};

// --- Checklists de requisitos ---
export const checklists = {
  'licencia-conducir': [
    { id: 'lc-1', text: 'DNI vigente (original y copia)', done: true },
    { id: 'lc-2', text: 'Certificado médico de establecimiento autorizado', done: true },
    { id: 'lc-3', text: 'Certificado de estudios (escuela de conductores)', done: true },
    { id: 'lc-4', text: 'Recibo de pago de derechos', done: true },
    { id: 'lc-5', text: 'Declaración jurada de domicilio', done: false },
    { id: 'lc-6', text: 'Foto tamaño pasaporte (fondo blanco)', done: false }
  ],
  'constitucion-empresa': [
    { id: 'ce-1', text: 'DNI de todos los socios (original y copia)', done: true },
    { id: 'ce-2', text: 'Reserva de nombre aprobada (SUNARP)', done: true },
    { id: 'ce-3', text: 'Minuta de constitución firmada', done: true },
    { id: 'ce-4', text: 'Depósito del capital social en banco', done: false },
    { id: 'ce-5', text: 'Escritura pública notarial', done: false },
    { id: 'ce-6', text: 'Formulario de inscripción SUNAT', done: false }
  ]
};

// --- Documentos para validación ---
export const documentosValidacion = [
  {
    id: 'doc-1',
    name: 'DNI - Anverso',
    type: 'Documento de identidad',
    status: 'validado',
    date: '28 Jun 2026',
    icon: 'idCard'
  },
  {
    id: 'doc-2',
    name: 'DNI - Reverso',
    type: 'Documento de identidad',
    status: 'validado',
    date: '28 Jun 2026',
    icon: 'idCard'
  },
  {
    id: 'doc-3',
    name: 'Certificado médico',
    type: 'Certificado',
    status: 'subido',
    date: '01 Jul 2026',
    icon: 'fileText'
  },
  {
    id: 'doc-4',
    name: 'Recibo de pago',
    type: 'Comprobante',
    status: 'pendiente',
    date: null,
    icon: 'money'
  },
  {
    id: 'doc-5',
    name: 'Declaración jurada',
    type: 'Declaración',
    status: 'pendiente',
    date: null,
    icon: 'document'
  }
];

// --- Planes de suscripción ---
export const planes = [
  {
    id: 'gratuito',
    name: 'Gratuito',
    price: 0,
    currency: 'S/',
    period: 'mes',
    description: 'Para empezar sin compromiso',
    features: [
      '1 trámite activo',
      'Chat básico con IA',
      'Checklist de requisitos',
      'Seguimiento básico'
    ],
    highlighted: false,
    buttonText: 'Plan actual'
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 19.90,
    currency: 'S/',
    period: 'mes',
    description: 'Para quienes necesitan más',
    features: [
      'Trámites ilimitados',
      'Chat IA avanzado con guías paso a paso',
      'Validación de documentos con IA',
      'Notificaciones y recordatorios',
      'Soporte prioritario'
    ],
    highlighted: true,
    badge: 'Más popular',
    buttonText: 'Elegir Pro'
  },
  {
    id: 'empresas',
    name: 'Empresas',
    price: 79,
    currency: 'S/',
    period: 'mes',
    description: 'Para equipos y negocios',
    features: [
      'Todo lo de Pro',
      'Hasta 10 usuarios',
      'Panel de administración',
      'Trámites corporativos',
      'API de integración',
      'Soporte dedicado 24/7'
    ],
    highlighted: false,
    buttonText: 'Contactar ventas'
  }
];

// --- Flujos de chat con IA (árbol de decisión) ---
export const chatFlows = {
  initialSuggestions: [
    { text: 'Constituir una empresa', flowId: 'constituir-empresa' },
    { text: 'Requerimiento municipal', flowId: 'requerimiento-municipal' },
    { text: 'Poder notarial', flowId: 'poder-notarial' },
    { text: 'Validar documentos', flowId: 'validar-documentos' },
    { text: 'Ver mis trámites', flowId: 'ver-tramites' },
    { text: 'Licencia de conducir', flowId: 'licencia-conducir' },
    { text: 'Antecedentes penales', flowId: 'antecedentes-penales' },
    { text: 'Obtener RUC', flowId: 'obtener-ruc' },
    { text: 'Pasaporte', flowId: 'pasaporte' },
    { text: 'Partida de nacimiento', flowId: 'partida-nacimiento' }
  ],

  // 1. Constituir empresa
  'constituir-empresa': {
    start: {
      botMessage: '¡Perfecto! Te ayudo con la constitución de tu empresa. ¿Qué tipo de empresa deseas constituir?',
      options: [
        { text: 'EIRL (Empresa Individual)', nextNode: 'eirl' },
        { text: 'SAC (Sociedad Anónima Cerrada)', nextNode: 'sac' },
        { text: 'SRL (Sociedad de Resp. Limitada)', nextNode: 'srl' },
        { text: 'No estoy seguro', nextNode: 'no-seguro' }
      ]
    },
    eirl: {
      botMessage: 'Excelente elección para un emprendedor individual. Aquí tienes la guía para constituir una EIRL:',
      options: null,
      guideCard: {
        title: 'Constitución de EIRL',
        subtitle: 'Empresa Individual de Responsabilidad Limitada',
        items: [
          { icon: 'building', label: 'Entidades', value: 'SUNARP, SUNAT, Notaría' },
          { icon: 'document', label: 'Documentos', value: 'DNI, Minuta, Escritura pública' },
          { icon: 'money', label: 'Costo aprox.', value: 'S/ 350 - S/ 500' },
          { icon: 'clock', label: 'Tiempo estimado', value: '15 - 20 días hábiles' }
        ]
      },
      followUp: {
        botMessage: '¿Te gustaría que valide tus documentos para este trámite?',
        actionButtons: [
          { text: 'Sí, validar documentos', action: 'navigate', route: '#/documents' },
          { text: 'Ver checklist de requisitos', action: 'message', nextNode: 'checklist-eirl' }
        ]
      }
    },
    sac: {
      botMessage: 'La SAC es ideal para 2 a 20 socios. Aquí tienes la guía:',
      options: null,
      guideCard: {
        title: 'Constitución de SAC',
        subtitle: 'Sociedad Anónima Cerrada',
        items: [
          { icon: 'building', label: 'Entidades', value: 'SUNARP, SUNAT, Notaría, Banco' },
          { icon: 'document', label: 'Documentos', value: 'DNI socios, Minuta, Estatuto, Escritura' },
          { icon: 'money', label: 'Costo aprox.', value: 'S/ 500 - S/ 800' },
          { icon: 'clock', label: 'Tiempo estimado', value: '20 - 30 días hábiles' }
        ]
      },
      followUp: {
        botMessage: '¿Deseas que valide los documentos de todos los socios?',
        actionButtons: [
          { text: 'Sí, validar documentos', action: 'navigate', route: '#/documents' },
          { text: 'Quiero más información', action: 'message', nextNode: 'info-sac' }
        ]
      }
    },
    srl: {
      botMessage: 'La SRL es una buena opción para pequeñas y medianas empresas. Aquí va la guía:',
      options: null,
      guideCard: {
        title: 'Constitución de SRL',
        subtitle: 'Sociedad de Responsabilidad Limitada',
        items: [
          { icon: 'building', label: 'Entidades', value: 'SUNARP, SUNAT, Notaría' },
          { icon: 'document', label: 'Documentos', value: 'DNI socios, Minuta, Escritura pública' },
          { icon: 'money', label: 'Costo aprox.', value: 'S/ 450 - S/ 700' },
          { icon: 'clock', label: 'Tiempo estimado', value: '15 - 25 días hábiles' }
        ]
      },
      followUp: {
        botMessage: '¿Te gustaría validar tus documentos ahora?',
        actionButtons: [
          { text: 'Sí, validar documentos', action: 'navigate', route: '#/documents' },
          { text: 'No por ahora', action: 'message', nextNode: 'despedida' }
        ]
      }
    },
    'no-seguro': {
      botMessage: '¡No te preocupes! Te explico brevemente cada tipo:\n\n• **EIRL**: Un solo dueño, responsabilidad limitada al capital.\n• **SAC**: De 2 a 20 socios, ideal para negocios familiares.\n• **SRL**: Similar a SAC pero con participaciones en vez de acciones.\n\n¿Cuál te interesa?',
      options: [
        { text: 'EIRL', nextNode: 'eirl' },
        { text: 'SAC', nextNode: 'sac' },
        { text: 'SRL', nextNode: 'srl' }
      ]
    },
    'checklist-eirl': {
      botMessage: 'Estos son los documentos que necesitas para una EIRL:\n\n✅ DNI vigente (original y copia)\n✅ Reserva de nombre en SUNARP\n✅ Minuta de constitución\n✅ Depósito de capital en banco\n✅ Escritura pública\n✅ Formulario SUNAT\n\n¿Deseas iniciar este trámite?',
      options: [
        { text: 'Sí, iniciar trámite', nextNode: 'iniciar' },
        { text: 'Validar mis documentos', nextNode: 'validar' }
      ]
    },
    'info-sac': {
      botMessage: 'La SAC requiere un mínimo de 2 socios y máximo 20. Cada socio aporta capital y tiene acciones proporcionales. El directorio es opcional si tiene menos de 20 socios.',
      options: null,
      followUp: {
        botMessage: '¿Quieres empezar con el trámite?',
        actionButtons: [
          { text: 'Sí, iniciar', action: 'navigate', route: '#/tramites' },
          { text: 'Tengo otra consulta', action: 'message', nextNode: 'otra-consulta' }
        ]
      }
    },
    iniciar: {
      botMessage: '¡Genial! He creado el trámite "Constitución de EIRL" en tu panel. Puedes ver los pasos y avanzar desde ahí. 🚀',
      options: null,
      followUp: {
        botMessage: '',
        actionButtons: [
          { text: 'Ver mis trámites', action: 'navigate', route: '#/tramites' }
        ]
      }
    },
    validar: {
      botMessage: 'Te llevo a la sección de validación de documentos.',
      options: null,
      redirect: '#/documents'
    },
    despedida: {
      botMessage: '¡Entendido! Cuando estés listo, puedes volver a consultarme. Estoy aquí para ayudarte. 😊',
      options: null
    },
    'otra-consulta': {
      botMessage: '¡Claro! ¿En qué más puedo ayudarte?',
      options: [
        { text: 'Otro trámite', nextNode: null },
        { text: 'Validar documentos', nextNode: 'validar' }
      ]
    }
  },

  // 2. Requerimiento municipal
  'requerimiento-municipal': {
    start: {
      botMessage: 'Te ayudo con tu trámite municipal. ¿Qué tipo de requerimiento necesitas?',
      options: [
        { text: 'Subsanación de observaciones', nextNode: 'subsanacion' },
        { text: 'Licencia de funcionamiento', nextNode: 'licencia-func' },
        { text: 'Certificado de zonificación', nextNode: 'zonificacion' },
        { text: 'Otro requerimiento', nextNode: 'otro' }
      ]
    },
    subsanacion: {
      botMessage: 'Aquí tienes la guía para subsanar observaciones municipales:',
      options: null,
      guideCard: {
        title: 'Subsanación municipal',
        subtitle: 'Corrección de observaciones en expediente',
        items: [
          { icon: 'cityHall', label: 'Entidad', value: 'Municipalidad distrital/provincial' },
          { icon: 'document', label: 'Documentos', value: 'Cargo de notificación, documentos corregidos' },
          { icon: 'money', label: 'Costo aprox.', value: 'S/ 0 - S/ 50 (según municipio)' },
          { icon: 'clock', label: 'Plazo', value: '10 días hábiles desde notificación' }
        ]
      }
    },
    'licencia-func': {
      botMessage: 'Aquí tienes la guía para obtener la licencia de funcionamiento:',
      options: null,
      guideCard: {
        title: 'Licencia de funcionamiento',
        subtitle: 'Autorización para operar un negocio',
        items: [
          { icon: 'cityHall', label: 'Entidad', value: 'Municipalidad del distrito' },
          { icon: 'document', label: 'Documentos', value: 'Solicitud, DNI, vigencia de poder, ITSDC' },
          { icon: 'money', label: 'Costo aprox.', value: 'S/ 100 - S/ 400' },
          { icon: 'clock', label: 'Tiempo estimado', value: '15 días hábiles' }
        ]
      }
    },
    zonificacion: {
      botMessage: 'Aquí tienes la guía del certificado de zonificación:',
      options: null,
      guideCard: {
        title: 'Certificado de zonificación',
        subtitle: 'Verificación de uso de suelo compatible',
        items: [
          { icon: 'cityHall', label: 'Entidad', value: 'Municipalidad provincial' },
          { icon: 'document', label: 'Documentos', value: 'Solicitud, plano de ubicación, título de propiedad' },
          { icon: 'money', label: 'Costo aprox.', value: 'S/ 50 - S/ 150' },
          { icon: 'clock', label: 'Tiempo estimado', value: '7 - 10 días hábiles' }
        ]
      }
    },
    otro: {
      botMessage: 'Cuéntame más sobre tu requerimiento municipal y te orientaré con los pasos a seguir. Puedes escribirme el detalle.',
      options: null
    }
  },

  // 3. Poder notarial
  'poder-notarial': {
    start: {
      botMessage: '¡Claro! ¿Qué tipo de poder notarial necesitas?',
      options: [
        { text: 'Poder general', nextNode: 'general' },
        { text: 'Poder especial', nextNode: 'especial' },
        { text: 'Poder fuera de registro', nextNode: 'fuera-registro' },
        { text: 'No estoy seguro', nextNode: 'no-seguro' }
      ]
    },
    general: {
      botMessage: 'Aquí tienes la guía para un poder general:',
      options: null,
      guideCard: {
        title: 'Poder general',
        subtitle: 'Autorización amplia para representar en actos diversos',
        items: [
          { icon: 'building', label: 'Entidad', value: 'Notaría, SUNARP' },
          { icon: 'document', label: 'Documentos', value: 'DNI otorgante y apoderado, datos del poder' },
          { icon: 'money', label: 'Costo aprox.', value: 'S/ 200 - S/ 500' },
          { icon: 'clock', label: 'Tiempo estimado', value: '3 - 5 días hábiles' }
        ]
      }
    },
    especial: {
      botMessage: 'Aquí tienes la guía para un poder especial:',
      options: null,
      guideCard: {
        title: 'Poder especial',
        subtitle: 'Autorización para un acto jurídico específico',
        items: [
          { icon: 'building', label: 'Entidad', value: 'Notaría, SUNARP (si inscrito)' },
          { icon: 'document', label: 'Documentos', value: 'DNI, detalle del acto específico' },
          { icon: 'money', label: 'Costo aprox.', value: 'S/ 150 - S/ 350' },
          { icon: 'clock', label: 'Tiempo estimado', value: '2 - 4 días hábiles' }
        ]
      }
    },
    'fuera-registro': {
      botMessage: 'El poder fuera de registro no se inscribe en SUNARP. Aquí la guía:',
      options: null,
      guideCard: {
        title: 'Poder fuera de registro',
        subtitle: 'Poder notarial sin inscripción registral',
        items: [
          { icon: 'building', label: 'Entidad', value: 'Notaría' },
          { icon: 'document', label: 'Documentos', value: 'DNI otorgante y apoderado' },
          { icon: 'money', label: 'Costo aprox.', value: 'S/ 80 - S/ 200' },
          { icon: 'clock', label: 'Tiempo estimado', value: '1 - 2 días hábiles' }
        ]
      }
    },
    'no-seguro': {
      botMessage: 'Te explico la diferencia:\n\n• **General**: Autoriza múltiples actos (cobrar, vender, firmar).\n• **Especial**: Solo para un acto concreto (ej: vender un inmueble).\n• **Fuera de registro**: No se inscribe en SUNARP, más rápido y económico.\n\n¿Cuál necesitas?',
      options: [
        { text: 'General', nextNode: 'general' },
        { text: 'Especial', nextNode: 'especial' },
        { text: 'Fuera de registro', nextNode: 'fuera-registro' }
      ]
    }
  },

  // 4. Validar documentos
  'validar-documentos': {
    start: {
      botMessage: 'Te llevo a la sección de validación de documentos donde puedes subir tus archivos para que nuestra IA los verifique.',
      options: null,
      redirect: '#/documents'
    }
  },

  // 5. Ver trámites
  'ver-tramites': {
    start: {
      botMessage: 'Te muestro tus trámites en curso.',
      options: null,
      redirect: '#/tramites'
    }
  },

  // 6. Licencia de conducir
  'licencia-conducir': {
    start: {
      botMessage: '¡Te ayudo con tu licencia de conducir! ¿Qué categoría necesitas?',
      options: [
        { text: 'Categoría A-I (motos)', nextNode: 'a1' },
        { text: 'Categoría B (automóviles)', nextNode: 'b' },
        { text: 'Renovación de licencia', nextNode: 'renovacion' },
        { text: 'No estoy seguro', nextNode: 'no-seguro' }
      ]
    },
    a1: {
      botMessage: 'Aquí tienes la guía para la licencia A-I (motos):',
      options: null,
      guideCard: {
        title: 'Licencia A-I',
        subtitle: 'Para conducir motocicletas y mototaxis',
        items: [
          { icon: 'car', label: 'Entidad', value: 'MTC (Ministerio de Transportes)' },
          { icon: 'document', label: 'Documentos', value: 'DNI, certificado médico, certificado de estudios' },
          { icon: 'money', label: 'Costo aprox.', value: 'S/ 120 - S/ 200' },
          { icon: 'clock', label: 'Tiempo estimado', value: '7 - 15 días' }
        ]
      },
      followUp: {
        botMessage: '¿Deseas validar tus documentos para este trámite?',
        actionButtons: [
          { text: 'Sí, validar documentos', action: 'navigate', route: '#/documents' },
          { text: 'Ver checklist completo', action: 'navigate', route: '#/checklist/licencia-conducir' }
        ]
      }
    },
    b: {
      botMessage: 'Aquí tienes la guía para la licencia categoría B:',
      options: null,
      guideCard: {
        title: 'Licencia B',
        subtitle: 'Para conducir automóviles y camionetas',
        items: [
          { icon: 'car', label: 'Entidad', value: 'MTC (Ministerio de Transportes)' },
          { icon: 'document', label: 'Documentos', value: 'DNI, certificado médico, certificado escuela, exámenes' },
          { icon: 'money', label: 'Costo aprox.', value: 'S/ 150 - S/ 300' },
          { icon: 'clock', label: 'Tiempo estimado', value: '15 - 30 días' }
        ]
      },
      followUp: {
        botMessage: '¿Te gustaría validar tus documentos?',
        actionButtons: [
          { text: 'Validar documentos', action: 'navigate', route: '#/documents' },
          { text: 'Ver requisitos detallados', action: 'navigate', route: '#/checklist/licencia-conducir' }
        ]
      }
    },
    renovacion: {
      botMessage: 'Para renovar tu licencia, aquí tienes la guía:',
      options: null,
      guideCard: {
        title: 'Renovación de licencia',
        subtitle: 'Renovar licencia vencida o por vencer',
        items: [
          { icon: 'car', label: 'Entidad', value: 'MTC' },
          { icon: 'document', label: 'Documentos', value: 'DNI, licencia anterior, certificado médico' },
          { icon: 'money', label: 'Costo aprox.', value: 'S/ 80 - S/ 120' },
          { icon: 'clock', label: 'Tiempo estimado', value: '5 - 10 días' }
        ]
      }
    },
    'no-seguro': {
      botMessage: 'Te explico las categorías principales:\n\n• **A-I**: Motos y mototaxis.\n• **A-IIa/b**: Vehículos de 3 ruedas y mototaxis.\n• **B**: Automóviles, camionetas y SUV.\n\nPara uso particular, lo más común es la **B**. ¿Cuál necesitas?',
      options: [
        { text: 'A-I (motos)', nextNode: 'a1' },
        { text: 'B (automóviles)', nextNode: 'b' },
        { text: 'Renovación', nextNode: 'renovacion' }
      ]
    }
  },

  // 7. Antecedentes penales
  'antecedentes-penales': {
    start: {
      botMessage: '¿Cómo prefieres obtener tu certificado de antecedentes penales?',
      options: [
        { text: 'En línea (digital)', nextNode: 'online' },
        { text: 'Presencial', nextNode: 'presencial' }
      ]
    },
    online: {
      botMessage: 'Aquí tienes la guía para obtener el certificado en línea:',
      options: null,
      guideCard: {
        title: 'Antecedentes penales - En línea',
        subtitle: 'Certificado digital desde la web de la PNP',
        items: [
          { icon: 'shield', label: 'Entidad', value: 'Policía Nacional del Perú (PNP)' },
          { icon: 'document', label: 'Requisitos', value: 'DNI, correo electrónico, pago en línea' },
          { icon: 'money', label: 'Costo', value: 'S/ 22.00' },
          { icon: 'clock', label: 'Tiempo', value: 'Inmediato (1 - 2 horas)' }
        ]
      }
    },
    presencial: {
      botMessage: 'Aquí tienes la guía para trámite presencial:',
      options: null,
      guideCard: {
        title: 'Antecedentes penales - Presencial',
        subtitle: 'Certificado físico en comisaría o sede PNP',
        items: [
          { icon: 'shield', label: 'Entidad', value: 'Comisaría PNP o sede DIRCRI' },
          { icon: 'document', label: 'Requisitos', value: 'DNI original, recibo de pago Banco de la Nación' },
          { icon: 'money', label: 'Costo', value: 'S/ 22.00' },
          { icon: 'clock', label: 'Tiempo', value: '1 - 3 días hábiles' }
        ]
      }
    }
  },

  // 8. Obtener RUC
  'obtener-ruc': {
    start: {
      botMessage: 'Te ayudo a obtener tu RUC en SUNAT. ¿Qué tipo de contribuyente eres?',
      options: [
        { text: 'Persona natural con negocio', nextNode: 'natural' },
        { text: 'Persona jurídica (empresa)', nextNode: 'juridica' },
        { text: 'Emitir recibos por honorarios', nextNode: 'honorarios' }
      ]
    },
    natural: {
      botMessage: 'Aquí tienes la guía para obtener RUC como persona natural:',
      options: null,
      guideCard: {
        title: 'RUC - Persona natural',
        subtitle: 'Para emprendedores individuales con negocio',
        items: [
          { icon: 'building', label: 'Entidad', value: 'SUNAT' },
          { icon: 'document', label: 'Documentos', value: 'DNI, recibo de servicios del domicilio fiscal' },
          { icon: 'money', label: 'Costo', value: 'Gratuito' },
          { icon: 'clock', label: 'Tiempo', value: 'Inmediato (en línea o presencial)' }
        ]
      }
    },
    juridica: {
      botMessage: 'Para una persona jurídica necesitas lo siguiente:',
      options: null,
      guideCard: {
        title: 'RUC - Persona jurídica',
        subtitle: 'Para empresas constituidas formalmente',
        items: [
          { icon: 'building', label: 'Entidad', value: 'SUNAT' },
          { icon: 'document', label: 'Documentos', value: 'Escritura pública, DNI representante, partida registral' },
          { icon: 'money', label: 'Costo', value: 'Gratuito' },
          { icon: 'clock', label: 'Tiempo', value: '1 día hábil (presencial)' }
        ]
      }
    },
    honorarios: {
      botMessage: 'Para emitir recibos por honorarios electrónicos:',
      options: null,
      guideCard: {
        title: 'RUC - Recibos por honorarios',
        subtitle: 'Para profesionales independientes',
        items: [
          { icon: 'building', label: 'Entidad', value: 'SUNAT' },
          { icon: 'document', label: 'Documentos', value: 'DNI, recibo de servicios' },
          { icon: 'money', label: 'Costo', value: 'Gratuito' },
          { icon: 'clock', label: 'Tiempo', value: 'Inmediato (en línea)' }
        ]
      }
    }
  },

  // 9. Pasaporte
  'pasaporte': {
    start: {
      botMessage: '¡Te ayudo con tu pasaporte! ¿Cuál es tu situación?',
      options: [
        { text: 'Primera vez', nextNode: 'primera-vez' },
        { text: 'Renovación', nextNode: 'renovacion' },
        { text: 'Emergencia / viaje urgente', nextNode: 'emergencia' }
      ]
    },
    'primera-vez': {
      botMessage: 'Aquí tienes la guía para obtener tu pasaporte por primera vez:',
      options: null,
      guideCard: {
        title: 'Pasaporte - Primera vez',
        subtitle: 'Obtención de pasaporte biométrico',
        items: [
          { icon: 'building', label: 'Entidad', value: 'Migraciones (INTERPOL)' },
          { icon: 'document', label: 'Documentos', value: 'DNI vigente, pago de tasa' },
          { icon: 'money', label: 'Costo', value: 'S/ 98.36' },
          { icon: 'clock', label: 'Tiempo', value: '5 - 7 días hábiles' }
        ]
      }
    },
    renovacion: {
      botMessage: 'Para renovar tu pasaporte:',
      options: null,
      guideCard: {
        title: 'Pasaporte - Renovación',
        subtitle: 'Renovar pasaporte vencido o por vencer',
        items: [
          { icon: 'building', label: 'Entidad', value: 'Migraciones' },
          { icon: 'document', label: 'Documentos', value: 'DNI vigente, pasaporte anterior, pago de tasa' },
          { icon: 'money', label: 'Costo', value: 'S/ 98.36' },
          { icon: 'clock', label: 'Tiempo', value: '5 - 7 días hábiles' }
        ]
      }
    },
    emergencia: {
      botMessage: 'Para pasaporte de emergencia (viaje en menos de 48h):',
      options: null,
      guideCard: {
        title: 'Pasaporte de emergencia',
        subtitle: 'Trámite acelerado por viaje urgente',
        items: [
          { icon: 'building', label: 'Entidad', value: 'Migraciones (sede central)' },
          { icon: 'document', label: 'Documentos', value: 'DNI, boleto aéreo, justificación de urgencia' },
          { icon: 'money', label: 'Costo', value: 'S/ 98.36 + tasa adicional' },
          { icon: 'clock', label: 'Tiempo', value: '24 - 48 horas' }
        ]
      }
    }
  },

  // 10. Partida de nacimiento
  'partida-nacimiento': {
    start: {
      botMessage: '¿Qué necesitas respecto a la partida de nacimiento?',
      options: [
        { text: 'Copia certificada', nextNode: 'copia' },
        { text: 'Partida para matrimonio', nextNode: 'matrimonio' },
        { text: 'Rectificación de datos', nextNode: 'rectificacion' }
      ]
    },
    copia: {
      botMessage: 'Aquí tienes la guía para obtener una copia certificada:',
      options: null,
      guideCard: {
        title: 'Copia certificada de partida',
        subtitle: 'Copia oficial emitida por RENIEC o municipalidad',
        items: [
          { icon: 'building', label: 'Entidad', value: 'RENIEC o municipalidad de registro' },
          { icon: 'document', label: 'Documentos', value: 'DNI, datos de inscripción' },
          { icon: 'money', label: 'Costo', value: 'S/ 12 - S/ 25' },
          { icon: 'clock', label: 'Tiempo', value: '1 - 3 días hábiles' }
        ]
      }
    },
    matrimonio: {
      botMessage: 'Para obtener la partida de nacimiento para matrimonio:',
      options: null,
      guideCard: {
        title: 'Partida para matrimonio',
        subtitle: 'Partida con antigüedad no mayor a 6 meses',
        items: [
          { icon: 'building', label: 'Entidad', value: 'RENIEC o municipalidad' },
          { icon: 'document', label: 'Documentos', value: 'DNI, solicitud indicando fin matrimonial' },
          { icon: 'money', label: 'Costo', value: 'S/ 12 - S/ 25' },
          { icon: 'clock', label: 'Tiempo', value: '1 - 5 días hábiles' }
        ]
      }
    },
    rectificacion: {
      botMessage: 'Para rectificar datos en tu partida de nacimiento:',
      options: null,
      guideCard: {
        title: 'Rectificación de partida',
        subtitle: 'Corrección de errores en el acta de nacimiento',
        items: [
          { icon: 'building', label: 'Entidad', value: 'RENIEC, Municipalidad o vía judicial' },
          { icon: 'document', label: 'Documentos', value: 'DNI, partida original, pruebas del error, solicitud' },
          { icon: 'money', label: 'Costo', value: 'S/ 30 - S/ 200 (judicial más costoso)' },
          { icon: 'clock', label: 'Tiempo', value: '15 - 60 días (según vía)' }
        ]
      }
    }
  },

  // Default / fallback
  default: {
    start: {
      botMessage: 'No encontré un flujo exacto para esa consulta, pero puedo ayudarte con los trámites más comunes en Perú. ¿Qué necesitas hacer?',
      options: [
        { text: 'Constituir una empresa', nextNode: null, flowId: 'constituir-empresa' },
        { text: 'Licencia de conducir', nextNode: null, flowId: 'licencia-conducir' },
        { text: 'Obtener RUC', nextNode: null, flowId: 'obtener-ruc' },
        { text: 'Otro trámite', nextNode: 'otro' }
      ]
    },
    otro: {
      botMessage: 'Cuéntame con detalle qué trámite necesitas realizar y te orientaré paso a paso. Puedes escribirme libremente. 📝',
      options: null
    }
  }
};

// --- Iconos SVG ---
export const icons = {
  home: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,

  clipboard: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/></svg>`,

  folder: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>`,

  user: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,

  arrowLeft: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>`,

  send: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`,

  attach: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>`,

  mic: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>`,

  search: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,

  check: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,

  checkCircle: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`,

  alertTriangle: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,

  xCircle: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>`,

  info: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`,

  plus: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,

  chevronRight: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>`,

  chevronUp: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg>`,

  clock: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,

  shield: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,

  eye: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`,

  eyeOff: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`,

  building: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><path d="M9 22v-4h6v4"/><line x1="8" y1="6" x2="8" y2="6.01"/><line x1="16" y1="6" x2="16" y2="6.01"/><line x1="12" y1="6" x2="12" y2="6.01"/><line x1="8" y1="10" x2="8" y2="10.01"/><line x1="16" y1="10" x2="16" y2="10.01"/><line x1="12" y1="10" x2="12" y2="10.01"/><line x1="8" y1="14" x2="8" y2="14.01"/><line x1="16" y1="14" x2="16" y2="14.01"/><line x1="12" y1="14" x2="12" y2="14.01"/></svg>`,

  cityHall: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 22V8l9-6 9 6v14"/><path d="M9 22V12h6v10"/><line x1="3" y1="22" x2="21" y2="22"/><path d="M12 2v4"/></svg>`,

  car: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 17h14M5 17a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1l2-3h8l2 3h1a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2M5 17a2 2 0 1 0 4 0M15 17a2 2 0 1 0 4 0"/></svg>`,

  document: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>`,

  location: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,

  money: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>`,

  bell: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,

  settings: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,

  logOut: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`,

  helpCircle: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,

  fileText: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>`,

  upload: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>`,

  google: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>`,

  sparkle: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.912 5.813a2 2 0 0 0 1.275 1.275L21 12l-5.813 1.912a2 2 0 0 0-1.275 1.275L12 21l-1.912-5.813a2 2 0 0 0-1.275-1.275L3 12l5.813-1.912a2 2 0 0 0 1.275-1.275L12 3z"/></svg>`,

  bolt: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,

  camera: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>`,

  idCard: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="8" cy="12" r="2"/><path d="M14 10h4"/><path d="M14 14h4"/><path d="M4 19c0-2 2-3 4-3s4 1 4 3"/></svg>`
};
