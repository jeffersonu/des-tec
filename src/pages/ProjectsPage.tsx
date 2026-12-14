import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Play, ArrowRight, CheckCircle2 } from 'lucide-react';
import { AppConfig, PortfolioProject } from '../types';
import { defaultProjects } from '../data';
import { getProjectsSlides } from '../data/carouselData';
import SeoHead from '../components/ui/SeoHead';
import PageHeroCarousel from '../components/ui/PageHeroCarousel';
import Contact from '../components/sections/Contact';

interface ProjectsPageProps {
  config: AppConfig;
  onSelectProject: (project: PortfolioProject) => void;
}

type CategoryFilter = 'all' | 'web' | 'automation' | 'crm';

export default function ProjectsPage({ config, onSelectProject }: ProjectsPageProps) {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const scrollToContact = () => {
    const el = document.getElementById('contacto');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  const filterTabs: { id: CategoryFilter; label: string }[] = [
    { id: 'all', label: `Todos los proyectos (${defaultProjects.length})` },
    { id: 'web', label: 'Web & SaaS' },
    { id: 'automation', label: 'Automatizaciones' },
    { id: 'crm', label: 'Sistemas CRM' }
  ];

  // Filtrado limpio sin duplicación de tarjetas
  const filteredProjects =
    activeFilter === 'all'
      ? defaultProjects
      : defaultProjects.filter((p) => p.routeCategory?.includes(activeFilter));

  const flagshipProject = filteredProjects.find((p) => p.isFlagship);
  const regularProjects = filteredProjects.filter((p) => !p.isFlagship);

  return (
    <div className="pb-12 text-slate-100">
      <SeoHead
        title="Portafolio Real de Proyectos — NexPH, CRM y Software a Medida | Des-Tec"
        description="Conoce los proyectos reales desarrollados por Des-Tec: NexPH (SaaS de propiedad horizontal con pagos PSE, Nequi, Daviplata y Bre-B), CRM de prospección con WhatsApp, RemodelacionesYa, CargoFlow y Restaurant POS."
        canonicalPath="/proyectos"
        keywords={[
          'NexPH propiedad horizontal colombia',
          'portafolio desarrollo web colombia',
          'casos de exito software bogota',
          'crm prospeccion whatsapp brevo',
          'desarrollo saas a medida colombia',
          'Des-Tec portafolio real'
        ]}
        schemaJson={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Portafolio de Proyectos Reales - Des-Tec',
          description: 'Proyectos reales y demos interactivas desarrolladas por Des-Tec, incluyendo NexPH y sistemas CRM/Web a medida.',
          url: 'https://des-tec.co/proyectos',
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: defaultProjects.map((proj, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              name: proj.title,
              description: proj.subtitle
            }))
          }
        }}
      />

      {/* HERO SECTION */}
      <section className="relative w-full overflow-hidden">
        <PageHeroCarousel
          slides={getProjectsSlides(scrollToContact)}
          autoPlayInterval={5000}
        />
      </section>

      {/* CATÁLOGO DE PROYECTOS REALES */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 space-y-12">
        {/* Encabezado y controles de filtro */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-xs font-semibold tracking-wide text-purple-700">
              Catálogo verificado · Demos interactivas sin plantillas
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-slate-900 tracking-tight [text-wrap:balance]">
              Software real diseñado para operar negocios
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Cada proyecto cuenta con ficha ejecutiva (reto, arquitectura e impacto) y un entorno interactivo para evaluar la calidad de ingeniería de Des-Tec en vivo.
            </p>
          </div>

          {/* Filtro segmentado funcional */}
          <div
            role="tablist"
            aria-label="Filtrar proyectos por categoría"
            className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-xl bg-slate-900 border border-slate-800 self-start lg:self-end"
          >
            {filterTabs.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-purple-600 text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* FICHA COMPLETA PROTAGONISTA: NEXPH */}
        {flagshipProject && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-3xl bg-[#141416] border border-[#D4AF37]/35 overflow-hidden shadow-2xl"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-5 relative min-h-[300px] bg-[#0F1014] overflow-hidden">
                {!failedImages[flagshipProject.id] && flagshipProject.mockupUrl ? (
                  <img
                    src={flagshipProject.mockupUrl}
                    alt={`${flagshipProject.title} — ${flagshipProject.subtitle}`}
                    onError={() => handleImageError(flagshipProject.id)}
                    className="w-full h-full object-cover object-center"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-[#1B1C22]">
                    <span className="font-display text-3xl font-black text-[#D4AF37]">{flagshipProject.title}</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#141416] via-[#141416]/35 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#141416]" />

                {flagshipProject.brandLogo && (
                  <div className="absolute bottom-5 left-5 flex items-center space-x-3 bg-[#141416]/90 backdrop-blur-md border border-[#D4AF37]/35 rounded-xl px-3.5 py-2.5">
                    <img
                      src={flagshipProject.brandLogo}
                      alt="Logo NexPH"
                      className="w-10 h-10 rounded-lg object-cover shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <div className="text-base font-display font-black leading-none">
                        <span className="text-slate-200">Nex</span>
                        <span className="text-[#D4AF37]">PH</span>
                      </div>
                      <div className="text-[11px] text-slate-300 mt-1">
                        SaaS Propiedad Horizontal · Colombia
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium">
                    <span className="text-[#F3D37A]">Proyecto Insignia</span>
                    <span aria-hidden="true" className="text-slate-500">·</span>
                    <span className="text-slate-300">{flagshipProject.clientIndustry}</span>
                    <span aria-hidden="true" className="text-slate-500">·</span>
                    <span className="text-emerald-400">{flagshipProject.statusLabel}</span>
                  </div>

                  <div>
                    <h2 className="text-2xl sm:text-3xl font-display font-black text-white tracking-tight">
                      {flagshipProject.title} — {flagshipProject.subtitle}
                    </h2>
                    <p className="text-sm text-slate-300 leading-relaxed mt-2.5">
                      {flagshipProject.description}
                    </p>
                  </div>

                  {/* Ficha ejecutiva: Reto / Arquitectura / Impacto */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-white/10 text-xs">
                    <div className="space-y-1">
                      <div className="font-semibold text-slate-400">Reto</div>
                      <p className="text-slate-300 leading-relaxed">{flagshipProject.problem}</p>
                    </div>
                    <div className="space-y-1">
                      <div className="font-semibold text-[#F3D37A]">Arquitectura</div>
                      <p className="text-slate-300 leading-relaxed">{flagshipProject.solution}</p>
                    </div>
                    <div className="space-y-1">
                      <div className="font-semibold text-emerald-400">Impacto</div>
                      <p className="text-slate-300 leading-relaxed">{flagshipProject.impact}</p>
                    </div>
                  </div>

                  <div className="text-xs font-mono text-slate-400 pt-2">
                    {flagshipProject.tags.join(' · ')}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => onSelectProject(flagshipProject)}
                    className="inline-flex items-center space-x-2 px-5 py-3 rounded-xl bg-[#D4AF37] hover:bg-[#c5a02e] text-slate-950 font-bold text-xs sm:text-sm transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>Probar Demo Interactiva de NexPH</span>
                  </button>

                  <button
                    type="button"
                    onClick={scrollToContact}
                    className="inline-flex items-center space-x-1.5 text-xs sm:text-sm font-semibold text-slate-300 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Solicitar plataforma similar</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.section>
        )}

        {/* CUADRÍCULA DE FICHAS COMPLETAS PARA LOS DEMÁS SISTEMAS */}
        {regularProjects.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {regularProjects.map((proj, idx) => (
              <motion.article
                key={proj.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="group bg-slate-900 border border-white/10 rounded-2xl overflow-hidden flex flex-col justify-between shadow-xl hover:border-purple-400/40 transition-colors"
              >
                <div>
                  <div className="relative h-56 w-full overflow-hidden bg-slate-950">
                    {!failedImages[proj.id] && proj.mockupUrl ? (
                      <img
                        src={proj.mockupUrl}
                        alt={proj.title}
                        onError={() => handleImageError(proj.id)}
                        className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-slate-900 text-center">
                        <span className="font-display text-xl font-bold text-white">{proj.title}</span>
                        <span className="text-xs text-slate-400 mt-1">{proj.category}</span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/35 to-transparent" />
                  </div>

                  <div className="p-6 sm:p-7 space-y-4">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-400">
                      <span className="text-cyan-300 font-medium">{proj.clientIndustry}</span>
                      <span aria-hidden="true">·</span>
                      <span>{proj.statusLabel || 'Demo Interactiva'}</span>
                    </div>

                    <div>
                      <h3 className="text-xl sm:text-2xl font-display font-bold text-white group-hover:text-cyan-300 transition-colors">
                        {proj.title}
                      </h3>
                      <p className="text-xs font-medium text-slate-400 mt-1">
                        {proj.subtitle}
                      </p>
                    </div>

                    <p className="text-sm text-slate-300 leading-relaxed">
                      {proj.description}
                    </p>

                    {proj.metrics && proj.metrics.length > 0 && (
                      <ul className="space-y-2 pt-3 border-t border-white/10">
                        {proj.metrics.map((m) => (
                          <li key={m} className="flex items-start space-x-2 text-xs text-slate-200">
                            <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                            <span>{m}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="text-xs font-mono text-slate-400 pt-2 border-t border-white/10">
                      {proj.tags.join(' · ')}
                    </div>
                  </div>
                </div>

                <div className="px-6 sm:px-7 pb-6 pt-2 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => onSelectProject(proj)}
                    className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold text-xs transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Probar Demo Interactiva</span>
                  </button>

                  <button
                    type="button"
                    onClick={scrollToContact}
                    className="inline-flex items-center space-x-1.5 text-xs font-semibold text-slate-300 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Solicitar proyecto similar</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>

      {/* CONTACTO */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <Contact config={config} />
      </section>
    </div>
  );
}
