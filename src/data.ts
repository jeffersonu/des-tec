import { AppConfig, Service, PortfolioProject, CaseStudy, WorkStep, Technology, BudgetConfig } from './types';

// Visuales propios generados a medida (sin dependencias externas de stock)
import imgNexph from './assets/images/project_nexph_saas_1797205621844.jpg';
import imgCrmWhatsapp from './assets/images/project_crm_whatsapp_1797205621411.jpg';
import imgRemodelaciones from './assets/images/project_remodelaciones_1797205620581.jpg';
import imgCargoflow from './assets/images/project_cargoflow_1797205622634.jpg';
import imgRestaurantPos from './assets/images/project_restaurant_pos_1797205623059.jpg';

export const defaultAppConfig: AppConfig = {
  nombre: 'Des-Tec',
  cargo: 'Desarrollo y Tecnología',
  ciudad: 'Bogotá',
  pais: 'Colombia',
  correo: 'contacto@des-tec.co',
  whatsapp: '+573192078407',
  whatsappMsg: 'Hola Des-Tec, me interesa solicitar una cotización para un proyecto tecnológico.',
  redes: {
    github: 'https://github.com/jeffersonu',
    linkedin: 'https://www.linkedin.com/in/jefferson-urbina-39b5051a8/',
    instagram: 'https://www.instagram.com/destec.dev/',
    facebook: 'https://www.facebook.com/destec.dev/'
  },
  dominio: 'des-tec.co',
};

export const defaultServices: Service[] = [
  {
    id: 'web-dev',
    icon: 'Globe',
    title: 'Desarrollo Web & Plataformas SaaS',
    description: 'Plataformas SaaS multi-tenant, portales corporativos y aplicaciones web a medida construidas con arquitectura segura y código limpio.',
    features: ['React 19 & TypeScript', 'Arquitectura SaaS Multi-rol', 'Pasarelas de Pago Colombia', 'Diseño Responsive Rápido']
  },
  {
    id: 'automation',
    icon: 'Cpu',
    title: 'Automatización, n8n & Correos',
    description: 'Automatizamos procesos comerciales y operativos conectando n8n, APIs transaccionales (Brevo), webhooks y flujos de seguimiento sin tareas manuales.',
    features: ['Workflows n8n Self-Hosted', 'Correos DKIM/DMARC con Brevo', 'Webhooks Idempotentes', 'Alertas y Reportes en Vivo']
  },
  {
    id: 'integrations',
    icon: 'Waypoints',
    title: 'Integraciones API & Sistemas CRM',
    description: 'Creamos sistemas CRM y paneles administrativos a medida con control de acceso por roles, sin pagar licencias mensuales por usuario.',
    features: ['Pipelines Comerciales', 'Control de Acceso RBAC', 'PostgreSQL & Drizzle ORM', 'Sincronización con WhatsApp']
  },
  {
    id: 'whatsapp-chatbots',
    icon: 'MessageSquareText',
    title: 'Flujos y Bots para WhatsApp',
    description: 'Conectamos campañas de correo, formularios web y atención al cliente con WhatsApp para responder en segundos y registrar cada prospecto.',
    features: ['Integración WhatsApp API', 'Calificación de Prospectos', 'Trazabilidad en CRM', 'Respuestas Inmediatas 24/7']
  },
  {
    id: 'seo-speed',
    icon: 'TrendingUp',
    title: 'SEO Técnico & Rendimiento',
    description: 'Optimizamos velocidad real, arquitectura semántica y Core Web Vitals para posicionar tu plataforma y aumentar la conversión de clientes.',
    features: ['SEO Semántico & Schema.org', 'Carga Optimizada', 'Core Web Vitals', 'Arquitectura PWA Estable']
  },
  {
    id: 'hosting-consulting',
    icon: 'ShieldCheck',
    title: 'Seguridad, Cloud & Mantenimiento',
    description: 'Despliegue seguro en la nube, protección OWASP, cumplimiento de Ley 1581 de 2012 y acompañamiento técnico directo en Colombia.',
    features: ['Seguridad OWASP y CSP', 'Respaldos Automatizados', 'Cumplimiento Habeas Data', 'Soporte Técnico Directo']
  }
];

// Stack tecnológico actualizado que refleja la arquitectura real de producción de Des-Tec
export const defaultTechnologies: Technology[] = [
  { name: 'React 19', category: 'frontend', iconName: 'Atom', tooltip: 'Interfaces web y plataformas SaaS reactivas de alto rendimiento.' },
  { name: 'TypeScript', category: 'frontend', iconName: 'FileCode', tooltip: 'Tipado estricto de extremo a extremo para reducir errores en producción.' },
  { name: 'Tailwind CSS', category: 'frontend', iconName: 'Layers', tooltip: 'Sistemas de diseño consistentes, responsivos y livianos.' },
  { name: 'Node.js & Express', category: 'backend', iconName: 'Terminal', tooltip: 'APIs REST seguras con validación Zod, rate limiting y control de roles.' },
  { name: 'PostgreSQL & Drizzle', category: 'database', iconName: 'Database', tooltip: 'Modelado relacional multi-conjunto con integridad transaccional y consultas parametrizadas.' },
  { name: 'n8n & Webhooks', category: 'tools', iconName: 'Workflow', tooltip: 'Automatización de procesos empresariales autohospedada sin cobros por tarea.' },
  { name: 'WhatsApp & Brevo API', category: 'tools', iconName: 'MessageSquareText', tooltip: 'Correos autenticados DKIM/DMARC y flujos comerciales conectados a WhatsApp.' },
  { name: 'Pagos PSE / Nequi / Bre-B', category: 'backend', iconName: 'CreditCard', tooltip: 'Integración de recaudo en Colombia con validación de firma, idempotencia y conciliación.' },
  { name: 'Git & GitHub', category: 'tools', iconName: 'GitBranch', tooltip: 'Control de versiones profesional y despliegues continuos auditables.' },
  { name: 'Seguridad OWASP', category: 'backend', iconName: 'ShieldCheck', tooltip: 'Protección contra IDOR, XSS, CSRF, cabeceras Helmet/CSP y Ley 1581 de 2012.' }
];

// Catálogo depurado: 5 proyectos reales y verificables (sin duplicados ni ítems pendientes)
export const defaultProjects: PortfolioProject[] = [
  {
    id: 'proj-nexph',
    title: 'NexPH',
    subtitle: 'Plataforma SaaS de Propiedad Horizontal y Recaudo en Colombia',
    category: 'SaaS Empresarial & Fintech',
    clientIndustry: 'Propiedad Horizontal · Colombia',
    statusLabel: 'SaaS en Producción',
    isFlagship: true,
    accentTheme: 'gold',
    brandLogo: '/icons/social/logo-nexph.png',
    routeCategory: ['web', 'crm'],
    tags: ['React 19', 'Express + TypeScript', 'PostgreSQL + Drizzle', 'PSE / Nequi / Daviplata / Bre-B'],
    metrics: [
      'Recaudo PSE, Nequi, Daviplata y Bre-B',
      'Contabilidad por conjunto en COP',
      'Roles RBAC: Super Admin, Admin y Residente'
    ],
    description: 'Plataforma SaaS diseñada para conjuntos cerrados y edificios en Colombia. Centraliza el cobro de administración con pagos digitales locales, conciliación automática con idempotencia, contabilidad independiente por copropiedad y aislamiento estricto de datos por rol.',
    problem: 'Administraciones de propiedad horizontal dependiendo de hojas de cálculo, comprobantes enviados por chat y conciliaciones manuales propensas a errores y cruces de información.',
    solution: 'Arquitectura multi-conjunto en Express, TypeScript y PostgreSQL con Drizzle ORM, pasarelas colombianas (PSE, Nequi, Daviplata y Bre-B), verificación de webhooks y control de acceso RBAC sin riesgo de IDOR.',
    impact: 'Conciliación transparente en tiempo real en pesos colombianos (COP), trazabilidad única por transacción y autoservicio 24/7 para residentes y administradores.',
    mockupUrl: imgNexph,
    liveAppType: 'nexph',
    isIntegrated: true,
    sourcePath: 'nexph.des-tec.co',
    demoId: 'proj-nexph'
  },
  {
    id: 'proj-crm-whatsapp',
    title: 'CRM Prospección & Envíos WhatsApp',
    subtitle: 'Seguimiento de Leads, Correos Corporativos y Puente Móvil WhatsApp',
    category: 'Automatización & CRM Comercial',
    clientIndustry: 'Ventas B2B & Automatización',
    statusLabel: 'En Producción',
    accentTheme: 'emerald',
    routeCategory: ['automation', 'crm'],
    tags: ['Brevo REST API', 'n8n / Apps Script', 'Puente WhatsApp', 'DKIM & DMARC'],
    metrics: [
      'Correos autenticados con dominio propio',
      'Registro automático de clics por prospecto',
      'Apertura directa a WhatsApp móvil y web'
    ],
    description: 'Sistema comercial que integra envío de correos corporativos autenticados, seguimiento de interacción por prospecto en tiempo real, puente optimizado hacia WhatsApp y tablero de calificación de leads.',
    problem: 'Equipos comerciales enviando propuestas manuales que caían en spam y perdiendo trazabilidad sobre qué prospectos mostraban interés real.',
    solution: 'Integración de dominio autenticado con Brevo API, página puente inteligente con detección móvil para abrir WhatsApp con mensaje prellenado y registro automático en CRM/n8n.',
    impact: 'Mayor entregabilidad en bandeja principal, respuesta inmediata en WhatsApp y visibilidad completa del embudo comercial.',
    mockupUrl: imgCrmWhatsapp,
    liveAppType: 'crm-whatsapp',
    isIntegrated: true,
    sourcePath: 'crm.des-tec.co',
    demoId: 'proj-crm-whatsapp'
  },
  {
    id: 'proj-remodelacionesya',
    title: 'RemodelacionesYa',
    subtitle: 'Cotizador Web Interactivo & Comparador Visual Antes/Después',
    category: 'Desarrollo Web & Conversión',
    clientIndustry: 'Arquitectura & Remodelación',
    statusLabel: 'Demo Interactiva',
    accentTheme: 'violet',
    routeCategory: ['web'],
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Motor de Presupuestos'],
    metrics: [
      'Estimación instantánea por m² y acabados',
      'Comparador interactivo Antes/Después',
      'Captura de prospectos calificados'
    ],
    description: 'Aplicación web interactiva para que clientes de remodelación configuren espacios, niveles de acabado y áreas en metros cuadrados, obteniendo un presupuesto estimado al instante con comparador visual.',
    problem: 'Cotizaciones iniciales tardaban días en responderse manualmente, enfriando prospectos interesados en remodelar.',
    solution: 'Cotizador web dinámico con desglose transparente de materiales, mano de obra y cronograma, listo para convertir visitas en citas comerciales.',
    impact: 'Prospectos mejor informados desde el primer contacto y reducción drástica del tiempo de pre-cotización.',
    mockupUrl: imgRemodelaciones,
    liveAppType: 'remodelacionesya',
    isIntegrated: true,
    sourcePath: 'remodelaciones.des-tec.co',
    demoId: 'proj-remodelacionesya'
  },
  {
    id: 'proj-cargoflow',
    title: 'CargoFlow Logística & Fletes',
    subtitle: 'Cotizador de Contenedores CBM, Gestión de Envíos y Tracking',
    category: 'Plataforma Web & CRM Logístico',
    clientIndustry: 'Comercio Exterior & Carga',
    statusLabel: 'Demo Interactiva',
    accentTheme: 'sky',
    routeCategory: ['web', 'crm'],
    tags: ['React', 'TypeScript', 'Cálculo CBM FCL/LCL', 'Tracking Marítimo'],
    metrics: [
      'Cálculo automático de volumen cúbico (CBM)',
      'Tarifas por contenedor FCL / LCL',
      'Trazabilidad visual de embarques'
    ],
    description: 'Plataforma web y panel operativo para agencias de carga internacional. Permite calcular volumen cúbico, simular fletes marítimos y aéreos, y consultar el avance de contenedores en tránsito.',
    problem: 'Cálculo manual de cubicaje y tarifas en hojas de cálculo que generaba demoras y discrepancias al cotizar importaciones.',
    solution: 'Motor web de cotización logística con reglas por tipo de contenedor, peso y ruta, integrado a un panel de seguimiento de embarques.',
    impact: 'Cotizaciones logísticas en segundos y mejor experiencia de transparencia para importadores y exportadores.',
    mockupUrl: imgCargoflow,
    liveAppType: 'cargoflow',
    isIntegrated: true,
    sourcePath: 'cargoflow.des-tec.co',
    demoId: 'proj-cargoflow'
  },
  {
    id: 'proj-restaurant-pos',
    title: 'Restaurant System POS & KDS',
    subtitle: 'Menú Digital QR, Comandas en Cocina y Control de Mesas',
    category: 'Plataforma Web & Gastronomía',
    clientIndustry: 'Restaurantes & Hospitalidad',
    statusLabel: 'Demo Interactiva',
    accentTheme: 'amber',
    routeCategory: ['web'],
    tags: ['React', 'TypeScript', 'Menú QR Interactivo', 'KDS Cocina'],
    metrics: [
      'Flujo directo de mesa a pantalla de cocina',
      'Control visual de ocupación y cuentas',
      'Catálogo digital editable en tiempo real'
    ],
    description: 'Sistema web integral para restaurantes que conecta la carta digital por código QR con la gestión visual de mesas, el tablero de comandas en cocina (KDS) y el cierre de cuenta.',
    problem: 'Comandas en papel perdidas en horas pico, demoras en cocina y falta de control centralizado de mesas abiertas.',
    solution: 'Interfaz POS + KDS liviana en navegador, sin hardware costoso propietario, optimizada para tablets y móviles.',
    impact: 'Pedidos más ordenados entre salón y cocina, menor error en cuentas y rotación más ágil de mesas.',
    mockupUrl: imgRestaurantPos,
    liveAppType: 'restaurant',
    isIntegrated: true,
    sourcePath: 'pos.des-tec.co',
    demoId: 'proj-restaurant-pos'
  }
];

// Casos de estudio basados en proyectos reales desarrollados por Des-Tec
export const defaultCaseStudies: CaseStudy[] = [
  {
    id: 'case-nexph',
    proyecto: 'NexPH — SaaS de Propiedad Horizontal',
    problema: 'Los conjuntos cerrados gestionaban cartera, pagos de administración y soportes en hojas de cálculo y chats de WhatsApp, generando demoras en conciliación y riesgo de errores contables.',
    solucion: 'Arquitectura SaaS multi-conjunto en Express, TypeScript y PostgreSQL (Drizzle ORM) con recaudo vía PSE, Nequi, Daviplata y Bre-B, validación de webhooks con idempotencia y permisos estrictos por rol y conjunto.',
    resultado: 'Recaudo y conciliación automática en pesos colombianos (COP), historial auditable por apartamento y aislamiento total de datos bajo criterios de la Ley 1581 de 2012.',
    iconName: 'ShieldCheck'
  },
  {
    id: 'case-crm-wa',
    proyecto: 'CRM de Prospección + Embudo WhatsApp',
    problema: 'Las campañas de prospección por correo perdían trazabilidad, caían en carpetas de spam y obligaban a abrir conversaciones manuales sin saber qué contacto respondía.',
    solucion: 'Autenticación DNS completa (SPF, DKIM y DMARC) con Brevo REST API, página puente con apertura nativa de WhatsApp en móviles y registro en segundo plano de clics en el CRM.',
    resultado: 'Entregabilidad directa a bandeja principal, inicio de conversaciones por WhatsApp en un toque y control claro de cada prospecto en seguimiento.',
    iconName: 'Zap'
  },
  {
    id: 'case-cotizadores',
    proyecto: 'Cotizadores Web: CargoFlow & RemodelacionesYa',
    problema: 'Negocios de logística y remodelación perdían clientes potenciales por tardar horas en calcular presupuestos básicos por metro cuadrado o volumen cúbico (CBM).',
    solucion: 'Desarrollo de aplicaciones web interactivas a medida con motores de cálculo en tiempo real, comparadores visuales y envío directo del requerimiento al equipo comercial.',
    resultado: 'Estimaciones inmediatas disponibles 24/7 desde cualquier celular y prospectos mejor calificados antes de pasar a cierre comercial.',
    iconName: 'TrendingUp'
  }
];

export const workSteps: WorkStep[] = [
  {
    number: '01',
    title: 'Diagnóstico y Arquitectura',
    description: 'Analizamos tu operación actual, identificamos cuellos de botella y definimos el alcance, seguridad y modelo de datos exacto.',
    details: ['Levantamiento técnico y de negocio', 'Diseño de base de datos y roles', 'Cronograma claro por entregables']
  },
  {
    number: '02',
    title: 'Diseño de Interfaz y Flujos',
    description: 'Estructuramos vistas limpias, legibles y pensadas primero para móvil y operación diaria, sin recargar al usuario.',
    details: ['Prototipos interactivos validados', 'Enfoque en conversión y claridad', 'Accesibilidad y diseño responsive']
  },
  {
    number: '03',
    title: 'Desarrollo a Medida y Seguridad',
    description: 'Construimos frontend y backend en TypeScript con validación en servidor, control de acceso por rol y cero plantillas genéricas.',
    details: ['Código limpio y mantenible', 'Validación estricta y protección OWASP', 'Integración de pagos y APIs reales']
  },
  {
    number: '04',
    title: 'Automatización y Pruebas',
    description: 'Conectamos flujos de correo, WhatsApp o n8n y validamos velocidad, seguridad y comportamiento en dispositivos reales.',
    details: ['Pruebas funcionales y de carga', 'Verificación de webhooks e idempotencia', 'Validación en Android, iOS y escritorio']
  },
  {
    number: '05',
    title: 'Despliegue Cloud Propio',
    description: 'Publicamos en infraestructura segura con HTTPS obligatorio, DNS autenticado y respaldos automáticos bajo tu control.',
    details: ['Dominio y correos corporativos listos', 'Certificados SSL y cabeceras seguras', 'Sin cobros ocultos por usuario']
  },
  {
    number: '06',
    title: 'Soporte y Evolución Continua',
    description: 'Acompañamos el crecimiento de tu plataforma con mantenimiento preventivo, mejoras iterativas y soporte técnico directo.',
    details: ['Acompañamiento directo en Colombia', 'Actualizaciones de seguridad', 'Escalabilidad por nuevos módulos']
  }
];

export const defaultBudgetConfig: BudgetConfig = {
  COP: {
    symbol: 'COP ($)',
    ranges: [
      { key: 'low', label: '800K - 3M COP' },
      { key: 'mid', label: '3M - 8M COP' },
      { key: 'high', label: '> 8M COP' }
    ]
  },
  USD: {
    symbol: 'USD ($)',
    ranges: [
      { key: 'low', label: '$250 - $1,000 USD' },
      { key: 'mid', label: '$1,000 - $3,000 USD' },
      { key: 'high', label: '> $3,000 USD' }
    ]
  },
  EUR: {
    symbol: 'EUR (€)',
    ranges: [
      { key: 'low', label: '250 € - 1.000 €' },
      { key: 'mid', label: '1.000 € - 3.000 €' },
      { key: 'high', label: '> 3.000 €' }
    ]
  }
};
