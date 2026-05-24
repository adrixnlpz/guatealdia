import React, { useState } from 'react';
import { Card, RowItem } from '@/components/ui';
import { FileText, Car, Building, Plane, Home } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Tramites() {
  const [checks, setChecks] = useState<Record<number, boolean>>({ 0: true, 1: true });

  const toggleCheck = (i: number) => {
    setChecks(prev => ({ ...prev, [i]: !prev[i] }));
  };

  const checklistItems = [
    "DPI del vendedor (original + fotocopia)",
    "DPI del comprador (original + fotocopia)",
    "Tarjeta de circulación (original)",
    "Constancia de pago impuesto circulación",
    "Contrato de compraventa (notariado)",
    "Recibo de pago SAT (se genera en portal)"
  ];

  return (
    <div className="pb-24 animate-in fade-in duration-300">
      <div className="px-5 pt-6 pb-2">
        <h1 className="text-3xl font-serif font-bold tracking-tight">Trámites</h1>
        <p className="text-sm text-text-2 mt-1.5">Guías paso a paso para no llegar a medias</p>
      </div>

      <h2 className="text-[11px] font-bold tracking-widest uppercase text-text-3 mx-5 mt-6 mb-3">Checklists más usados</h2>
      <div className="mx-4">
        <RowItem icon={<FileText size={18} className="text-primary" />} iconBg="bg-primary/10" title="Renovación de DPI perdido" subtitle="RENAP · 7 pasos · ~Q150" rightContent="›" />
        <RowItem icon={<Car size={18} className="text-primary" />} iconBg="bg-primary/10" title="Traspaso de vehículo" subtitle="SAT + Notario · 9 pasos" rightContent="›" />
        <RowItem icon={<Building size={18} className="text-primary" />} iconBg="bg-primary/10" title="Inscripción Pequeño Contribuyente" subtitle="SAT · 5 pasos · Gratis" rightContent="›" />
        <RowItem icon={<Plane size={18} className="text-primary" />} iconBg="bg-primary/10" title="Renovación de pasaporte" subtitle="MINGOB · 6 pasos · Q200" rightContent="›" />
        <RowItem icon={<Home size={18} className="text-primary" />} iconBg="bg-primary/10" title="Primera vez — IUSI" subtitle="Municipalidad · 4 pasos" rightContent="›" />
      </div>

      <h2 className="text-[11px] font-bold tracking-widest uppercase text-text-3 mx-5 mt-8 mb-3">Vista previa — Traspaso de vehículo</h2>
      <Card className="mx-4 mb-6">
        <div className="text-[14px] font-bold mb-4">Qué necesitas llevar:</div>
        <div className="flex flex-col">
          {checklistItems.map((item, i) => (
            <div key={i} onClick={() => toggleCheck(i)} className="flex items-start gap-3 py-3 border-b border-border/60 last:border-0 cursor-pointer text-[14px]">
              <div className={cn("w-5 h-5 rounded-md flex-shrink-0 mt-0.5 border-2 transition-all", checks[i] ? "bg-primary border-primary" : "border-border/80 bg-white dark:bg-surface")}>
                {checks[i] && (
                  <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full p-0.5">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                )}
              </div>
              <div className={cn("leading-relaxed transition-all", checks[i] ? "text-text-3 line-through" : "text-text-2")}>{item}</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
