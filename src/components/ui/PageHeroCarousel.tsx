import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

export interface CarouselSlide {
  id: string;
  image: string;
  mobileImage?: string;
  tabletImage?: string;
  badge?: string;
  title: string;
  subtitle?: string;
  description: string;
  ctaText?: string;
  ctaAction?: () => void;
  tags?: string[];
  themeColor?: 'sky' | 'emerald' | 'amber' | 'purple' | 'indigo';
}

interface PageHeroCarouselProps {
  slides: CarouselSlide[];
  autoPlayInterval?: number; // En milisegundos, por defecto 6000ms
  variant?: 'hero' | 'banner'; // 'hero' para encabezado superior (h1), 'banner' para franja interna (h2)
  className?: string;
}

export default function PageHeroCarousel({
  slides,
  autoPlayInterval = 6000,
  variant = 'hero',
  className = ''
}: PageHeroCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const shouldReduceMotion = useReducedMotion();

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);
  const touchEndY = useRef<number | null>(null);

  const slideCount = slides?.length || 0;
  const safeIndex = slideCount > 0 ? currentIndex % slideCount : 0;
  const currentSlide = slides[safeIndex];

  // Reinicia el intervalo automático solo cuando hay más de una diapositiva y no está pausado
  const startAutoTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (slideCount <= 1 || isPaused) return;

    timerRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slideCount);
    }, autoPlayInterval);
  }, [slideCount, autoPlayInterval, isPaused]);

  useEffect(() => {
    startAutoTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [startAutoTimer]);

  const handleNext = useCallback(() => {
    if (slideCount <= 1) return;
    setCurrentIndex((prev) => (prev + 1) % slideCount);
    startAutoTimer();
  }, [slideCount, startAutoTimer]);

  const handlePrev = useCallback(() => {
    if (slideCount <= 1) return;
    setCurrentIndex((prev) => (prev - 1 + slideCount) % slideCount);
    startAutoTimer();
  }, [slideCount, startAutoTimer]);

  // Soporte táctil horizontal sin interferir con el scroll vertical del navegador móvil
  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.targetTouches[0];
    touchStartX.current = touch.clientX;
    touchStartY.current = touch.clientY;
    touchEndX.current = null;
    touchEndY.current = null;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    const touch = e.targetTouches[0];
    touchEndX.current = touch.clientX;
    touchEndY.current = touch.clientY;
  };

  const handleTouchEnd = () => {
    if (
      touchStartX.current === null ||
      touchEndX.current === null ||
      touchStartY.current === null ||
      touchEndY.current === null
    ) {
      return;
    }

    const deltaX = touchStartX.current - touchEndX.current;
    const deltaY = touchStartY.current - touchEndY.current;

    if (Math.abs(deltaX) > 45 && Math.abs(deltaX) > Math.abs(deltaY)) {
      if (deltaX > 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }

    touchStartX.current = null;
    touchStartY.current = null;
    touchEndX.current = null;
    touchEndY.current = null;
  };

  if (!currentSlide) return null;

  // Transiciones aceleradas por GPU (únicamente opacity y transform) respetando prefers-reduced-motion
  const slideVariants = {
    enter: {
      opacity: 0,
      scale: shouldReduceMotion ? 1 : 1.025
    },
    center: {
      opacity: 1,
      scale: 1,
      transition: {
        opacity: { duration: shouldReduceMotion ? 0.2 : 0.65, ease: [0.22, 1, 0.36, 1] as const },
        scale: { duration: shouldReduceMotion ? 0.2 : 0.9, ease: [0.22, 1, 0.36, 1] as const }
      }
    },
    exit: {
      opacity: 0,
      scale: shouldReduceMotion ? 1 : 0.99,
      transition: {
        opacity: { duration: shouldReduceMotion ? 0.15 : 0.45, ease: [0.22, 1, 0.36, 1] as const },
        scale: { duration: shouldReduceMotion ? 0.15 : 0.5 }
      }
    }
  };

  const themeStyles = {
    sky: {
      eyebrowBar: 'bg-sky-400',
      eyebrowText: 'text-sky-300',
      buttonBg: 'bg-sky-400 hover:bg-sky-300 text-slate-950 focus-visible:ring-sky-300'
    },
    emerald: {
      eyebrowBar: 'bg-emerald-400',
      eyebrowText: 'text-emerald-300',
      buttonBg: 'bg-emerald-400 hover:bg-emerald-300 text-slate-950 focus-visible:ring-emerald-300'
    },
    amber: {
      eyebrowBar: 'bg-amber-400',
      eyebrowText: 'text-amber-300',
      buttonBg: 'bg-amber-400 hover:bg-amber-300 text-slate-950 focus-visible:ring-amber-300'
    },
    purple: {
      eyebrowBar: 'bg-violet-400',
      eyebrowText: 'text-violet-300',
      buttonBg: 'bg-violet-500 hover:bg-violet-400 text-white focus-visible:ring-violet-300'
    },
    indigo: {
      eyebrowBar: 'bg-indigo-400',
      eyebrowText: 'text-indigo-300',
      buttonBg: 'bg-indigo-500 hover:bg-indigo-400 text-white focus-visible:ring-indigo-300'
    }
  };

  const style = themeStyles[currentSlide.themeColor || 'sky'];
  const isBanner = variant === 'banner';

  // Proporciones panorámicas reales: hero superior equilibrado vs. franja de sección compacta
  const heightClasses = isBanner
    ? 'min-h-[430px] sm:min-h-[470px] sm:h-[490px] lg:h-[530px] xl:h-[560px]'
    : 'min-h-[540px] h-[78dvh] sm:min-h-[580px] sm:h-[74vh] lg:min-h-[620px] lg:h-[78vh] lg:max-h-[760px]';

  const contentPaddingClasses = isBanner
    ? 'py-14 sm:py-16 lg:py-20'
    : 'pt-24 sm:pt-28 lg:pt-32 pb-14 sm:pb-16';

  const titleClasses = isBanner
    ? 'text-[clamp(1.75rem,3.2vw,3rem)] font-display font-black text-white tracking-tight leading-[1.12] [text-wrap:balance]'
    : 'text-[clamp(2rem,4vw,3.65rem)] font-display font-black text-white tracking-tight leading-[1.08] [text-wrap:balance]';

  const hasImageError = Boolean(failedImages[currentSlide.id]);

  return (
    <div
      role="region"
      aria-roledescription="carrusel"
      aria-label={isBanner ? 'Enfoque de ingeniería Des-Tec' : 'Destacados principales de Des-Tec'}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      className={`relative w-full ${heightClasses} bg-slate-950 overflow-hidden select-none group ${className}`}
    >
      {/* FONDO PANORÁMICO 100% FULL-BLEED */}
      <AnimatePresence initial={false}>
        <motion.div
          key={currentSlide.id}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          className="absolute inset-0 w-full h-full overflow-hidden"
        >
          {!hasImageError ? (
            <picture className="w-full h-full block">
              {currentSlide.mobileImage && (
                <source media="(max-width: 639px)" srcSet={currentSlide.mobileImage} />
              )}
              {currentSlide.tabletImage && (
                <source media="(max-width: 1023px)" srcSet={currentSlide.tabletImage} />
              )}
              <img
                src={currentSlide.image}
                alt={currentSlide.title}
                onError={() =>
                  setFailedImages((prev) => ({
                    ...prev,
                    [currentSlide.id]: true
                  }))
                }
                className="w-full h-full object-cover object-center lg:object-right select-none"
                referrerPolicy="no-referrer"
                draggable={false}
              />
            </picture>
          ) : (
            /* Respaldo limpio si alguna imagen no logra cargarse */
            <div className="w-full h-full bg-slate-950 bg-[radial-gradient(rgba(148,163,184,0.16)_1px,transparent_1px)] [background-size:28px_28px]" />
          )}

          {/* Scrim direccional para garantizar contraste AA+ sin opacar el motivo visual derecho */}
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/88 via-slate-950/65 to-slate-950/92 pointer-events-none sm:hidden" />
          <div className="hidden sm:block absolute inset-0 bg-gradient-to-r from-slate-950/92 via-slate-950/68 to-slate-950/15 pointer-events-none" />
          <div className="hidden sm:block absolute inset-0 bg-gradient-to-b from-slate-950/50 via-transparent to-slate-950/70 pointer-events-none" />
        </motion.div>
      </AnimatePresence>

      {/* CONTENIDO EDITORIAL HTML ALINEADO AL CONTENEDOR PRINCIPAL */}
      <div
        className={`relative z-10 max-w-7xl mx-auto px-14 sm:px-16 lg:px-14 h-full flex flex-col justify-center items-start ${contentPaddingClasses} pointer-events-none`}
      >
        <div className="max-w-2xl space-y-4 sm:space-y-5 pointer-events-auto">
          {/* Eyebrow editorial limpio (sin cápsulas ni iconos decorativos) */}
          {currentSlide.badge && (
            <motion.div
              key={`eyebrow-${currentSlide.id}`}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08, duration: 0.35 }}
              className="flex items-center gap-3"
            >
              <span className={`inline-block w-7 h-[2px] ${style.eyebrowBar}`} aria-hidden="true" />
              <span className={`text-xs font-mono font-semibold tracking-[0.14em] uppercase ${style.eyebrowText}`}>
                {currentSlide.badge}
              </span>
            </motion.div>
          )}

          {/* Jerarquía semántica: h1 para el Hero de página, h2 para banner interno (Nosotros) */}
          {isBanner ? (
            <motion.h2
              key={`title-${currentSlide.id}`}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.14, duration: 0.45 }}
              className={titleClasses}
            >
              {currentSlide.title}
            </motion.h2>
          ) : (
            <motion.h1
              key={`title-${currentSlide.id}`}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.14, duration: 0.45 }}
              className={titleClasses}
            >
              {currentSlide.title}
            </motion.h1>
          )}

          {currentSlide.description && (
            <motion.p
              key={`desc-${currentSlide.id}`}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.45 }}
              className="text-sm sm:text-base md:text-[17px] text-slate-200/95 font-sans leading-relaxed max-w-xl"
            >
              {currentSlide.description}
            </motion.p>
          )}

          {/* Metadatos tipográficos sobrios separados por middots en lugar de pilas de cápsulas */}
          {currentSlide.tags && currentSlide.tags.length > 0 && (
            <motion.p
              key={`meta-${currentSlide.id}`}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.26, duration: 0.4 }}
              className="text-xs sm:text-[13px] font-mono text-slate-300/90 tracking-wide leading-relaxed"
            >
              {currentSlide.tags.join('  ·  ')}
            </motion.p>
          )}

          {/* Único CTA principal por diapositiva */}
          {currentSlide.ctaText && currentSlide.ctaAction && (
            <motion.div
              key={`cta-${currentSlide.id}`}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.32, duration: 0.45 }}
              className="pt-1 sm:pt-2"
            >
              <button
                type="button"
                onClick={currentSlide.ctaAction}
                className={`inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 rounded-xl font-bold text-xs sm:text-sm uppercase tracking-wider cursor-pointer transition-colors shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 ${style.buttonBg}`}
              >
                <span>{currentSlide.ctaText}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </motion.div>
          )}
        </div>
      </div>

      {/* ÚNICOS CONTROLES: FLECHAS LATERALES CIRCULARES A LOS COSTADOS */}
      {slideCount > 1 && (
        <>
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Diapositiva anterior"
            className="flex absolute left-2.5 sm:left-4 lg:left-6 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-slate-950/65 hover:bg-slate-900/90 border border-white/15 text-white items-center justify-center backdrop-blur-md opacity-85 hover:opacity-100 transition-opacity cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Siguiente diapositiva"
            className="flex absolute right-2.5 sm:right-4 lg:right-6 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-slate-950/65 hover:bg-slate-900/90 border border-white/15 text-white items-center justify-center backdrop-blur-md opacity-85 hover:opacity-100 transition-opacity cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </>
      )}
    </div>
  );
}
