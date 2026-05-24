import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { Input, Button } from '@/components/ui';
import * as Icons from 'lucide-react';

export default function Calculators() {
  const [activeTab, setActiveTab] = useState('indem');
  const [toast, setToast] = useState<string | null>(null);
  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(null), 2500); };
  
  const tabs = [
    { id: 'indem', label: 'Indemnización' },
    { id: 'aguinaldo', label: 'Aguinaldo' },
    { id: 'bono14', label: 'Bono 14' },
    { id: 'igss', label: 'IGSS' },
    { id: 'isr', label: 'ISR' },
    { id: 'usd', label: 'USD→GTQ' },
  ];

  const [salary, setSalary] = useState('');
  const [years, setYears] = useState('');
  const [months, setMonths] = useState('');
  const [days, setDays] = useState('');
  const [vacationDays, setVacationDays] = useState('');
  const [sector, setSector] = useState('no_agricola');
  const [type, setType] = useState('despido');
  const [includeDamages, setIncludeDamages] = useState(false);
  const [manualEntry, setManualEntry] = useState(false);
  const [manualTotal, setManualTotal] = useState('');

  const [showSectorHelp, setShowSectorHelp] = useState(false);

  const salaryMinimums: Record<string, number> = {
    no_agricola: 4252.28,
    agricola: 4041.20,
    maquila: 3659.73
  };

  const salNum = parseFloat(salary) || 0;
  const yrsNum = parseFloat(years) || 0;
  const monNum = parseFloat(months) || 0;
  const dayNum = parseFloat(days) || 0;
  
  const totalDays = (yrsNum * 365) + (monNum * 30.4) + dayNum;
  const totalYears = totalDays / 365;

  // Indemnizacion Math (Art. 82)
  // Formula: (Average Salary * Total Days Worked) / 365
  const indem = type === 'renuncia' ? 0 : (salNum * totalDays) / 365;
  
  // Preaviso (Art. 83)
  let preavisoDays = 0;
  if (type !== 'renuncia') {
    if (totalYears < 0.5) preavisoDays = 7;
    else if (totalYears < 1) preavisoDays = 10;
    else if (totalYears < 5) preavisoDays = 30;
    else preavisoDays = 60;
  }
  const preavisoAmt = (salNum / 30) * preavisoDays;

  // Vacaciones (15 days per year or manual)
  const manualVacNum = parseFloat(vacationDays);
  const vacaciones = !isNaN(manualVacNum) 
    ? (salNum / 30) * manualVacNum 
    : (salNum / 30) * (totalYears * 15);
  
  // Bono 14 (Decreto 42-92) - Proportional to last year (max 1 year)
  const bono14 = (salNum / 365) * Math.min(totalDays, 365);
  
  // Aguinaldo - Proportional to last year (max 1 year)
  const aguinaldo = (salNum / 365) * Math.min(totalDays, 365);
  
  // Daños y Perjuicios (Art. 78) - Up to 12 months
  const damages = includeDamages ? salNum * 12 : 0;

  const total = manualEntry && manualTotal 
    ? parseFloat(manualTotal) || 0 
    : indem + preavisoAmt + vacaciones + bono14 + aguinaldo + damages;

  // IGSS Math
  const igssEmp = salNum * 0.0483; // 4.83% employee contribution
  const igssPat = salNum * 0.1067; // 10.67% employer contribution
  const intecap = salNum * 0.01; // 1% INTECAP
  const irtra = salNum * 0.01; // 1% IRTRA
  const totalPatronal = igssPat + intecap + irtra;

  const fmt = (n: number) => 'Q' + n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');

  return (
    <div className="pb-24 animate-in fade-in duration-300">
      <div className="px-5 pt-6 pb-2">
        <h1 className="text-3xl font-sans font-bold tracking-tight">Calculadoras</h1>
        <p className="text-sm text-text-2 mt-1.5">Actualizado Feb 2026 · Salarios Mínimos 2026</p>
      </div>

      <h2 className="text-[11px] font-bold tracking-widest uppercase text-text-3 mx-5 mt-6 mb-3">
        Calculadora activa: {tabs.find(t => t.id === activeTab)?.label}
      </h2>

      <div className="flex gap-2 flex-wrap mx-4 mb-6">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "text-[12px] font-semibold px-4 py-2 rounded-full whitespace-nowrap transition-all border",
              activeTab === tab.id 
                ? "bg-primary text-white border-primary shadow-sm shadow-primary/20" 
                : "bg-white dark:bg-surface text-text-2 border-border/60 hover:border-primary/50 hover:text-text hover:bg-surface2"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'indem' && (
        <div className="animate-in fade-in">
          <div className="mx-4 mb-4">
            <div className="flex items-center justify-between mb-2 ml-1">
              <label className="block text-[13px] font-medium text-text-2">Sector Económico (Salario Mínimo 2026)</label>
              <button 
                onClick={() => setShowSectorHelp(!showSectorHelp)}
                className="text-[11px] font-bold text-primary flex items-center gap-1"
              >
                <Icons.HelpCircle size={14} />
                ¿Cuál elegir?
              </button>
            </div>
            <select 
              className="w-full bg-white dark:bg-surface border border-border/60 rounded-xl text-text text-[15px] p-3.5 focus:outline-none focus:border-primary transition-colors appearance-none"
              value={sector} onChange={e => setSector(e.target.value)}
            >
              <option value="no_agricola">No Agrícola (Q4,252.28)</option>
              <option value="agricola">Agrícola (Q4,041.20)</option>
              <option value="maquila">Maquila/Exportación (Q3,659.73)</option>
            </select>

            {showSectorHelp && (
              <div className="mt-3 p-4 bg-primary/5 border border-primary/20 rounded-2xl space-y-3 animate-in slide-in-from-top-2 duration-200">
                <div>
                  <div className="text-[12px] font-bold text-primary mb-1">🚜 Agrícola</div>
                  <p className="text-[11px] text-text-2 leading-relaxed">
                    Si trabajas en fincas, plantaciones, ganadería o actividades forestales directas.
                  </p>
                </div>
                <div>
                  <div className="text-[12px] font-bold text-primary mb-1">🧵 Maquila / Exportación</div>
                  <p className="text-[11px] text-text-2 leading-relaxed">
                    Si tu empresa está bajo el **Decreto 29-89**. Común en fábricas textiles o centros de llamadas (Call Centers) que exportan servicios.
                  </p>
                </div>
                <div>
                  <div className="text-[12px] font-bold text-primary mb-1">🏢 No Agrícola</div>
                  <p className="text-[11px] text-text-2 leading-relaxed">
                    **El más común.** Incluye comercio, industria, bancos, restaurantes, seguridad privada y servicios generales.
                  </p>
                </div>
                <div className="pt-2 border-t border-primary/10">
                  <p className="text-[10px] italic text-text-3">
                    Tip: Revisa tu contrato de trabajo o pregunta en Recursos Humanos si la empresa goza de beneficios del Decreto 29-89.
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="mx-4 mb-4">
            <label className="block text-[13px] font-medium text-text-2 mb-2 ml-1">Promedio Salarial (Últimos 6 meses)</label>
            <Input 
              type="number" 
              placeholder={`Mínimo: Q${salaryMinimums[sector]}`} 
              value={salary} 
              onChange={e => setSalary(e.target.value)} 
            />
            <p className="text-[11px] text-text-3 mt-1.5 ml-1">Debe incluir comisiones, bonos y horas extra.</p>
          </div>

          <div className="mx-4 mb-4">
            <label className="block text-[13px] font-medium text-text-2 mb-2 ml-1">Tiempo laborado</label>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <Input type="number" placeholder="Años" value={years} onChange={e => setYears(e.target.value)} />
                <span className="text-[10px] text-text-3 ml-1">Años</span>
              </div>
              <div>
                <Input type="number" placeholder="Meses" value={months} onChange={e => setMonths(e.target.value)} />
                <span className="text-[10px] text-text-3 ml-1">Meses</span>
              </div>
              <div>
                <Input type="number" placeholder="Días" value={days} onChange={e => setDays(e.target.value)} />
                <span className="text-[10px] text-text-3 ml-1">Días</span>
              </div>
            </div>
          </div>

          <div className="mx-4 mb-4">
            <label className="block text-[13px] font-medium text-text-2 mb-2 ml-1">Tipo de terminación</label>
            <select 
              className="w-full bg-white dark:bg-surface border border-border/60 rounded-xl text-text text-[15px] p-3.5 focus:outline-none focus:border-primary transition-colors appearance-none"
              value={type} onChange={e => setType(e.target.value)}
            >
              <option value="despido">Despido injustificado (Art. 82)</option>
              <option value="renuncia">Renuncia voluntaria</option>
              <option value="indirecto">Despido indirecto (Art. 79)</option>
            </select>
            <div className="mt-2 p-3 bg-amber/5 border border-amber/20 rounded-xl text-[12px] text-amber-700 dark:text-amber-400">
              <strong>Nota Art. 77:</strong> El despido es injustificado si no se basa en causas graves como daño intencional, violencia o ausencias (2 días seguidos).
            </div>
          </div>

          <div className="mx-4 mb-4">
            <label className="block text-[13px] font-medium text-text-2 mb-2 ml-1">Vacaciones pendientes (Días)</label>
            <Input 
              type="number" 
              placeholder="Opcional: Días exactos" 
              value={vacationDays} 
              onChange={e => setVacationDays(e.target.value)} 
            />
            <p className="text-[11px] text-text-3 mt-1.5 ml-1">Si se deja vacío, se calcula proporcionalmente (15 días/año).</p>
          </div>

          <div className="mx-4 mb-6 p-4 bg-primary/5 border border-primary/20 rounded-2xl">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[13px] font-bold text-primary uppercase tracking-wider">Cálculo Oficial MINTRAB</span>
              <button 
                onClick={() => setManualEntry(!manualEntry)}
                className="text-[11px] font-bold text-primary underline"
              >
                {manualEntry ? "Usar calculadora" : "Ingresar manualmente"}
              </button>
            </div>
            
            {!manualEntry ? (
              <div
                onClick={() => showToast("OCR de liquidación MINTRAB próximamente")}
                className="flex flex-col items-center justify-center border-2 border-dashed border-primary/30 rounded-xl p-6 cursor-pointer hover:bg-primary/10 transition-colors"
              >
                <Icons.Camera size={24} className="text-primary mb-2" />
                <span className="text-[12px] font-medium text-text-2">Subir foto de liquidación MINTRAB</span>
              </div>
            ) : (
              <div className="space-y-3">
                <label className="block text-[12px] font-medium text-text-2">Total de liquidación según documento</label>
                <Input 
                  type="number" 
                  placeholder="Q0.00" 
                  value={manualTotal} 
                  onChange={e => setManualTotal(e.target.value)} 
                />
              </div>
            )}
          </div>

          {type !== 'renuncia' && (
            <div className="mx-4 mb-6 flex items-center gap-3 bg-surface2/50 p-3 rounded-xl border border-border/40">
              <input 
                type="checkbox" 
                id="damages" 
                checked={includeDamages} 
                onChange={e => setIncludeDamages(e.target.checked)}
                className="w-5 h-5 rounded border-border text-primary focus:ring-primary"
              />
              <label htmlFor="damages" className="text-[13px] font-medium text-text-2 cursor-pointer">
                Incluir Daños y Perjuicios (Art. 78 - Máx 12 meses)
              </label>
            </div>
          )}

          <div className="mx-4 my-6 bg-white dark:bg-surface backdrop-blur-md border border-border/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-2xl p-5">
            <div className="flex justify-between text-[14px] py-2 text-text-2 border-b border-border/60">
              <span>Indemnización (Art. 82)</span><strong className="text-primary">{fmt(indem)}</strong>
            </div>
            <div className="flex justify-between text-[14px] py-2 text-text-2 border-b border-border/60">
              <span>Preaviso ({preavisoDays} días - Art. 83)</span><strong className="text-primary">{fmt(preavisoAmt)}</strong>
            </div>
            <div className="flex justify-between text-[14px] py-2 text-text-2 border-b border-border/60">
              <span>Vacaciones prop. (15 días/año)</span><strong className="text-primary">{fmt(vacaciones)}</strong>
            </div>
            <div className="flex justify-between text-[14px] py-2 text-text-2 border-b border-border/60">
              <span>Bono 14 prop. (Decreto 42-92)</span><strong className="text-primary">{fmt(bono14)}</strong>
            </div>
            <div className="flex justify-between text-[14px] py-2 text-text-2 border-b border-border/60">
              <span>Aguinaldo prop.</span><strong className="text-primary">{fmt(aguinaldo)}</strong>
            </div>
            {includeDamages && (
              <div className="flex justify-between text-[14px] py-2 text-text-2 border-b border-border/60">
                <span>Daños y Perjuicios (Art. 78)</span><strong className="text-primary">{fmt(damages)}</strong>
              </div>
            )}
            <div className="flex justify-between text-[18px] pt-4 mt-2 text-text font-bold">
              <span>Total Liquidación</span><strong className="text-primary-d">{fmt(total)}</strong>
            </div>
          </div>
          <div className="text-[11px] text-text-3 text-center mt-2 px-4 leading-relaxed">
            Basado en el Código de Trabajo de Guatemala.<br/>
            Plazo de reclamo: 30 días hábiles desde el despido.
          </div>
        </div>
      )}

      {activeTab === 'igss' && (
        <div className="animate-in fade-in">
          <div className="mx-4 mb-4">
            <label className="block text-[13px] font-medium text-text-2 mb-2 ml-1">Salario mensual (Q)</label>
            <Input type="number" placeholder="Ej. 5,000.00" value={salary} onChange={e => setSalary(e.target.value)} />
          </div>
          
          <div className="mx-4 my-6 bg-white dark:bg-surface backdrop-blur-md border border-border/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-2xl p-5">
            <div className="text-[12px] font-bold tracking-widest uppercase text-text-3 mb-3">Descuento al Empleado</div>
            <div className="flex justify-between text-[14px] py-2 text-text-2 border-b border-border/60">
              <span>Cuota IGSS (4.83%)</span><strong className="text-primary">{fmt(igssEmp)}</strong>
            </div>
            <div className="flex justify-between text-[16px] pt-3 mt-1 text-text font-bold">
              <span>Salario líquido (aprox)</span><strong className="text-primary-d">{fmt(salNum - igssEmp)}</strong>
            </div>

            <div className="text-[12px] font-bold tracking-widest uppercase text-text-3 mt-6 mb-3">Costo Patronal</div>
            <div className="flex justify-between text-[14px] py-2 text-text-2 border-b border-border/60">
              <span>Cuota IGSS (10.67%)</span><strong className="text-text">{fmt(igssPat)}</strong>
            </div>
            <div className="flex justify-between text-[14px] py-2 text-text-2 border-b border-border/60">
              <span>INTECAP (1%)</span><strong className="text-text">{fmt(intecap)}</strong>
            </div>
            <div className="flex justify-between text-[14px] py-2 text-text-2 border-b border-border/60">
              <span>IRTRA (1%)</span><strong className="text-text">{fmt(irtra)}</strong>
            </div>
            <div className="flex justify-between text-[16px] pt-3 mt-1 text-text font-bold">
              <span>Total Patronal (12.67%)</span><strong className="text-text">{fmt(totalPatronal)}</strong>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'bono14' && (
        <div className="animate-in fade-in">
          <div className="mx-4 mb-4">
            <label className="block text-[13px] font-medium text-text-2 mb-2 ml-1">Salario mensual promedio (Q)</label>
            <Input type="number" placeholder="Ej. 5,000.00" value={salary} onChange={e => setSalary(e.target.value)} />
          </div>
          <div className="mx-4 mb-4">
            <label className="block text-[13px] font-medium text-text-2 mb-2 ml-1">Días laborados (desde 1 de julio)</label>
            <Input type="number" placeholder="Ej. 180" value={days} onChange={e => setDays(e.target.value)} />
          </div>
          <div className="mx-4 my-6 bg-white dark:bg-surface backdrop-blur-md border border-border/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-2xl p-5">
            <div className="flex justify-between text-[16px] py-2 text-text font-bold">
              <span>Bono 14 Proporcional</span><strong className="text-primary-d">{fmt((salNum * (parseFloat(days) || 0)) / 365)}</strong>
            </div>
            <p className="text-[12px] text-text-3 mt-3 leading-relaxed">
              Fórmula: (Sueldo base × Días trabajados) ÷ 365.<br/>
              El Bono 14 es un derecho irrenunciable (Decreto 42-92).
            </p>
          </div>
        </div>
      )}

      {activeTab === 'aguinaldo' && (
        <div className="animate-in fade-in">
          <div className="mx-4 mb-4">
            <label className="block text-[13px] font-medium text-text-2 mb-2 ml-1">Salario mensual promedio (Q)</label>
            <Input type="number" placeholder="Ej. 5,000.00" value={salary} onChange={e => setSalary(e.target.value)} />
          </div>
          <div className="mx-4 mb-4">
            <label className="block text-[13px] font-medium text-text-2 mb-2 ml-1">Días laborados (desde 1 de diciembre)</label>
            <Input type="number" placeholder="Ej. 120" value={days} onChange={e => setDays(e.target.value)} />
          </div>
          <div className="mx-4 my-6 bg-white dark:bg-surface backdrop-blur-md border border-border/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-2xl p-5">
            <div className="flex justify-between text-[16px] py-2 text-text font-bold">
              <span>Aguinaldo Proporcional</span><strong className="text-primary-d">{fmt((salNum * (parseFloat(days) || 0)) / 365)}</strong>
            </div>
            <p className="text-[12px] text-text-3 mt-3 leading-relaxed">
              Fórmula: (Sueldo base × Días trabajados) ÷ 365.<br/>
              Corresponde al período del 1 de diciembre al 30 de noviembre.
            </p>
          </div>
        </div>
      )}

      {activeTab !== 'indem' && activeTab !== 'igss' && activeTab !== 'bono14' && activeTab !== 'aguinaldo' && (
        <div className="mx-4 py-12 text-center text-text-3 text-[14px] border-2 border-dashed border-border/60 rounded-2xl bg-white/50 dark:bg-surface2">
          Calculadora de {tabs.find(t => t.id === activeTab)?.label} seleccionada.<br/>
          (Funcionalidad simplificada para demo)
        </div>
      )}

      <div className="p-4 mt-4 space-y-3">
        <Button onClick={() => showToast("Exportación a PDF próximamente")}>📄 Exportar a PDF</Button>
        <div className="bg-primary/5 border border-primary/20 rounded-2xl p-4">
          <div className="text-[13px] font-bold text-primary uppercase tracking-wider mb-2">Recursos búsqueda empleo</div>
          <div className="flex flex-col gap-2">
            <a href="#" onClick={(e) => { e.preventDefault(); showToast("Enlace externo próximamente"); }} className="text-[14px] text-text hover:text-primary transition-colors flex justify-between items-center">
              <span>Portal de Empleo MINTRAB</span>
              <span className="text-text-3">›</span>
            </a>
            <a href="#" onClick={(e) => { e.preventDefault(); showToast("Enlace externo próximamente"); }} className="text-[14px] text-text hover:text-primary transition-colors flex justify-between items-center">
              <span>Bolsa de Empleo Municipal</span>
              <span className="text-text-3">›</span>
            </a>
            <a href="#" onClick={(e) => { e.preventDefault(); showToast("Enlace externo próximamente"); }} className="text-[14px] text-text hover:text-primary transition-colors flex justify-between items-center">
              <span>Consejos para tu CV 2026</span>
              <span className="text-text-3">›</span>
            </a>
          </div>
        </div>
      </div>
      {toast && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-gray-900 text-white px-5 py-3 rounded-2xl text-[13px] font-medium shadow-xl z-[200] whitespace-nowrap animate-in fade-in slide-in-from-bottom-4 duration-200">
          {toast}
        </div>
      )}
    </div>
  );
}
