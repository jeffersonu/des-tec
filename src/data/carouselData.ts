import bannerNosotrosStudio from '../assets/images/banner_nosotros_studio_1797206480336.jpg';
import bannerWebSaas from '../assets/images/banner_web_saas_1797206480451.jpg';
import bannerAutomationCloud from '../assets/images/banner_automation_cloud_1797206482266.jpg';
import bannerCrmExecutive from '../assets/images/banner_crm_executive_1797206481907.jpg';
import bannerArchitectureCloud from '../assets/images/banner_architecture_cloud_1797206482563.jpg';
import bannerNexphSaas from '../assets/images/project_nexph_saas_1797205621844.jpg';

import { CarouselSlide } from '../components/ui/PageHeroCarousel';

// 1. HOME PAGE CAROUSEL SLIDES
export const getHomeSlides = (scrollToContact: () => void): CarouselSlide[] => [
  {
    id: 'home-saas-nexph',
    image: bannerNexphSaas,
    badge: 'Plataforma SaaS en Producción · NexPH',
    title: 'Software a Medida y Plataformas SaaS Listas para Escalar',
    description:
      'Construimos productos reales como NexPH para propiedad horizontal en Colombia: pagos en COP, contabilidad por conjunto y control estricto de roles.',
    ctaText: 'Cotizar Mi Proyecto',
    ctaAction: scrollToContact,
    tags: ['React 19', 'TypeScript', 'Express & PostgreSQL', 'PSE · Nequi · Bre-B'],
    themeColor: 'amber'
  },
  {
    id: 'home-web',
    image: bannerWebSaas,
    badge: 'Desarrollo Web & Arquitectura',
    title: 'Aplicaciones Web Rápidas, Seguras y Sin Plantillas',
    description:
      'Diseñamos portales corporativos, cotizadores interactivos y paneles administrativos con código limpio orientado a velocidad y conversión.',
    ctaText: 'Solicitar Diagnóstico Web',
    ctaAction: scrollToContact,
    tags: ['React 19', 'Tailwind CSS', 'SEO Técnico', 'Arquitectura Segura'],
    themeColor: 'sky'
  },
  {
    id: 'home-auto',
    image: bannerAutomationCloud,
    badge: 'Automatización & Flujos Cloud',
    title: 'Automatizamos Procesos Comerciales y Operativos 24/7',
    description:
      'Conectamos formularios, correos, WhatsApp y bases de datos con flujos confiables para eliminar tareas manuales repetitivas.',
    ctaText: 'Diseñar Automatización',
    ctaAction: scrollToContact,
    tags: ['n8n & Webhooks', 'WhatsApp API', 'Google Apps Script', 'Integración CRM'],
    themeColor: 'emerald'
  },
  {
    id: 'home-crm',
    image: bannerCrmExecutive,
    badge: 'CRM & Seguimiento Comercial',
    title: 'Sistemas CRM a Medida para Convertir Más Prospectos',
    description:
      'Centraliza clientes, campañas por correo, seguimiento de clics a WhatsApp y tableros de ventas diseñados exactamente para tu operación.',
    ctaText: 'Solicitar Demo CRM',
    ctaAction: scrollToContact,
    tags: ['Prospección & Brevo', 'Seguimiento WhatsApp', 'Pipelines Kanban', 'Control de Roles'],
    themeColor: 'purple'
  }
];

// 2. WEB DEV PAGE CAROUSEL SLIDES
export const getWebDevSlides = (scrollToContact: () => void): CarouselSlide[] => [
  {
    id: 'web-1',
    image: bannerWebSaas,
    badge: 'Plataformas Web & SaaS',
    title: 'Experiencias Web de Alto Rendimiento Hechas a Medida',
    description:
      'Desarrollamos sitios corporativos, aplicaciones SaaS y cotizadores interactivos con arquitectura modular, diseño responsive y carga inmediata.',
    ctaText: 'Solicitar Cotización',
    ctaAction: scrollToContact,
    tags: ['Sin Plantillas', 'React 19 & Vite', 'SEO Estructurado', 'Mobile-First'],
    themeColor: 'sky'
  },
  {
    id: 'web-2',
    image: bannerArchitectureCloud,
    badge: 'Ingeniería Full-Stack & Seguridad',
    title: 'Arquitectura Robusta desde la Base de Datos hasta la Interfaz',
    description:
      'Implementamos APIs con Express y TypeScript, PostgreSQL con Drizzle ORM, validación estricta en servidor y control de acceso por roles.',
    ctaText: 'Consultar Arquitectura',
    ctaAction: scrollToContact,
    tags: ['TypeScript Estricto', 'PostgreSQL & Drizzle', 'Validación Zod', 'Protección OWASP'],
    themeColor: 'indigo'
  },
  {
    id: 'web-3',
    image: bannerNexphSaas,
    badge: 'Caso Real · NexPH Colombia',
    title: 'Pasarelas de Pago Locales y Sistemas Multi-Tenant Reales',
    description:
      'Integramos recaudo en COP con PSE, Nequi, Daviplata y Bre-B, validación de webhooks, idempotencia y conciliación contable auditable.',
    ctaText: 'Hablar Sobre Mi Plataforma',
    ctaAction: scrollToContact,
    tags: ['Multi-Conjunto', 'Webhooks Firmados', 'Idempotencia', 'Cumplimiento Ley 1581'],
    themeColor: 'amber'
  }
];

// 3. AUTOMATIONS PAGE CAROUSEL SLIDES
export const getAutomationSlides = (scrollToContact: () => void): CarouselSlide[] => [
  {
    id: 'auto-1',
    image: bannerAutomationCloud,
    badge: 'Orquestación n8n & APIs',
    title: 'Conecta Tus Herramientas y Elimina el Trabajo Repetitivo',
    description:
      'Diseñamos pipelines entre formularios web, CRM, hojas de cálculo, correo transaccional y WhatsApp con monitoreo y manejo de errores.',
    ctaText: 'Diseñar Mi Flujo',
    ctaAction: scrollToContact,
    tags: ['n8n Self-Hosted', 'Webhooks Seguros', 'Sincronización API', 'Alertas en Tiempo Real'],
    themeColor: 'emerald'
  },
  {
    id: 'auto-2',
    image: bannerArchitectureCloud,
    badge: 'Prospección & Envíos Automatizados',
    title: 'Flujos Comerciales por Correo y WhatsApp con Trazabilidad',
    description:
      'Automatizamos envíos segmentados, páginas puente de apertura móvil a WhatsApp y registro en segundo plano de cada interacción de prospectos.',
    ctaText: 'Agendar Diagnóstico',
    ctaAction: scrollToContact,
    tags: ['WhatsApp Directo', 'Campañas Brevo', 'Google Apps Script', 'Trazabilidad por Lead'],
    themeColor: 'sky'
  }
];

// 4. CRM PAGE CAROUSEL SLIDES
export const getCrmSlides = (scrollToContact: () => void): CarouselSlide[] => [
  {
    id: 'crm-1',
    image: bannerCrmExecutive,
    badge: 'CRM a Medida',
    title: 'Control Total de Prospectos, Cotizaciones y Cierres',
    description:
      'Reemplaza hojas dispersas por un panel comercial diseñado para tu flujo real: etapas claras, seguimiento automático y métricas accionables.',
    ctaText: 'Solicitar Demo CRM',
    ctaAction: scrollToContact,
    tags: ['Embudo Visual', 'Cotizador Interactivo', 'Historial por Cliente', 'Roles y Permisos'],
    themeColor: 'amber'
  },
  {
    id: 'crm-2',
    image: bannerAutomationCloud,
    badge: 'Ecosistema Comercial Integrado',
    title: 'Conecta Correo, WhatsApp y Operación en un Solo Lugar',
    description:
      'Integramos tu CRM con campañas de prospección, disparadores de seguimiento por WhatsApp y reportes listos para dirección.',
    ctaText: 'Cotizar CRM a Medida',
    ctaAction: scrollToContact,
    tags: ['Envíos WhatsApp', 'Correo Corporativo', 'Reportes Exportables', 'Soporte Directo'],
    themeColor: 'emerald'
  }
];

// 5. PROJECTS PAGE CAROUSEL SLIDES
export const getProjectsSlides = (scrollToContact: () => void): CarouselSlide[] => [
  {
    id: 'proj-slide-nexph',
    image: bannerNexphSaas,
    badge: 'Proyecto Estrella · SaaS',
    title: 'NexPH y Soluciones Reales Construidas para Producción',
    description:
      'Explora nuestro portafolio verificado con demos interactivas: plataformas SaaS, CRM de prospección, cotizadores web, logística y POS.',
    ctaText: 'Cotizar un Proyecto Similar',
    ctaAction: scrollToContact,
    tags: ['NexPH Propiedad Horizontal', 'CRM Prospección', 'RemodelacionesYa', 'CargoFlow & POS'],
    themeColor: 'amber'
  },
  {
    id: 'proj-slide-auto',
    image: bannerAutomationCloud,
    badge: 'Automatización Comercial',
    title: 'Sistemas de Prospección y Flujos Conectados a WhatsApp',
    description:
      'Arquitecturas prácticas que unen CRM, correo corporativo y redirección inteligente a WhatsApp para acelerar respuestas comerciales.',
    ctaText: 'Solicitar Flujo a Medida',
    ctaAction: scrollToContact,
    tags: ['CRM & Brevo', 'Puente WhatsApp', 'n8n & APIs', 'Registro de Clics'],
    themeColor: 'emerald'
  },
  {
    id: 'proj-slide-arch',
    image: bannerWebSaas,
    badge: 'Software Empresarial',
    title: 'Ingeniería Enfocada en Seguridad, Claridad y Escalabilidad',
    description:
      'Cada sistema se entrega con código mantenible, control de permisos por rol y experiencia optimizada para escritorio y móvil.',
    ctaText: 'Hablar Con Ingeniería',
    ctaAction: scrollToContact,
    tags: ['Demos Interactivas', 'Código Propietario', 'Seguridad Aplicada', 'Despliegue Cloud'],
    themeColor: 'purple'
  }
];

// 6. SOBRE MI / NOSOTROS CAROUSEL SLIDES (variant="banner", 100% ancho panorámico)
export const getSobreMiSlides = (scrollToContact: () => void): CarouselSlide[] => [
  {
    id: 'sobre-1',
    image: bannerNosotrosStudio,
    badge: 'Sobre Des-Tec · Ingeniería Senior',
    title: 'Desarrollo y Tecnología Sin Plantillas ni Atajos',
    description:
      'Diseñamos y construimos plataformas web, sistemas CRM y automatizaciones desde cero con foco en seguridad, velocidad y resultados comerciales.',
    ctaText: 'Conversar Sobre Tu Proyecto',
    ctaAction: scrollToContact,
    tags: ['React 19 & TypeScript', 'Express & PostgreSQL', 'Automatización n8n', 'Seguridad by Design'],
    themeColor: 'purple'
  },
  {
    id: 'sobre-2',
    image: bannerArchitectureCloud,
    badge: 'Arquitectura & Seguridad',
    title: 'Software Preparado para Crecer con Tu Operación',
    description:
      'Aplicamos buenas prácticas de control de acceso por rol, validación en servidor, despliegues confiables y soporte cercano en cada entrega.',
    ctaText: 'Agendar Asesoría Técnica',
    ctaAction: scrollToContact,
    tags: ['Código Mantenible', 'Control de Roles RBAC', 'Integración de Pagos', 'Soporte Directo'],
    themeColor: 'sky'
  }
];
