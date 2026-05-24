import React, { useState } from 'react';
import { Card, Badge, Button, Input, AlertBanner } from '@/components/ui';
import { AlertTriangle } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';

export default function Fines({ navigate }: { navigate: (screen: string) => void }) {
  const { fines, payFine } = useAppContext();
  const [search, setSearch] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [searchResult, setSearchResult] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(null), 2500); };

  const unpaidFines = fines.filter(f => f.status === 'unpaid');
  const paidFines = fines.filter(f => f.status === 'paid');

  const handleSearch = () => {
    if (!search.trim()) return;
    setIsSearching(true);
    setSearchResult(null);
    setTimeout(() => {
      setIsSearching(false);
      setSearchResult(`✓ No se encontraron multas adicionales para ${search}`);
    }, 1000);
  };

  return (
    <div className="pb-24 animate-in fade-in duration-300">
      <div className="px-5 pt-6 pb-2">
        <h1 className="text-3xl font-sans font-bold tracking-tight">Multas</h1>
        <p className="text-sm text-text-2 mt-1.5">Último chequeo: hoy 8:00 AM</p>
      </div>

      {unpaidFines.length > 0 && (
        <div className="mx-4 mt-4 mb-6">
          <AlertBanner 
            type="danger"
            icon={<AlertTriangle size={18} />}
            title={`${unpaidFines.length} multa${unpaidFines.length > 1 ? 's' : ''} activa${unpaidFines.length > 1 ? 's' : ''} encontrada${unpaidFines.length > 1 ? 's' : ''}`}
            subtitle="Se detectó automáticamente"
          />
        </div>
      )}

      <h2 className="text-[11px] font-bold tracking-widest uppercase text-text-3 mx-5 mb-3">Fuentes activas</h2>
      <div className="flex gap-2 flex-wrap mx-4 mb-6">
        <Badge variant="green">SAT ✓</Badge>
        <Badge variant="green">PMT GC ✓</Badge>
        <Badge variant="green">PNC ✓</Badge>
        <Badge variant="blue" className="cursor-pointer hover:bg-primary/25" onClick={() => navigate('settings')}>+ Tu municipio</Badge>
      </div>

      {unpaidFines.map(fine => (
        <div key={fine.id} className="mx-4 mb-8 bg-red/5 border border-red/20 rounded-2xl p-5 shadow-sm">
          <div className="text-[11px] text-red font-bold tracking-widest uppercase">{fine.source}</div>
          <div className="text-[15px] font-semibold mt-1.5">Infracción de tránsito — Placa {fine.plate}</div>
          <div className="flex justify-between items-end mt-4">
            <div>
              <div className="text-2xl font-bold text-red">Q{fine.amount.toFixed(2)}</div>
              <div className="text-[12px] text-text-2 mt-1">+ Q35 mora si no paga antes del 20 abr</div>
            </div>
            <div className="text-right">
              <div className="text-[11px] text-red font-medium uppercase tracking-wider">Vence</div>
              <div className="text-[14px] font-bold mt-0.5">{fine.dueDate}</div>
            </div>
          </div>
          <div className="flex gap-3 mt-5">
            <Button variant="danger" onClick={() => payFine(fine.id)}>
              Pagar ahora
            </Button>
            <Button variant="ghost" onClick={() => showToast("Formulario de impugnación próximamente")}>
              Impugnar
            </Button>
          </div>
        </div>
      ))}

      {unpaidFines.length === 0 && (
        <div className="mx-4 mb-8 p-8 bg-white dark:bg-surface backdrop-blur-md border border-border/60 rounded-2xl text-center shadow-sm">
          <div className="text-3xl mb-3">🎉</div>
          <div className="text-[16px] font-bold">¡Estás al día!</div>
          <div className="text-[14px] text-text-2 mt-1">No tienes multas pendientes.</div>
        </div>
      )}

      <h2 className="text-[11px] font-bold tracking-widest uppercase text-text-3 mx-5 mb-3">Chequeo manual</h2>
      <Card className="mx-4 mb-8">
        <div className="text-[13px] text-text-2 mb-3">Verificar por número:</div>
        <div className="flex gap-3 mb-3">
          <Input 
            placeholder="DPI / NIT / Placa" 
            value={search} 
            onChange={(e) => setSearch(e.target.value)}
            className="py-3"
          />
          <button 
            onClick={handleSearch}
            disabled={isSearching}
            className="bg-primary hover:bg-primary-d text-white px-5 rounded-xl text-[14px] font-semibold transition-all shadow-md shadow-primary/20 disabled:opacity-50"
          >
            {isSearching ? 'Buscando...' : 'Checar'}
          </button>
        </div>
        {searchResult && (
          <div className="text-[13px] text-text-2 mt-3 p-3 bg-white/50 dark:bg-surface2 rounded-xl border border-border/60">
            {searchResult}
          </div>
        )}
        <div className="text-[11px] text-text-3 mt-3">Frecuencia automática: cada 12 horas · Notificación por push + email</div>
      </Card>

      {paidFines.length > 0 && (
        <>
          <h2 className="text-[11px] font-bold tracking-widest uppercase text-text-3 mx-5 mb-3">Historial</h2>
          {paidFines.map(fine => (
            <Card key={fine.id} className="mx-4 mb-3 opacity-70">
              <div className="flex justify-between items-start">
                <div>
                  <div className="text-[15px] font-semibold">{fine.source} — Infracción</div>
                  <div className="text-[13px] text-text-2 mt-0.5">Placa {fine.plate} · Q{fine.amount}</div>
                </div>
                <Badge variant="green">Pagado</Badge>
              </div>
            </Card>
          ))}
        </>
      )}
      {toast && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-gray-900 text-white px-5 py-3 rounded-2xl text-[13px] font-medium shadow-xl z-[200] whitespace-nowrap animate-in fade-in slide-in-from-bottom-4 duration-200">
          {toast}
        </div>
      )}
    </div>
  );
}
