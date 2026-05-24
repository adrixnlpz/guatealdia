import React, { useState } from 'react';
import { Card, Badge, Button } from '@/components/ui';
import { FileText, Clock, AlertTriangle, CheckCircle2, Plus } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';

export default function Documents({ navigate }: { navigate: (screen: string) => void }) {
  const { documents } = useAppContext();
  const [toast, setToast] = useState<string | null>(null);
  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(null), 2500); };

  const getBadgeVariant = (days: number) => {
    if (days <= 30) return 'red';
    if (days <= 90) return 'amber';
    return 'green';
  };

  const getBadgeText = (days: number) => {
    if (days <= 30) return `${days} días`;
    if (days <= 365) return `${Math.ceil(days / 30)} meses`;
    return `${Math.ceil(days / 365)} años`;
  };

  return (
    <div className="pb-24 animate-in fade-in duration-300">
      <div className="px-5 pt-6 pb-2">
        <h1 className="text-3xl font-sans font-bold tracking-tight">Documentos</h1>
        <p className="text-sm text-text-2 mt-1.5">{documents.length} documentos · {documents.filter(d => d.expiresInDays <= 30).length} por vencer</p>
      </div>

      <h2 className="text-[11px] font-bold tracking-widest uppercase text-text-3 mx-5 mt-6 mb-3">Identidad personal</h2>

      {documents.map(doc => (
        <Card key={doc.id} className="mx-4 mb-4">
          <div className="flex justify-between items-start">
            <div>
              <div className="text-[11px] text-text-3 font-bold uppercase tracking-widest">{doc.type}</div>
              <div className="text-[16px] font-bold mt-1">{doc.title}</div>
              <div className="text-[13px] text-text-2 mt-1.5">No. {doc.number} · Vence {doc.expiryDate}</div>
            </div>
            <Badge variant={getBadgeVariant(doc.expiresInDays)}>{getBadgeText(doc.expiresInDays)}</Badge>
          </div>
          
          {doc.expiresInDays <= 30 && (
            <div className="h-1.5 bg-border/60 rounded-full mt-4 overflow-hidden">
              <div className="h-full bg-red w-[95%] rounded-full"></div>
            </div>
          )}
          
          <div className="flex gap-2 mt-4">
            <button onClick={() => showToast("Llevá DPI original + fotocopia vigente")} className="flex-1 bg-white/50 dark:bg-surface2 border border-border/60 text-text-2 text-[13px] py-2.5 rounded-xl hover:border-primary/50 hover:bg-white dark:hover:bg-surface transition-all">📋 Qué llevar</button>
            <button onClick={() => showToast("Copia digital próximamente")} className="flex-1 bg-white/50 dark:bg-surface2 border border-border/60 text-text-2 text-[13px] py-2.5 rounded-xl hover:border-primary/50 hover:bg-white dark:hover:bg-surface transition-all">📎 Ver copia</button>
            <button onClick={() => showToast("Alerta de vencimiento activada ✓")} className="flex-1 bg-white/50 dark:bg-surface2 border border-border/60 text-text-2 text-[13px] py-2.5 rounded-xl hover:border-primary/50 hover:bg-white dark:hover:bg-surface transition-all">🔔 Alerta</button>
          </div>
        </Card>
      ))}

      <h2 className="text-[11px] font-bold tracking-widest uppercase text-text-3 mx-5 mt-8 mb-3">Antecedentes</h2>

      <Card className="mx-4 mb-4">
        <div className="flex justify-between items-start">
          <div>
            <div className="text-[11px] text-text-3 font-bold uppercase tracking-widest">Antecedentes penales</div>
            <div className="text-[16px] font-bold mt-1">Organismo Judicial</div>
            <div className="text-[13px] text-text-2 mt-1.5">Emitido: 1 feb 2026 · Vence 1 ago 2026</div>
          </div>
          <Badge variant="green">OK</Badge>
        </div>
        <div className="text-[13px] text-text-2 mt-4 flex items-center gap-2 bg-surface2/50 p-2.5 rounded-xl">
          <Clock size={16} className="text-primary" /> Te avisamos 15 días antes de que venza
        </div>
      </Card>

      <h2 className="text-[11px] font-bold tracking-widest uppercase text-text-3 mx-5 mt-8 mb-3">Familia</h2>
      <div
        onClick={() => navigate('settings')}
        className="mx-4 border-2 border-dashed border-border/60 rounded-2xl p-6 text-center text-text-3 cursor-pointer hover:border-primary/50 hover:bg-white/50 dark:hover:bg-surface/50 transition-all"
      >
        <Plus size={24} className="mx-auto mb-2" />
        <div className="text-[14px] font-medium">Agregar miembro de familia</div>
        <div className="text-[13px] mt-1">Cónyuge, hijos, padres</div>
      </div>
      {toast && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-gray-900 text-white px-5 py-3 rounded-2xl text-[13px] font-medium shadow-xl z-[200] whitespace-nowrap animate-in fade-in slide-in-from-bottom-4 duration-200">
          {toast}
        </div>
      )}
    </div>
  );
}
