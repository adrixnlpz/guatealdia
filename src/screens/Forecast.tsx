import React, { useState, useMemo } from 'react';
import { AlertBanner, Input, Button } from '@/components/ui';
import { BarChart2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Forecast() {
  const [selectedMonth, setSelectedMonth] = useState('Abril');
  const [salaryInput, setSalaryInput] = useState('5000');
  const [toast, setToast] = useState<string | null>(null);
  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(null), 2500); };

  // Base data representing the wireframe's original hardcoded values
  const baseMonthData: Record<string, any[]> = {
    'Abril': [
      { icon: '📋', label: 'IVA marzo', amt: -850, type: 'gasto' },
      { icon: '🚗', label: 'Impuesto circulación', amt: -850, type: 'gasto' },
      { icon: '⚖', label: 'Multa PMT', amt: -350, type: 'gasto' }
    ],
    'Julio': [
      { icon: '🎁', label: 'Bono 14 (lo recibes)', amt: 5000, type: 'ingreso' },
      { icon: '🏠', label: 'IUSI Q3', amt: -1200, type: 'gasto' },
      { icon: '📋', label: 'ISR Q2', amt: -1800, type: 'gasto' },
      { icon: '🔧', label: 'RTV vehículo', amt: -450, type: 'gasto' },
      { icon: '📋', label: 'IVA junio', amt: -750, type: 'gasto' }
    ]
  };

  // The scaling logic (Ratio Fix) discussed in the wireframe
  const scaledData = useMemo(() => {
    const sal = parseFloat(salaryInput) || 0;
    const baseSal = 5000;
    const ratio = sal / baseSal;

    const newMonthData: Record<string, any[]> = {};
    
    // Scale the detailed items
    Object.keys(baseMonthData).forEach(m => {
      newMonthData[m] = baseMonthData[m].map(item => ({
        ...item,
        amt: Math.round(item.amt * ratio)
      }));
    });

    // Calculate the new totals for the strip
    const newMonths = [
      { name: 'Ene', full: 'Enero', baseAmt: 1200, type: 'light' },
      { name: 'Feb', full: 'Febrero', baseAmt: 800, type: 'light' },
      { name: 'Mar', full: 'Marzo', baseAmt: 600, type: 'light' },
      { name: 'Abr', full: 'Abril', baseAmt: 2050, type: 'current' },
      { name: 'May', full: 'Mayo', baseAmt: 700, type: 'light' },
      { name: 'Jun', full: 'Junio', baseAmt: 1800, type: 'medium' },
      { name: 'Jul', full: 'Julio', baseAmt: 4200, type: 'heavy' },
      { name: 'Ago', full: 'Agosto', baseAmt: 600, type: 'light' },
      { name: 'Sep', full: 'Septiembre', baseAmt: 600, type: 'light' },
      { name: 'Oct', full: 'Octubre', baseAmt: 1200, type: 'medium' },
      { name: 'Nov', full: 'Noviembre', baseAmt: 1500, type: 'medium' },
      { name: 'Dic', full: 'Diciembre', baseAmt: 6500, type: 'heavy' },
    ].map(m => {
      // If we have detailed data for this month, sum it up (absolute value of expenses)
      if (newMonthData[m.full]) {
        const totalExpenses = newMonthData[m.full]
          .filter(i => i.type === 'gasto')
          .reduce((acc, curr) => acc + Math.abs(curr.amt), 0);
        return { ...m, amt: totalExpenses };
      }
      // Otherwise, just scale the base amount
      return { ...m, amt: Math.round(m.baseAmt * ratio) };
    });

    return { monthData: newMonthData, months: newMonths };
  }, [salaryInput]);

  const getStyles = (type: string) => {
    switch(type) {
      case 'heavy': return 'border-red/40 bg-red/10 text-red shadow-sm';
      case 'medium': return 'border-amber/40 bg-amber/10 text-amber shadow-sm';
      case 'light': return 'border-green/40 bg-green/10 text-green shadow-sm';
      case 'current': return 'border-primary/40 bg-primary/10 text-primary shadow-sm';
      default: return 'border-border/60 bg-white dark:bg-surface text-text shadow-sm';
    }
  };

  return (
    <div className="pb-24 animate-in fade-in duration-300">
      <div className="px-5 pt-6 pb-2">
        <h1 className="text-3xl font-serif font-bold tracking-tight">Pronóstico</h1>
        <p className="text-sm text-text-2 mt-1.5">Próximos 12 meses</p>
      </div>

      <div className="mx-4 mt-4 mb-6">
        <AlertBanner 
          type="warning"
          icon={<BarChart2 size={18} />}
          title="Mes pesado detectado"
          subtitle={`Julio — estimado Q${scaledData.months.find(m => m.full === 'Julio')?.amt.toLocaleString()} en obligaciones`}
        />
      </div>

      <h2 className="text-[11px] font-bold tracking-widest uppercase text-text-3 mx-5 mb-3">Línea de tiempo — 2026</h2>
      
      <div className="flex gap-3 overflow-x-auto px-4 pb-4 scrollbar-hide">
        {scaledData.months.map(m => (
          <div 
            key={m.name} 
            onClick={() => setSelectedMonth(m.full)}
            className={cn(
              "shrink-0 w-[72px] rounded-2xl border p-3 text-center cursor-pointer transition-all hover:-translate-y-1",
              getStyles(m.type),
              selectedMonth === m.full && "ring-2 ring-primary ring-offset-2 ring-offset-bg scale-105"
            )}
          >
            <div className="text-[12px] font-medium opacity-80 mb-1.5">{m.name}</div>
            <div className="text-[13px] font-bold">Q{m.amt.toLocaleString()}</div>
          </div>
        ))}
      </div>

      <div className="flex gap-4 mx-4 mt-1 text-[12px] text-text-3 font-medium">
        <span className="text-red flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red"></span> Pesado</span>
        <span className="text-amber flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-amber"></span> Moderado</span>
        <span className="text-green flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green"></span> Ligero</span>
        <span className="text-primary flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-primary"></span> Actual</span>
      </div>

      <div className="mx-4 mt-6 bg-white dark:bg-surface backdrop-blur-md border border-border/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-2xl p-5">
        <div className="text-[15px] font-bold mb-3">{selectedMonth} — Desglose</div>
        <div>
          {scaledData.monthData[selectedMonth] ? (
            scaledData.monthData[selectedMonth].map((item, i) => (
              <div key={i} className="flex justify-between items-center py-2.5 border-b border-border/60 last:border-0 text-[14px]">
                <span className="flex items-center gap-2"><span className="text-lg">{item.icon}</span> {item.label}</span>
                <strong className={item.type === 'ingreso' ? 'text-green' : 'text-red'}>
                  {item.type === 'ingreso' ? '+' : ''}Q{Math.abs(item.amt).toLocaleString()}
                </strong>
              </div>
            ))
          ) : (
            <div className="text-[14px] text-text-2 py-3 text-center">Sin obligaciones registradas este mes.</div>
          )}
        </div>
      </div>

      <h2 className="text-[11px] font-bold tracking-widest uppercase text-text-3 mx-5 mt-8 mb-3">Ingreso mensual declarado</h2>
      <div className="mx-4 mb-4">
        <label className="block text-[13px] font-medium text-text-2 mb-2 ml-1">Salario / ingresos mensuales (Q)</label>
        <Input type="number" placeholder="Q5,000.00" value={salaryInput} onChange={e => setSalaryInput(e.target.value)} />
      </div>
      <div className="mx-4">
        <Button onClick={() => showToast("Pronóstico actualizado ✓")}>Recalcular pronóstico</Button>
      </div>
      {toast && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-gray-900 text-white px-5 py-3 rounded-2xl text-[13px] font-medium shadow-xl z-[200] whitespace-nowrap animate-in fade-in slide-in-from-bottom-4 duration-200">
          {toast}
        </div>
      )}
    </div>
  );
}
