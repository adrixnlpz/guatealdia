import React, { useState } from 'react';
import { Card, Badge, RowItem, Button } from '@/components/ui';
import { FileText, Building, Gift, TreePine, BarChart } from 'lucide-react';

export default function Tax() {
  const [toast, setToast] = useState<string | null>(null);
  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(null), 2500); };

  return (
    <div className="pb-24 animate-in fade-in duration-300">
      <div className="px-5 pt-6 pb-2">
        <h1 className="text-3xl font-serif font-bold tracking-tight">Calendario Fiscal</h1>
        <p className="text-sm text-text-2 mt-1.5">Perfil: Empleado + Freelancer</p>
      </div>

      <h2 className="text-[11px] font-bold tracking-widest uppercase text-text-3 mx-5 mt-6 mb-3">Abril 2026</h2>
      <div className="mx-4">
        <RowItem 
          icon={<FileText size={18} className="text-red" />} iconBg="bg-red/10"
          title="Declaración IVA — Marzo" subtitle="SAT — Régimen general"
          rightContent={<strong className="text-red text-[14px]">15 abr</strong>}
        />
        <RowItem 
          icon={<Building size={18} className="text-amber" />} iconBg="bg-amber/10"
          title="ISR trimestral Q1" subtitle="Retención mensual estimada"
          rightContent={<strong className="text-amber text-[14px]">30 abr</strong>}
        />
      </div>

      <h2 className="text-[11px] font-bold tracking-widest uppercase text-text-3 mx-5 mt-8 mb-3">Próximos hitos</h2>
      <div className="mx-4">
        <RowItem 
          icon={<Gift size={18} className="text-green" />} iconBg="bg-green/10"
          title="Bono 14" subtitle="Pago obligatorio por empleador"
          rightContent={<div className="text-right"><strong className="block text-text text-[14px]">Jul 2026</strong><span className="text-[12px]">91 días</span></div>}
        />
        <RowItem 
          icon={<TreePine size={18} className="text-green" />} iconBg="bg-green/10"
          title="Aguinaldo" subtitle="Pago obligatorio por empleador"
          rightContent={<div className="text-right"><strong className="block text-text text-[14px]">Dic 2026</strong><span className="text-[12px]">274 días</span></div>}
        />
        <RowItem 
          icon={<BarChart size={18} className="text-primary" />} iconBg="bg-primary/10"
          title="Declaración anual ISR" subtitle="Cierre fiscal 2026"
          rightContent={<strong className="text-text text-[14px]">Mar 2027</strong>}
        />
      </div>

      <h2 className="text-[11px] font-bold tracking-widest uppercase text-text-3 mx-5 mt-8 mb-3">FEL — Facturas emitidas (Abril)</h2>
      <Card className="mx-4 mb-6">
        <div className="flex justify-between items-start">
          <div>
            <div className="text-[16px] font-bold">Q8,450 / Q150,000</div>
            <div className="text-[13px] text-text-2 mt-1">Límite anual Pequeño Contribuyente</div>
          </div>
          <Badge variant="green">5.6%</Badge>
        </div>
        <div className="h-2 bg-border/60 rounded-full mt-4 overflow-hidden">
          <div className="h-full bg-green w-[5.6%] rounded-full"></div>
        </div>
        <div className="text-[12px] text-text-3 mt-3">Te quedan Q141,550 antes de cambiar de régimen</div>
        <Button variant="ghost" className="mt-4 py-2.5 text-[13px] w-full bg-white/50 dark:bg-surface2 border border-border/60 hover:bg-white dark:hover:bg-surface hover:border-primary/50 transition-all" onClick={() => showToast("Registro de facturas FEL próximamente")}>+ Registrar nueva factura FEL</Button>
      </Card>
      {toast && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-gray-900 text-white px-5 py-3 rounded-2xl text-[13px] font-medium shadow-xl z-[200] whitespace-nowrap animate-in fade-in slide-in-from-bottom-4 duration-200">
          {toast}
        </div>
      )}
    </div>
  );
}
