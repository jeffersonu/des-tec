import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, CheckCircle2, Play } from 'lucide-react';
import { PortfolioProject } from '../../types';

interface FeaturedProjectsShowcaseProps {
  projects: PortfolioProject[];
  onSelectProject: (project: PortfolioProject) => void;
  onRequestQuote: () => void;
}

export default function FeaturedProjectsShowcase({
  projects,
  onSelectProject,
  onRequestQuote
}: FeaturedProjectsShowcaseProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const flagshipProject = projects.find((p) => p.isFlagship) || projects[0];
  const secondaryProjects = projects.filter((p) => p.id !== flagshipProject?.id);

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  if (!flagshipProject) return null;

  return (
    <section id="proyectos" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Encabezado limpio con jerarquía tipográfica editorial */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold tracking-wide text-purple-700">
            Portafolio real · Software en producción y demos verificables
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-slate-900 tracking-tight [text-wrap:balance]">
            Proyectos desarrollados por Des-Tec
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            No mostramos maquetas vacías. Explora nuestras plataformas reales — encabezadas por <strong>NexPH</strong> — e interactúa directamente con cada sistema antes de cotizar el tuyo.
          </p>
        </div>

        <Link
          to="/proyectos"
          className="inline-flex items-center space-x-2 text-sm font-bold text-slate-900 hover:text-purple-700 transition-colors whitespace-nowrap shrink-0 self-start md:self-end"
        >
          <span>Ver fichas técnicas completas</span>
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>

      {/* BLOQUE PROTAGONISTA: NEXPH (BENTO ASIMÉTRICO 2 COLUMNAS) */}
      <motion.article
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-3xl bg-[#141416] border border-[#D4AF37]/30 overflow-hidden shadow-2xl mb-8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Columna visual */}
          <div className="lg:col-span-6 relative min-h-[280px] lg:min-h-[420px] bg-[#0F1014] overflow-hidden">
            {!failedImages[flagshipProject.id] && flagshipProject.mockupUrl ? (
              <img
                src={flagshipProject.mockupUrl}
                alt={`${flagshipProject.title} — ${flagshipProject.subtitle}`}
                onError={() => handleImageError(flagshipProject.id)}
                className="w-full h-full object-cover object-center"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-[#1B1C22] text-center">
                <span className="font-display text-3xl font-black text-[#D4AF37]">{flagshipProject.title}</span>
                <span className="text-xs text-slate-400 mt-2">{flagshipProject.subtitle}</span>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-[#141416] via-[#141416]/35 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-[#141416]/25 lg:to-[#141416]" />

            {/* Identidad visual real de NexPH sobre el visual */}
            {flagshipProject.brandLogo && (
              <div className="absolute bottom-5 left-5 flex items-center space-x-3 bg-[#141416]/90 backdrop-blur-md border border-[#D4AF37]/35 rounded-xl px-3.5 py-2.5">
                <img
                  src={flagshipProject.brandLogo}
                  alt="Logo NexPH"
                  className="w-9 h-9 rounded-lg object-cover shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div className="text-left">
                  <div className="text-sm font-display font-black leading-none">
                    <span className="text-slate-200">Nex</span>
                    <span className="text-[#D4AF37]">PH</span>
                  </div>
                  <div className="text-[11px] text-slate-300 mt-1">
                    Producto SaaS Propio · Colombia
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Columna narrativa y acción */}
          <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#F3D37A]">
                <span>Proyecto Insignia</span>
                <span aria-hidden="true" className="text-slate-500">·</span>
                <span className="text-slate-300">{flagshipProject.clientIndustry}</span>
                <span aria-hidden="true" className="text-slate-500">·</span>
                <span className="text-emerald-400">{flagshipProject.statusLabel}</span>
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl font-display font-black text-white tracking-tight">
                  {flagshipProject.title}: {flagshipProject.subtitle}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed mt-3">
                  {flagshipProject.description}
                </p>
              </div>

              {flagshipProject.metrics && (
                <ul className="space-y-2.5 pt-3 border-t border-white/10">
                  {flagshipProject.metrics.map((metric) => (
                    <li key={metric} className="flex items-start space-x-2.5 text-xs sm:text-sm text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                      <span>{metric}</span>
                    </li>
                  ))}
                </ul>
              )}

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
                <span>Probar Demo de NexPH</span>
              </button>

              <button
                type="button"
                onClick={onRequestQuote}
                className="inline-flex items-center space-x-1.5 text-xs sm:text-sm font-semibold text-slate-300 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Cotizar un SaaS similar</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </motion.article>

      {/* CUADRÍCULA 2x2 CON LOS OTROS 4 SISTEMAS REALES */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {secondaryProjects.map((project, index) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="group rounded-2xl bg-slate-900 border border-white/10 overflow-hidden flex flex-col justify-between hover:border-purple-400/40 transition-colors"
          >
            <div>
              <div className="relative h-52 w-full overflow-hidden bg-slate-950">
                {!failedImages[project.id] && project.mockupUrl ? (
                  <img
                    src={project.mockupUrl}
                    alt={project.title}
                    onError={() => handleImageError(project.id)}
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-slate-900 text-center">
                    <span className="font-display text-lg font-bold text-white">{project.title}</span>
                    <span className="text-xs text-slate-400 mt-1">{project.category}</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/35 to-transparent" />
              </div>

              <div className="p-6 space-y-3.5">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-400">
                  <span className="text-cyan-300 font-medium">{project.clientIndustry}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.statusLabel || 'Demo Interactiva'}</span>
                </div>

                <div>
                  <h3 className="text-xl font-display font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs font-medium text-slate-400 mt-0.5">
                    {project.subtitle}
                  </p>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed">
                  {project.description}
                </p>

                <div className="text-xs font-mono text-slate-400 pt-2 border-t border-white/10">
                  {project.tags.join(' · ')}
                </div>
              </div>
            </div>

            <div className="px-6 pb-6 pt-2 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold text-xs transition-colors cursor-pointer whitespace-nowrap"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Probar Demo Interactiva</span>
              </button>

              <button
                type="button"
                onClick={onRequestQuote}
                className="text-xs font-semibold text-slate-300 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                Solicitar similar
              </button>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
