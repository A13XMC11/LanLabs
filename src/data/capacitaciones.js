export const CAP_WHATSAPP_INTRO = 'Hola LanLabs, quiero información sobre capacitaciones e integración de Claude para mi negocio.';
export const CAP_QUOTE_LABEL = 'Cotización según el tamaño de tu equipo';

export const programs = [
  {
    name: 'Claude para tu equipo',
    format: 'Taller práctico de medio día',
    for: 'Equipos que nunca han usado IA de forma sistemática.',
    features: [
      'Fundamentos y buenas prácticas de prompts',
      'Casos reales por área: ventas, atención y administración',
      'Criterios de seguridad y qué datos no compartir',
      'Plantillas de prompts listas para usar',
    ],
  },
  {
    name: 'Claude aplicado a tus procesos',
    format: 'Programa de 2 a 4 sesiones',
    for: 'Áreas que quieren automatizar tareas repetitivas.',
    featured: true,
    features: [
      'Levantamiento de procesos del área',
      'Diseño de flujos con Claude: redacción, análisis de documentos, resúmenes y respuestas a clientes',
      'Proyectos y asistentes configurados para tu equipo',
      'Práctica guiada con tus propios casos',
    ],
  },
  {
    name: 'Integración a medida',
    format: 'Proyecto con acompañamiento',
    for: 'Negocios que quieren Claude conectado a sus sistemas.',
    features: [
      'Diagnóstico técnico',
      'Conexión con herramientas que ya usas: WhatsApp, correo, Odoo, hojas de cálculo y documentos',
      'Agentes y automatizaciones',
      'Pruebas, capacitación al equipo y soporte posterior',
    ],
  },
];

export const modules = [
  { n: '01', title: 'Cómo piensa Claude', body: 'Qué puede y qué no puede hacer.' },
  { n: '02', title: 'Prompts que funcionan', body: 'Contexto, formato y ejemplos.' },
  { n: '03', title: 'Documentos, hojas de cálculo e imágenes', body: 'Cómo trabajar con tus archivos de todos los días.' },
  { n: '04', title: 'Proyectos y asistentes', body: 'Instrucciones permanentes para tu equipo.' },
  { n: '05', title: 'Seguridad y privacidad', body: 'Datos del negocio y buenas prácticas.' },
  { n: '06', title: 'Automatización e integración', body: 'Claude conectado con tus herramientas.' },
];

export const steps = [
  { n: '01', title: 'Diagnóstico', body: 'Una conversación de 30 minutos, sin costo, para entender tu equipo y tus procesos.' },
  { n: '02', title: 'Capacitación', body: 'Sesiones prácticas con ejemplos de tu propio trabajo.' },
  { n: '03', title: 'Implementación', body: 'Configuramos asistentes, flujos e integraciones según el alcance acordado.' },
  { n: '04', title: 'Acompañamiento', body: 'Resolvemos dudas y ajustamos lo implementado para que se use en el día a día.' },
];

export const modalities = [
  { title: 'Online en vivo', body: 'Sesiones por videollamada, con práctica en tiempo real.' },
  { title: 'Presencial en tu oficina', body: 'Vamos a tu espacio de trabajo y trabajamos con tu equipo.' },
  { title: 'In-company a medida', body: 'Grupos y horarios acordados con tu equipo.' },
];

export const faqs = [
  ['¿Necesito saber programar?', 'No. Los talleres y programas están pensados para personas de cualquier área; no se requiere experiencia técnica.'],
  ['¿Qué pasa con la información de mi empresa?', 'Capacitamos en buenas prácticas y configuramos todo según tus políticas. No se comparten datos sensibles sin tu autorización.'],
  ['¿Cuánto dura?', 'Desde medio día hasta programas de varias semanas, según el alcance.'],
  ['¿Incluye soporte después?', 'Sí, según el programa. Los programas "Claude aplicado a tus procesos" e "Integración a medida" contemplan acompañamiento posterior.'],
  ['¿Usan la cuenta de mi empresa?', 'Sí. Trabajamos sobre las cuentas y herramientas de tu negocio.'],
];
