import React, { useState } from 'react';
import { useAppContext } from '@/context/AppContext';
import { AlertBanner, RowItem } from '@/components/ui';
import { FileText, Calculator, Calendar, MessageSquare, ChevronDown, Bell, AlertTriangle, Clock, X, Shield, Briefcase, Car, Megaphone } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Home({ navigate }: { navigate: (screen: string) => void }) {
  const { user, familyMembers, activeProfileId, setActiveProfileId, getScore, fines, documents } = useAppContext();
  const score = getScore();
  const unpaidFines = fines.filter(f => f.status === 'unpaid');
  const upcomingDocs = documents.filter(d => d.expiresInDays <= 30);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(null), 2500); };

  return (
    <div className="pb-24 animate-in fade-in duration-300">
      {/* Family Switcher */}
      <div className="px-5 pt-6 pb-2 flex justify-between items-center">
        <div className="relative group cursor-pointer">
          <div className="flex items-center gap-2 bg-white/50 dark:bg-black/20 backdrop-blur-sm border border-border/60 rounded-full py-1.5 px-3">
            <div className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-xs font-bold">
              {user.name.charAt(0)}
            </div>
            <span className="text-sm font-medium">{user.name}</span>
            <ChevronDown size={14} className="text-text-3" />
          </div>
          
          {/* Dropdown (Hover) */}
          <div className="absolute top-full left-0 mt-2 w-48 bg-surface border border-border rounded-xl shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 overflow-hidden">
            {familyMembers.map(member => (
              <div 
                key={member.id}
                onClick={() => setActiveProfileId(member.id)}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 hover:bg-surface2 transition-colors",
                  activeProfileId === member.id && "bg-primary/5"
                )}
              >
                <div className="w-7 h-7 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs font-bold">
                  {member.name.charAt(0)}
                </div>
                <div className="flex-1">
                  <div className="text-sm font-medium">{member.name}</div>
                  <div className="text-[10px] text-text-3 capitalize">{member.type}</div>
                </div>
              </div>
            ))}
            <div
              onClick={() => navigate('settings')}
              className="px-4 py-3 border-t border-border text-xs text-primary font-medium hover:bg-surface2 transition-colors text-center"
            >
              + Agregar familiar
            </div>
          </div>
        </div>
        
        <div
          onClick={() => showToast("Sin notificaciones nuevas")}
          className="w-10 h-10 rounded-full bg-white/50 dark:bg-black/20 backdrop-blur-sm border border-border/60 flex items-center justify-center text-text-2 relative cursor-pointer hover:bg-surface transition-colors"
        >
          <Bell size={18} />
          <div className="absolute top-2.5 right-2.5 w-2 h-2 bg-red rounded-full border-2 border-white dark:border-surface"></div>
        </div>
      </div>

      <div className="px-5 pt-2 pb-2">
        <h1 className="text-3xl font-sans font-bold tracking-tight text-text">Buenos días, {user.name}</h1>
        <p className="text-sm text-text-2 mt-1.5">Jueves, 2 de abril 2026</p>
      </div>

      <div className="flex justify-center py-6">
        <div className="w-[140px] h-[140px] rounded-full border-[8px] border-primary/20 flex flex-col items-center justify-center relative bg-white/40 dark:bg-black/10 backdrop-blur-sm shadow-inner">
          <div className="absolute inset-0 rounded-full border-[8px] border-primary border-t-transparent border-r-transparent -rotate-45"></div>
          <span className="text-4xl font-sans font-extrabold text-primary-d">{score}</span>
          <span className="text-[11px] text-text-2 font-bold tracking-wide uppercase mt-1">AlDía Score</span>
        </div>
      </div>

      <div className="mx-4 mb-4 bg-white dark:bg-surface backdrop-blur-md border border-border/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-2xl p-4 flex justify-between items-center">
        <div>
          <div className="text-[11px] text-green font-bold uppercase tracking-widest flex items-center gap-1.5 mb-1">
            <FileText size={12} /> Boleto de Ornato
          </div>
          <div className="text-[15px] font-bold text-text">2026 — Pagado ✓</div>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => setIsModalOpen(true)}
            className="text-[11px] font-medium px-3 py-2 rounded-xl bg-green/10 text-green hover:bg-green/20 transition-colors"
          >
            Ver PDF
          </button>
        </div>
      </div>

      <div className="mx-4 mb-6 flex flex-col gap-3">
        {unpaidFines.length > 0 && (
          <AlertBanner 
            type="danger"
            icon={<AlertTriangle size={18} />}
            title={`${unpaidFines.length} multa${unpaidFines.length > 1 ? 's' : ''} detectada${unpaidFines.length > 1 ? 's' : ''}`}
            subtitle={`${unpaidFines[0].source} — Placa ${unpaidFines[0].plate} — Q${unpaidFines[0].amount}`}
            onClick={() => navigate('fines')}
          />
        )}
        
        {upcomingDocs.length > 0 && (
          <AlertBanner 
            type="warning"
            icon={<Clock size={18} />}
            title={`${upcomingDocs.length} vencimiento${upcomingDocs.length > 1 ? 's' : ''} próximo${upcomingDocs.length > 1 ? 's' : ''}`}
            subtitle={`${upcomingDocs[0].type} en ${upcomingDocs[0].expiresInDays} días`}
            onClick={() => navigate('documents')}
          />
        )}
      </div>

      <h2 className="text-[11px] font-bold tracking-widest uppercase text-text-3 mx-5 mb-3">Próximos 30 días</h2>
      <div className="mx-4 bg-white dark:bg-surface backdrop-blur-md border border-border/60 rounded-2xl p-2 shadow-sm">
        {upcomingDocs.map(doc => (
          <RowItem 
            key={doc.id}
            icon={<span className="text-lg">🪪</span>}
            iconBg="bg-red/10"
            title={`Renovación ${doc.type}`}
            subtitle={doc.title}
            rightContent={
              <>
                <strong className="block text-red">{doc.expiresInDays} días</strong>
                {doc.expiryDate}
              </>
            }
            onClick={() => navigate('documents')}
          />
        ))}
        {upcomingDocs.length === 0 && (
          <div className="text-sm text-text-3 text-center py-4">
            No hay vencimientos próximos
          </div>
        )}
      </div>

      <h2 className="text-[11px] font-bold tracking-widest uppercase text-text-3 mx-5 mt-8 mb-3">Actualizaciones Regulatorias</h2>
      <div className="mx-4 mb-6">
        <div
          onClick={() => showToast("Ver más en versión completa")}
          className="bg-white dark:bg-surface backdrop-blur-md border border-border/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-2xl p-4 cursor-pointer hover:border-primary/50 transition-colors"
        >
          <div className="flex gap-3">
            <div className="w-1.5 h-10 bg-primary rounded-full shrink-0"></div>
            <div>
              <div className="text-[10px] text-primary font-bold uppercase tracking-wider mb-1">SAT • Hace 2 horas</div>
              <div className="text-[14px] font-sans font-bold leading-snug mb-1">Prórroga para Impuesto de Circulación</div>
              <div className="text-[13px] text-text-2 leading-relaxed">El plazo se ha extendido hasta el 31 de agosto de 2026 sin multas ni recargos.</div>
            </div>
          </div>
        </div>
      </div>

      <h2 className="text-[11px] font-bold tracking-widest uppercase text-text-3 mx-5 mt-8 mb-3">Acciones rápidas</h2>
      <div className="grid grid-cols-4 lg:grid-cols-8 gap-2.5 mx-4">
        <div onClick={() => navigate('fines')} className="bg-white dark:bg-surface backdrop-blur-md border border-border/60 shadow-sm rounded-2xl p-3 text-center cursor-pointer hover:border-primary/50 hover:-translate-y-1 transition-all">
          <div className="w-10 h-10 mx-auto bg-surface2 rounded-full flex items-center justify-center mb-2">
            <AlertTriangle size={18} className="text-text-2" />
          </div>
          <div className="text-[10px] font-bold text-text">Multas</div>
        </div>
        <div onClick={() => navigate('calculators')} className="bg-white dark:bg-surface backdrop-blur-md border border-border/60 shadow-sm rounded-2xl p-3 text-center cursor-pointer hover:border-primary/50 hover:-translate-y-1 transition-all">
          <div className="w-10 h-10 mx-auto bg-surface2 rounded-full flex items-center justify-center mb-2">
            <Calculator size={18} className="text-text-2" />
          </div>
          <div className="text-[10px] font-bold text-text">Calcular</div>
        </div>
        <div onClick={() => navigate('tax')} className="bg-white dark:bg-surface backdrop-blur-md border border-border/60 shadow-sm rounded-2xl p-3 text-center cursor-pointer hover:border-primary/50 hover:-translate-y-1 transition-all">
          <div className="w-10 h-10 mx-auto bg-surface2 rounded-full flex items-center justify-center mb-2">
            <Calendar size={18} className="text-text-2" />
          </div>
          <div className="text-[10px] font-bold text-text">Impuestos</div>
        </div>
        <div onClick={() => navigate('forecast')} className="bg-white dark:bg-surface backdrop-blur-md border border-border/60 shadow-sm rounded-2xl p-3 text-center cursor-pointer hover:border-primary/50 hover:-translate-y-1 transition-all">
          <div className="w-10 h-10 mx-auto bg-surface2 rounded-full flex items-center justify-center mb-2">
            <MessageSquare size={18} className="text-text-2" />
          </div>
          <div className="text-[10px] font-bold text-text">Asistente</div>
        </div>
        <div onClick={() => navigate('vault')} className="bg-white dark:bg-surface backdrop-blur-md border border-border/60 shadow-sm rounded-2xl p-3 text-center cursor-pointer hover:border-primary/50 hover:-translate-y-1 transition-all">
          <div className="w-10 h-10 mx-auto bg-surface2 rounded-full flex items-center justify-center mb-2">
            <Shield size={18} className="text-text-2" />
          </div>
          <div className="text-[10px] font-bold text-text">Bóveda</div>
        </div>
        <div onClick={() => navigate('tramites')} className="bg-white dark:bg-surface backdrop-blur-md border border-border/60 shadow-sm rounded-2xl p-3 text-center cursor-pointer hover:border-primary/50 hover:-translate-y-1 transition-all">
          <div className="w-10 h-10 mx-auto bg-surface2 rounded-full flex items-center justify-center mb-2">
            <Briefcase size={18} className="text-text-2" />
          </div>
          <div className="text-[10px] font-bold text-text">Trámites</div>
        </div>
        <div onClick={() => navigate('vehicles')} className="bg-white dark:bg-surface backdrop-blur-md border border-border/60 shadow-sm rounded-2xl p-3 text-center cursor-pointer hover:border-primary/50 hover:-translate-y-1 transition-all">
          <div className="w-10 h-10 mx-auto bg-surface2 rounded-full flex items-center justify-center mb-2">
            <Car size={18} className="text-text-2" />
          </div>
          <div className="text-[10px] font-bold text-text">Vehículos</div>
        </div>
        <div onClick={() => navigate('reportes')} className="bg-white dark:bg-surface backdrop-blur-md border border-border/60 shadow-sm rounded-2xl p-3 text-center cursor-pointer hover:border-primary/50 hover:-translate-y-1 transition-all">
          <div className="w-10 h-10 mx-auto bg-surface2 rounded-full flex items-center justify-center mb-2">
            <Megaphone size={18} className="text-text-2" />
          </div>
          <div className="text-[10px] font-bold text-text">Denuncias</div>
        </div>
      </div>

      {/* Modal Overlay */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div 
            className="absolute inset-0" 
            onClick={() => setIsModalOpen(false)}
          ></div>
          <div className="relative w-full max-w-[420px] bg-bg sm:rounded-3xl rounded-t-3xl border border-border/20 shadow-2xl overflow-hidden animate-in slide-in-from-bottom-10 duration-300">
            <div className="p-4 flex justify-between items-center border-b border-border/60 bg-surface/50 backdrop-blur-md">
              <h3 className="font-bold text-[15px]">Boleto de Ornato 2026</h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="w-8 h-8 rounded-full bg-surface2 flex items-center justify-center text-text-2 hover:bg-border transition-colors"
              >
                <X size={18} />
              </button>
            </div>
            <div className="p-6 bg-surface2/30 flex flex-col items-center justify-center min-h-[300px]">
              <div className="w-full max-w-[240px] aspect-[1/1.4] bg-surface shadow-md rounded-lg border border-border flex flex-col items-center justify-center text-text-3">
                <FileText size={48} className="mb-4 opacity-20" />
                <span className="text-sm font-medium">Vista previa del PDF</span>
              </div>
              <button
                onClick={() => showToast("Descarga no disponible en demo")}
                className="mt-6 bg-primary text-white px-6 py-2.5 rounded-xl font-semibold text-[14px] shadow-sm hover:bg-primary-d transition-colors"
              >
                Descargar PDF
              </button>
            </div>
          </div>
        </div>
      )}
      {toast && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-gray-900 text-white px-5 py-3 rounded-2xl text-[13px] font-medium shadow-xl z-[200] whitespace-nowrap animate-in fade-in slide-in-from-bottom-4 duration-200">
          {toast}
        </div>
      )}
    </div>
  );
}
