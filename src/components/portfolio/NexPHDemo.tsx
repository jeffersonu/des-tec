import React, { useState } from 'react';
import {
  Building2,
  CreditCard,
  ShieldCheck,
  FileSpreadsheet,
  CheckCircle2,
  Clock,
  Lock,
  Users,
  Receipt,
  ArrowRight
} from 'lucide-react';

type NexRole = 'ADMIN' | 'RESIDENTE';
type NexTab = 'resumen' | 'pagos' | 'contabilidad' | 'seguridad';
type MetodoPago = 'PSE' | 'Nequi' | 'Daviplata' | 'Bre-B';

interface CuotaUnidad {
  id: string;
  torre: string;
  unidad: string;
  titular: string;
  periodo: string;
  valorCop: number;
  estado: 'Pagado' | 'Pendiente';
  metodo?: MetodoPago;
  referencia?: string;
  fechaPago?: string;
}

interface ConjuntoDemo {
  id: string;
  nombre: string;
  ciudad: string;
  unidadesTotales: number;
  gastosMesCop: number;
  cuotas: CuotaUnidad[];
}

// Datos simulados para demostración interactiva (sin información real de clientes - Ley 1581 de 2012)
const INITIAL_CONJUNTOS: ConjuntoDemo[] = [
  {
    id: 'arboleda',
    nombre: 'Conjunto Arboleda del Chicó',
    ciudad: 'Bogotá D.C.',
    unidadesTotales: 120,
    gastosMesCop: 29450000,
    cuotas: [
      {
        id: 'C-101',
        torre: 'Torre A',
        unidad: 'Apto 302',
        titular: 'Andrés Morales',
        periodo: '2026-12',
        valorCop: 385000,
        estado: 'Pagado',
        metodo: 'PSE',
        referencia: 'NXPH-ARB-202612-302',
        fechaPago: '2026-12-03 09:14'
      },
      {
        id: 'C-102',
        torre: 'Torre A',
        unidad: 'Apto 405',
        titular: 'Camila Rodríguez',
        periodo: '2026-12',
        valorCop: 385000,
        estado: 'Pendiente'
      },
      {
        id: 'C-103',
        torre: 'Torre B',
        unidad: 'Apto 801',
        titular: 'Julián Herrera',
        periodo: '2026-12',
        valorCop: 420000,
        estado: 'Pagado',
        metodo: 'Bre-B',
        referencia: 'NXPH-ARB-202612-801',
        fechaPago: '2026-12-04 15:42'
      },
      {
        id: 'C-104',
        torre: 'Torre B',
        unidad: 'Apto 204',
        titular: 'Mariana Gómez',
        periodo: '2026-12',
        valorCop: 385000,
        estado: 'Pendiente'
      },
      {
        id: 'C-105',
        torre: 'Torre C',
        unidad: 'Apto 603',
        titular: 'Felipe Castellanos',
        periodo: '2026-12',
        valorCop: 420000,
        estado: 'Pagado',
        metodo: 'Nequi',
        referencia: 'NXPH-ARB-202612-603',
        fechaPago: '2026-12-05 11:08'
      }
    ]
  },
  {
    id: 'cedritos',
    nombre: 'Torres de Cedritos Reservado',
    ciudad: 'Bogotá D.C.',
    unidadesTotales: 84,
    gastosMesCop: 18900000,
    cuotas: [
      {
        id: 'C-201',
        torre: 'Torre 1',
        unidad: 'Apto 501',
        titular: 'Laura Sánchez',
        periodo: '2026-12',
        valorCop: 310000,
        estado: 'Pagado',
        metodo: 'Daviplata',
        referencia: 'NXPH-CED-202612-501',
        fechaPago: '2026-12-02 18:22'
      },
      {
        id: 'C-202',
        torre: 'Torre 1',
        unidad: 'Apto 704',
        titular: 'Diego Pardo',
        periodo: '2026-12',
        valorCop: 310000,
        estado: 'Pendiente'
      },
      {
        id: 'C-203',
        torre: 'Torre 2',
        unidad: 'Apto 102',
        titular: 'Paula Ortiz',
        periodo: '2026-12',
        valorCop: 340000,
        estado: 'Pagado',
        metodo: 'PSE',
        referencia: 'NXPH-CED-202612-102',
        fechaPago: '2026-12-05 08:30'
      }
    ]
  }
];

const METODOS_COLOMBIA: { id: MetodoPago; detalle: string; comision: string }[] = [
  { id: 'PSE', detalle: 'Débito bancario nacional', comision: 'Conciliación automática vía webhook' },
  { id: 'Nequi', detalle: 'Pago móvil inmediato', comision: 'Validación instantánea por referencia' },
  { id: 'Daviplata', detalle: 'Billetera digital Colombia', comision: 'Confirmación con llave de idempotencia' },
  { id: 'Bre-B', detalle: 'Transferencia inmediata interoperable', comision: 'Acreditación y asiento contable al instante' }
];

const formatCOP = (valor: number) =>
  new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0
  }).format(valor);

export default function NexPHDemo() {
  const [conjuntos, setConjuntos] = useState<ConjuntoDemo[]>(INITIAL_CONJUNTOS);
  const [selectedConjuntoId, setSelectedConjuntoId] = useState<string>('arboleda');
  const [role, setRole] = useState<NexRole>('ADMIN');
  const [activeTab, setActiveTab] = useState<NexTab>('resumen');
  const [selectedMetodo, setSelectedMetodo] = useState<MetodoPago>('PSE');
  const [selectedCuotaId, setSelectedCuotaId] = useState<string>('C-102');
  const [lastReceipt, setLastReceipt] = useState<{
    referencia: string;
    unidad: string;
    valor: number;
    metodo: MetodoPago;
  } | null>(null);

  const conjunto = conjuntos.find((c) => c.id === selectedConjuntoId) || conjuntos[0];
  const pendientes = conjunto.cuotas.filter((q) => q.estado === 'Pendiente');
  const pagadas = conjunto.cuotas.filter((q) => q.estado === 'Pagado');

  // En vista Residente solo se muestra su propia unidad (ejemplo de aislamiento anti-IDOR)
  const cuotasVisibles = role === 'RESIDENTE' ? conjunto.cuotas.slice(1, 2) : conjunto.cuotas;

  const recaudoMuestra = pagadas.reduce((acc, q) => acc + q.valorCop, 0);
  const carteraPendiente = pendientes.reduce((acc, q) => acc + q.valorCop, 0);
  // Proyección base del conjunto sumando los pagos simulados en vivo
  const recaudoMensualConjunto = (conjunto.id === 'arboleda' ? 36400000 : 22100000) + recaudoMuestra;
  const saldoNetoMes = recaudoMensualConjunto - conjunto.gastosMesCop;

  const cuotaActiva =
    pendientes.find((p) => p.id === selectedCuotaId) ||
    pendientes[0] ||
    null;

  // Simula el flujo seguro de pago en Colombia con referencia única e idempotencia
  const handleSimularPago = () => {
    if (!cuotaActiva) return;

    const prefix = conjunto.id === 'arboleda' ? 'ARB' : 'CED';
    const refUnica = `NXPH-${prefix}-${cuotaActiva.periodo.replace('-', '')}-${cuotaActiva.unidad.replace(/\D/g, '')}`;
    const ahora = new Date().toISOString().replace('T', ' ').slice(0, 16);

    setConjuntos((prev) =>
      prev.map((c) => {
        if (c.id !== conjunto.id) return c;
        return {
          ...c,
          cuotas: c.cuotas.map((q) =>
            q.id === cuotaActiva.id && q.estado === 'Pendiente'
              ? {
                  ...q,
                  estado: 'Pagado',
                  metodo: selectedMetodo,
                  referencia: refUnica,
                  fechaPago: ahora
                }
              : q
          )
        };
      })
    );

    setLastReceipt({
      referencia: refUnica,
      unidad: `${cuotaActiva.torre} · ${cuotaActiva.unidad}`,
      valor: cuotaActiva.valorCop,
      metodo: selectedMetodo
    });
  };

  const handleChangeConjunto = (id: string) => {
    setSelectedConjuntoId(id);
    setLastReceipt(null);
    const nextConjunto = conjuntos.find((c) => c.id === id);
    const firstPending = nextConjunto?.cuotas.find((q) => q.estado === 'Pendiente');
    if (firstPending) setSelectedCuotaId(firstPending.id);
  };

  const tabs: { id: NexTab; label: string; icon: React.ComponentType<any> }[] = [
    { id: 'resumen', label: 'Resumen Conjunto', icon: Building2 },
    { id: 'pagos', label: 'Pagos COP', icon: CreditCard },
    { id: 'contabilidad', label: 'Contabilidad', icon: FileSpreadsheet },
    { id: 'seguridad', label: 'Roles y Seguridad', icon: ShieldCheck }
  ];

  return (
    <div className="flex-1 flex flex-col lg:flex-row overflow-hidden bg-[#141416] text-slate-100">
      {/* BARRA LATERAL NEXPH */}
      <aside className="w-full lg:w-64 bg-[#101012] border-b lg:border-b-0 lg:border-r border-white/10 p-4 flex flex-col justify-between shrink-0">
        <div className="space-y-5">
          {/* Marca oficial NexPH */}
          <div className="flex items-center space-x-3 pb-4 border-b border-white/10">
            <img
              src="/icons/social/logo-nexph.png"
              alt="Logo NexPH"
              className="w-10 h-10 rounded-lg object-cover border border-[#D4AF37]/40 shrink-0"
              referrerPolicy="no-referrer"
            />
            <div className="min-w-0">
              <div className="font-display font-black text-base tracking-tight leading-none">
                <span className="text-slate-200">Nex</span>
                <span className="text-[#D4AF37]">PH</span>
              </div>
              <p className="text-[11px] text-slate-400 mt-1 truncate">
                Propiedad Horizontal · COP
              </p>
            </div>
          </div>

          {/* Selector de conjunto (aislamiento multi-tenant) */}
          <div className="space-y-1.5">
            <label htmlFor="nexph-conjunto-select" className="text-[11px] font-medium text-slate-400 block">
              Copropiedad activa
            </label>
            <select
              id="nexph-conjunto-select"
              value={selectedConjuntoId}
              onChange={(e) => handleChangeConjunto(e.target.value)}
              className="w-full bg-[#1B1C22] border border-white/10 rounded-lg px-3 py-2 text-xs font-medium text-slate-100 focus:outline-none focus:border-[#D4AF37]"
            >
              {conjuntos.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nombre}
                </option>
              ))}
            </select>
          </div>

          {/* Selector de Rol para demostrar RBAC */}
          <div className="space-y-1.5">
            <span className="text-[11px] font-medium text-slate-400 block">Simular vista de rol</span>
            <div className="grid grid-cols-2 gap-1 p-1 bg-[#1B1C22] rounded-lg border border-white/10">
              <button
                type="button"
                onClick={() => setRole('ADMIN')}
                className={`px-2 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  role === 'ADMIN'
                    ? 'bg-[#D4AF37] text-slate-950'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Administrador
              </button>
              <button
                type="button"
                onClick={() => setRole('RESIDENTE')}
                className={`px-2 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  role === 'RESIDENTE'
                    ? 'bg-[#D4AF37] text-slate-950'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Residente
              </button>
            </div>
          </div>

          {/* Navegación interna del SaaS */}
          <nav className="flex lg:flex-col gap-1 overflow-x-auto pb-1 lg:pb-0">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2.5 px-3 py-2.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#D4AF37]/15 text-[#F3D37A] border border-[#D4AF37]/30'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white border border-transparent'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="hidden lg:block pt-4 mt-4 border-t border-white/10 text-[11px] text-slate-400 space-y-1">
          <div className="font-semibold text-slate-200">Arquitectura real</div>
          <div>Express · TypeScript · PostgreSQL · Drizzle ORM</div>
          <div className="text-slate-500">Datos ficticios de demostración</div>
        </div>
      </aside>

      {/* ESPACIO PRINCIPAL INTERACTIVO */}
      <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-6 bg-[#141416]">
        {/* Cabecera contextual */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-white/10">
          <div>
            <div className="text-xs text-[#D4AF37] font-medium">
              {conjunto.ciudad} · {conjunto.unidadesTotales} unidades · Rol: {role === 'ADMIN' ? 'Administrador' : 'Residente (Apto 405)'}
            </div>
            <h2 className="text-xl sm:text-2xl font-display font-bold text-white mt-0.5">
              {conjunto.nombre}
            </h2>
          </div>

          {activeTab !== 'pagos' && pendientes.length > 0 && (
            <button
              type="button"
              onClick={() => setActiveTab('pagos')}
              className="inline-flex items-center space-x-2 px-4 py-2 rounded-lg bg-[#D4AF37] hover:bg-[#c5a02e] text-slate-950 font-bold text-xs transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              <span>Probar pago PSE / Nequi / Bre-B</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* VISTA 1: RESUMEN DEL CONJUNTO */}
        {activeTab === 'resumen' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-[#1B1C22] border border-white/10 space-y-1">
                <span className="text-xs text-slate-400">Recaudo del mes</span>
                <div className="text-xl font-mono font-bold tabular-nums text-white">
                  {formatCOP(recaudoMensualConjunto)}
                </div>
                <div className="text-xs text-emerald-400">Conciliación automática activa</div>
              </div>

              <div className="p-4 rounded-xl bg-[#1B1C22] border border-white/10 space-y-1">
                <span className="text-xs text-slate-400">Saldo neto proyectado</span>
                <div className="text-xl font-mono font-bold tabular-nums text-[#F3D37A]">
                  {formatCOP(saldoNetoMes)}
                </div>
                <div className="text-xs text-slate-400">Ingresos menos egresos del periodo</div>
              </div>

              <div className="p-4 rounded-xl bg-[#1B1C22] border border-white/10 space-y-1">
                <span className="text-xs text-slate-400">Cartera pendiente en muestra</span>
                <div className="text-xl font-mono font-bold tabular-nums text-white">
                  {formatCOP(carteraPendiente)}
                </div>
                <div className="text-xs text-slate-400">
                  {pendientes.length} {pendientes.length === 1 ? 'cuota por conciliar' : 'cuotas por conciliar'}
                </div>
              </div>
            </div>

            {role === 'RESIDENTE' && (
              <div className="p-4 rounded-xl bg-[#1B1C22] border border-[#D4AF37]/30 text-xs text-slate-200 leading-relaxed">
                <strong className="text-[#F3D37A]">Aislamiento de privacidad (Anti-IDOR):</strong> Con el rol <strong>Residente</strong>, el servidor filtra las consultas por ID de unidad y copropiedad; nunca se exponen saldos ni datos personales de otros apartamentos.
              </div>
            )}

            {/* Tabla de cuotas de administración */}
            <div className="rounded-xl bg-[#1B1C22] border border-white/10 overflow-hidden">
              <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-white">Estado de cuotas · Periodo 2026-12</h3>
                <span className="text-xs text-slate-400">Valores en COP</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-black/20 text-slate-400 border-b border-white/10">
                    <tr>
                      <th className="px-4 py-3 font-medium">Unidad</th>
                      <th className="px-4 py-3 font-medium">Titular</th>
                      <th className="px-4 py-3 font-medium">Valor</th>
                      <th className="px-4 py-3 font-medium">Estado</th>
                      <th className="px-4 py-3 font-medium">Medio / Referencia</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {cuotasVisibles.map((q) => (
                      <tr key={q.id} className="hover:bg-white/[0.02]">
                        <td className="px-4 py-3 font-semibold text-white whitespace-nowrap">
                          {q.torre} · {q.unidad}
                        </td>
                        <td className="px-4 py-3 text-slate-300 whitespace-nowrap">{q.titular}</td>
                        <td className="px-4 py-3 font-mono tabular-nums text-slate-100 whitespace-nowrap">
                          {formatCOP(q.valorCop)}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          {q.estado === 'Pagado' ? (
                            <span className="inline-flex items-center space-x-1 text-emerald-400 font-semibold">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>Pagado</span>
                            </span>
                          ) : (
                            <span className="inline-flex items-center space-x-1 text-amber-300 font-semibold">
                              <Clock className="w-3.5 h-3.5" />
                              <span>Pendiente</span>
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-3 text-slate-400 font-mono text-[11px] whitespace-nowrap">
                          {q.estado === 'Pagado' ? `${q.metodo} · ${q.referencia}` : 'Sin pago registrado'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* VISTA 2: SIMULADOR DE PAGOS COLOMBIA */}
        {activeTab === 'pagos' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 space-y-5">
              <div className="p-5 rounded-xl bg-[#1B1C22] border border-white/10 space-y-4">
                <div>
                  <h3 className="text-base font-bold text-white">Simulador de Recaudo en Colombia</h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Selecciona una cuota pendiente y un medio local para ver la conciliación instantánea con referencia única de idempotencia.
                  </p>
                </div>

                {pendientes.length === 0 ? (
                  <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-300">
                    Todas las cuotas de muestra de este conjunto ya están conciliadas y al día. Cambia de conjunto en el panel izquierdo para probar otra cuota.
                  </div>
                ) : (
                  <>
                    <div className="space-y-2">
                      <label htmlFor="nexph-cuota-select" className="text-xs font-medium text-slate-300 block">
                        Cuota de administración pendiente
                      </label>
                      <select
                        id="nexph-cuota-select"
                        value={cuotaActiva?.id || ''}
                        onChange={(e) => setSelectedCuotaId(e.target.value)}
                        className="w-full bg-[#141416] border border-white/10 rounded-lg px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                      >
                        {pendientes.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.torre} · {p.unidad} ({p.titular}) — {formatCOP(p.valorCop)}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-2">
                      <span className="text-xs font-medium text-slate-300 block">Medio de pago local</span>
                      <div className="grid grid-cols-2 gap-2.5">
                        {METODOS_COLOMBIA.map((m) => (
                          <button
                            key={m.id}
                            type="button"
                            onClick={() => setSelectedMetodo(m.id)}
                            className={`p-3 rounded-lg border text-left transition-colors cursor-pointer ${
                              selectedMetodo === m.id
                                ? 'bg-[#D4AF37]/15 border-[#D4AF37] text-white'
                                : 'bg-[#141416] border-white/10 text-slate-300 hover:border-white/25'
                            }`}
                          >
                            <div className="text-xs font-bold">{m.id}</div>
                            <div className="text-[11px] text-slate-400 mt-0.5">{m.detalle}</div>
                          </button>
                        ))}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleSimularPago}
                      className="w-full py-3 px-4 rounded-lg bg-[#D4AF37] hover:bg-[#c5a02e] text-slate-950 font-bold text-xs transition-colors cursor-pointer"
                    >
                      Simular pago por {selectedMetodo} ({cuotaActiva ? formatCOP(cuotaActiva.valorCop) : ''})
                    </button>
                  </>
                )}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="p-5 rounded-xl bg-[#1B1C22] border border-white/10 space-y-3">
                <div className="flex items-center space-x-2 text-[#F3D37A]">
                  <Receipt className="w-4 h-4" />
                  <h4 className="text-sm font-bold text-white">Comprobante e Idempotencia</h4>
                </div>
                {lastReceipt ? (
                  <div className="space-y-2.5 text-xs">
                    <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 font-semibold">
                      Pago conciliado y asentado en contabilidad del conjunto
                    </div>
                    <div className="flex justify-between py-1 border-b border-white/5">
                      <span className="text-slate-400">Referencia única</span>
                      <span className="font-mono text-white">{lastReceipt.referencia}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-white/5">
                      <span className="text-slate-400">Unidad</span>
                      <span className="text-white">{lastReceipt.unidad}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-white/5">
                      <span className="text-slate-400">Medio</span>
                      <span className="text-white">{lastReceipt.metodo}</span>
                    </div>
                    <div className="flex justify-between py-1">
                      <span className="text-slate-400">Monto acreditado</span>
                      <span className="font-mono font-bold tabular-nums text-[#F3D37A]">
                        {formatCOP(lastReceipt.valor)}
                      </span>
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Ejecuta un pago simulado para generar una referencia única por conjunto, unidad y periodo. En producción, el backend verifica la firma criptográfica del webhook y bloquea cobros duplicados.
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* VISTA 3: CONTABILIDAD POR CONJUNTO */}
        {activeTab === 'contabilidad' && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-[#1B1C22] border border-white/10">
                <div className="text-xs text-slate-400">Total Ingresos Mes</div>
                <div className="text-xl font-mono font-bold tabular-nums text-emerald-400 mt-1">
                  {formatCOP(recaudoMensualConjunto)}
                </div>
              </div>
              <div className="p-4 rounded-xl bg-[#1B1C22] border border-white/10">
                <div className="text-xs text-slate-400">Egresos Operativos</div>
                <div className="text-xl font-mono font-bold tabular-nums text-slate-200 mt-1">
                  {formatCOP(conjunto.gastosMesCop)}
                </div>
              </div>
              <div className="p-4 rounded-xl bg-[#1B1C22] border border-white/10">
                <div className="text-xs text-slate-400">Superávit / Fondo Reserva</div>
                <div className="text-xl font-mono font-bold tabular-nums text-[#F3D37A] mt-1">
                  {formatCOP(saldoNetoMes)}
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-[#1B1C22] border border-white/10 overflow-hidden">
              <div className="px-4 py-3 border-b border-white/10 text-sm font-semibold text-white">
                Rubros contables del periodo · {conjunto.nombre}
              </div>
              <div className="divide-y divide-white/5 text-xs">
                {[
                  { rubro: 'Recaudo cuotas ordinarias de administración', tipo: 'Ingreso', valor: recaudoMensualConjunto },
                  { rubro: 'Servicio de vigilancia y portería 24/7', tipo: 'Egreso', valor: Math.round(conjunto.gastosMesCop * 0.56) },
                  { rubro: 'Aseo, zonas comunes y jardinería', tipo: 'Egreso', valor: Math.round(conjunto.gastosMesCop * 0.24) },
                  { rubro: 'Mantenimiento de ascensores y motobombas', tipo: 'Egreso', valor: Math.round(conjunto.gastosMesCop * 0.20) }
                ].map((item) => (
                  <div key={item.rubro} className="px-4 py-3 flex items-center justify-between gap-4">
                    <div>
                      <div className="font-medium text-white">{item.rubro}</div>
                      <div className="text-[11px] text-slate-400">{item.tipo}</div>
                    </div>
                    <div
                      className={`font-mono font-bold tabular-nums whitespace-nowrap ${
                        item.tipo === 'Ingreso' ? 'text-emerald-400' : 'text-slate-300'
                      }`}
                    >
                      {item.tipo === 'Ingreso' ? '+' : '-'} {formatCOP(item.valor)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* VISTA 4: ROLES Y SEGURIDAD */}
        {activeTab === 'seguridad' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-xl bg-[#1B1C22] border border-white/10 space-y-3">
              <div className="flex items-center space-x-2 text-[#F3D37A]">
                <Users className="w-4 h-4" />
                <h3 className="text-sm font-bold text-white">Control de Acceso por Rol (RBAC)</h3>
              </div>
              <ul className="space-y-2.5 text-xs text-slate-300 leading-relaxed">
                <li><strong className="text-white">SUPER_ADMIN:</strong> Alta de nuevos conjuntos, auditoría global y monitoreo de plataforma.</li>
                <li><strong className="text-white">Administrador:</strong> Gestión financiera, cartera y comunicaciones estrictamente dentro de su conjunto asignado.</li>
                <li><strong className="text-white">Residente:</strong> Consulta exclusiva de su estado de cuenta, descarga de recibos y pagos en línea.</li>
              </ul>
            </div>

            <div className="p-5 rounded-xl bg-[#1B1C22] border border-white/10 space-y-3">
              <div className="flex items-center space-x-2 text-emerald-400">
                <Lock className="w-4 h-4" />
                <h3 className="text-sm font-bold text-white">Blindaje Transaccional y Normativo</h3>
              </div>
              <ul className="space-y-2.5 text-xs text-slate-300 leading-relaxed">
                <li>Verificación criptográfica de firma en cada webhook de pagos antes de actualizar saldos.</li>
                <li>Llave de idempotencia única por conjunto, unidad y periodo para impedir cobros duplicados.</li>
                <li>Consultas parametrizadas con Drizzle ORM en PostgreSQL y cumplimiento de la Ley 1581 de 2012 (Colombia).</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
