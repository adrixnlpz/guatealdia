import React, { useState } from 'react';
import { Card, Badge, RowItem, Button } from '@/components/ui';
import { Car, Wrench, AlertTriangle, ShieldCheck, Plus, FileText, PhoneCall } from 'lucide-react';

export default function Vehicles({ navigate }: { navigate: (screen: string) => void }) {
  const [toast, setToast] = useState<string | null>(null);
  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(null), 2500); };

  return (
    <div className="pb-24 animate-in fade-in duration-300">
      <div className="px-5 pt-6 pb-2">
        <h1 className="text-3xl font-serif font-bold tracking-tight">Vehículos</h1>
        <p className="text-sm text-text-2 mt-1.5">1 vehículo registrado</p>
      </div>

      <Card className="mx-4 mt-4 p-0 overflow-hidden">
        <div className="p-5 flex justify-between items-start border-b border-border/60">
          <div>
            <div className="text-2xl font-bold tracking-widest font-mono">P-123ABC</div>
            <div className="text-[14px] text-text-2 mt-1">Toyota Corolla 2019</div>
          </div>
          <Badge variant="amber">Atención</Badge>
        </div>
        
        <div className="px-5">
          <RowItem 
            icon={<span className="text-sm">💰</span>} iconBg="bg-amber/10"
            title="Impuesto de circulación" subtitle="Vence 31 ago 2026"
            rightContent={<strong className="text-[14px] text-amber">Q850</strong>}
          />
          <RowItem 
            icon={<AlertTriangle size={16} className="text-red" />} iconBg="bg-red/10"
            title="Multa activa" subtitle="PMT Guatemala"
            rightContent={<strong className="text-[14px] text-red">Q350</strong>}
            onClick={() => navigate('fines')}
          />
        </div>

        <div className="p-4 flex gap-3 bg-surface2/50">
          <Button variant="ghost" className="py-2.5 text-[13px]" onClick={() => navigate('fines')}>🔍 Pagar multas</Button>
          <Button variant="ghost" className="py-2.5 text-[13px]" onClick={() => showToast("Traspaso: presentate en SAT con notario")}>💵 Traspaso</Button>
        </div>
      </Card>

      <h2 className="text-[11px] font-bold tracking-widest uppercase text-text-3 mx-5 mt-8 mb-3">Seguro & Asistencia</h2>
      <Card className="mx-4 p-0 overflow-hidden">
        <div className="p-5 bg-primary/5 flex items-start gap-4 border-b border-border/60">
          <div className="w-12 h-12 rounded-xl bg-white dark:bg-surface flex items-center justify-center shadow-sm shrink-0">
            <ShieldCheck size={24} className="text-primary" />
          </div>
          <div>
            <div className="text-[15px] font-bold">Seguro Completo G&T</div>
            <div className="text-[13px] text-text-2 mt-0.5">Póliza #GT-987654321</div>
            <Badge variant="green" className="mt-2 inline-block">Activo hasta dic 2026</Badge>
          </div>
        </div>
        <div className="p-4 flex gap-3">
          <Button variant="primary" className="py-2.5 text-[13px] flex items-center justify-center gap-2" onClick={() => showToast("Asistencia G&T: 2338-5959 (demo)")}>
            <PhoneCall size={14} /> Asistencia Vial
          </Button>
          <Button variant="ghost" className="py-2.5 text-[13px] flex items-center justify-center gap-2" onClick={() => showToast("Descarga de póliza próximamente")}>
            <FileText size={14} /> Póliza PDF
          </Button>
        </div>
      </Card>

      <div
        onClick={() => showToast("Registro de vehículo próximamente")}
        className="mx-4 mt-6 border-2 border-dashed border-border/60 rounded-2xl p-6 text-center text-text-3 cursor-pointer hover:border-primary/50 hover:bg-white dark:hover:bg-surface transition-all"
      >
        <Plus size={24} className="mx-auto mb-2" />
        <div className="text-[14px] font-medium">Agregar vehículo</div>
      </div>
      {toast && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-gray-900 text-white px-5 py-3 rounded-2xl text-[13px] font-medium shadow-xl z-[200] whitespace-nowrap animate-in fade-in slide-in-from-bottom-4 duration-200">
          {toast}
        </div>
      )}
    </div>
  );
}
