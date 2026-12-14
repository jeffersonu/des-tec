import React from 'react';
import { Code2, ShieldCheck, CreditCard, MessageSquare, Server, Layers } from 'lucide-react';
import { motion } from 'motion/react';

// Capacidades y entregas comprobables (reemplaza contadores genéricos o contradictorios)
export default function Stats() {
  const capabilities = [
    {
      id: 'demos-vivas',
      icon: Layers,
      value: '5 Sistemas',
      label: 'Probables en Vivo',
      desc: 'NexPH, CRM WhatsApp, RemodelacionesYa, CargoFlow y POS.'
    },
    {
      id: 'codigo-propio',
      icon: Code2,
      value: '100% Propio',
      label: 'Código a Medida',
      desc: 'React, TypeScript y PostgreSQL sin plantillas genéricas.'
    },
    {
      id: 'pagos-colombia',
      icon: CreditCard,
      value: 'COP Nativo',
      label: 'Recaudo Colombia',
      desc: 'Integración de PSE, Nequi, Daviplata y Bre-B con idempotencia.'
    },
    {
      id: 'canales-reales',
      icon: MessageSquare,
      value: 'Correo + WA',
      label: 'Embudo Conectado',
      desc: 'Brevo autenticado DKIM/DMARC y flujo directo a WhatsApp.'
    },
    {
      id: 'sin-licencias',
      icon: Server,
      value: '0 Cuotas',
      label: 'Por Usuario',
      desc: 'Infraestructura propia sin pagar suscripciones por cada asiento.'
    },
    {
      id: 'seguridad-ley',
      icon: ShieldCheck,
      value: 'Ley 1581',
      label: 'Seguridad OWASP',
      desc: 'Roles RBAC, control anti-IDOR y protección de datos personales.'
    }
  ];

  return (
    <section id="metricas-estudio" className="py-16 relative overflow-hidden border-t border-b border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Encabezado limpio sin cápsulas innecesarias */}
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2.5">
          <p className="text-xs font-semibold tracking-wide text-purple-700">
            Capacidades y entregas verificables
          </p>
          <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900 tracking-tight [text-wrap:balance]">
            Ingeniería comprobable desde el primer clic
          </h3>
          <p className="text-sm text-slate-600 font-sans">
            En lugar de prometer cifras genéricas, te mostramos las garantías técnicas que respaldan cada proyecto que construimos.
          </p>
        </div>

        {/* Cuadrícula de capacidades */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {capabilities.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                id={`stat-card-${item.id}`}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1], delay: index * 0.04 }}
                className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex items-start space-x-4 text-left hover:border-purple-500/40 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-cyan-300 shrink-0 mt-0.5">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="space-y-1 min-w-0">
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <span className="font-mono font-bold tabular-nums text-base text-white">
                      {item.value}
                    </span>
                    <span className="text-xs font-semibold text-cyan-300">
                      · {item.label}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
