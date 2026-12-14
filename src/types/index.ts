export interface Service {
  id: string;
  icon: string;
  title: string;
  description: string;
  features: string[];
}

export interface Technology {
  name: string;
  category: 'frontend' | 'backend' | 'database' | 'tools';
  iconName: string;
  tooltip: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  tags: string[];
  description: string;
  mockupUrl?: string;
  featuredImage?: string;
  brandLogo?: string;
  clientIndustry?: string;
  statusLabel?: string;
  isFlagship?: boolean;
  accentTheme?: 'gold' | 'violet' | 'emerald' | 'sky' | 'amber';
  metrics?: string[];
  problem?: string;
  solution?: string;
  impact?: string;
  routeCategory?: ('web' | 'automation' | 'crm')[];
  // Propiedades para la integración de demos interactivas en el visor modal
  liveAppType?: 'nexph' | 'calculator' | 'kanban' | 'visualizer' | 'cargoflow' | 'remodelacionesya' | 'crm-whatsapp' | 'restaurant' | 'pending';
  isIntegrated?: boolean;
  sourcePath?: string;
  demoId?: string;
}

export interface CaseStudy {
  id: string;
  proyecto: string;
  problema: string;
  solucion: string;
  resultado: string;
  iconName: string;
}

export interface WorkStep {
  number: string;
  title: string;
  description: string;
  details: string[];
}

export interface ContactFormData {
  nombre: string;
  empresa: string;
  correo: string;
  whatsapp: string;
  ciudad: string;
  servicio: string;
  presupuesto: string;
  mensaje: string;
  aceptaHabeasData?: boolean;
}

export interface AppConfig {
  nombre: string;
  cargo: string;
  ciudad: string;
  pais: string;
  correo: string;
  whatsapp: string;
  whatsappMsg: string;
  redes: {
    github: string;
    linkedin: string;
    twitter?: string;
    instagram: string;
    facebook: string;
  };
  dominio: string;
  legalInfo?: {
    razonSocial: string;
    nit: string;
    politicaPrivacidad: string;
    terminosServicio: string;
  };
}

export type CurrencyCode = 'COP' | 'USD' | 'EUR';

export interface BudgetRange {
  key: string;
  label: string;
}

export type BudgetConfig = Record<CurrencyCode, {
  symbol: string;
  ranges: BudgetRange[];
}>;
