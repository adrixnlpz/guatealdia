import React, { useState } from 'react';
import { Card, AlertBanner, Button, Input } from '@/components/ui';
import { Lock, Paperclip, Shield, Fingerprint, Grid, User, Unlock, X } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { cn } from '@/lib/utils';

export default function Vault() {
  const { vaultSecurityType, isVaultUnlocked, setVaultUnlocked } = useAppContext();
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(null), 2500); };

  const handleUnlock = () => {
    if (vaultSecurityType === 'password' && pin === '1234') {
      setVaultUnlocked(true);
      setError(false);
    } else if (vaultSecurityType !== 'password') {
      // Simulate biometric/pattern success
      setTimeout(() => {
        setVaultUnlocked(true);
        setError(false);
      }, 800);
    } else {
      setError(true);
      setPin('');
    }
  };

  if (vaultSecurityType !== 'none' && !isVaultUnlocked) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center p-6 animate-in fade-in duration-500">
        <div className="w-20 h-20 rounded-3xl bg-primary/10 text-primary flex items-center justify-center mb-6 shadow-sm">
          {vaultSecurityType === 'password' && <Lock size={40} />}
          {vaultSecurityType === 'fingerprint' && <Fingerprint size={40} />}
          {vaultSecurityType === 'pattern' && <Grid size={40} />}
          {vaultSecurityType === 'face' && <User size={40} />}
        </div>
        
        <h2 className="text-2xl font-sans font-bold text-text mb-2">Bóveda Bloqueada</h2>
        <p className="text-text-2 text-center mb-8 max-w-[280px]">
          {vaultSecurityType === 'password' && "Ingresa tu PIN de seguridad para acceder a tus documentos."}
          {vaultSecurityType === 'fingerprint' && "Usa tu huella digital para desbloquear la bóveda."}
          {vaultSecurityType === 'pattern' && "Dibuja tu patrón de seguridad para continuar."}
          {vaultSecurityType === 'face' && "Mirando a la cámara para reconocimiento facial..."}
        </p>

        {vaultSecurityType === 'password' ? (
          <div className="w-full max-w-[240px] space-y-4">
            <div className="flex justify-center gap-3">
              {[1, 2, 3, 4].map((i) => (
                <div 
                  key={i} 
                  className={cn(
                    "w-4 h-4 rounded-full border-2 transition-all duration-200",
                    pin.length >= i ? "bg-primary border-primary scale-110" : "border-border"
                  )}
                />
              ))}
            </div>
            <div className="grid grid-cols-3 gap-4">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, 'del'].map((n, i) => (
                <button
                  key={i}
                  onClick={() => {
                    if (n === 'del') setPin(prev => prev.slice(0, -1));
                    else if (typeof n === 'number' && pin.length < 4) setPin(prev => prev + n);
                  }}
                  className={cn(
                    "w-14 h-14 rounded-full flex items-center justify-center text-xl font-bold transition-colors",
                    n === '' ? "invisible" : "bg-surface2 hover:bg-border text-text"
                  )}
                >
                  {n === 'del' ? <X size={20} /> : n}
                </button>
              ))}
            </div>
            {pin.length === 4 && (
              <Button onClick={handleUnlock} className="w-full mt-4 py-4 rounded-2xl">
                Desbloquear
              </Button>
            )}
            {error && <p className="text-red text-center text-xs font-medium animate-bounce">PIN Incorrecto. Intenta '1234'</p>}
          </div>
        ) : (
          <div className="flex flex-col items-center gap-6">
            <div className="relative">
              <div className="w-24 h-24 rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
              <div className="absolute inset-0 flex items-center justify-center text-primary">
                <Shield size={32} />
              </div>
            </div>
            <Button onClick={handleUnlock} variant="ghost" className="text-primary font-bold">
              Simular éxito de {vaultSecurityType}
            </Button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="pb-24 animate-in fade-in duration-300">
      <div className="px-5 pt-6 pb-2 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-sans font-bold tracking-tight">Bóveda</h1>
          <p className="text-sm text-text-2 mt-1.5">Documentos cifrados · Solo en tu dispositivo</p>
        </div>
        {vaultSecurityType !== 'none' && (
          <button 
            onClick={() => setVaultUnlocked(false)}
            className="w-10 h-10 rounded-full bg-surface2 flex items-center justify-center text-text-2 hover:text-primary transition-colors"
          >
            <Lock size={18} />
          </button>
        )}
      </div>

      <div className="mx-4 mt-4 mb-6">
        <AlertBanner 
          type="info"
          icon={<Lock size={18} />}
          title="Cifrado activo"
          subtitle="Tus archivos se guardan encriptados localmente"
        />
      </div>

      <h2 className="text-[11px] font-bold tracking-widest uppercase text-text-3 mx-5 mb-3">Identidad personal</h2>
      <div className="grid grid-cols-2 gap-3 mx-4 mb-8">
        <div onClick={() => showToast("Visor de documentos próximamente")} className="bg-white dark:bg-surface backdrop-blur-md border border-border/60 shadow-sm rounded-2xl p-4 flex flex-col gap-1.5 cursor-pointer hover:border-primary/50 hover:bg-surface2 transition-all">
          <div className="text-3xl mb-1">🪪</div>
          <div className="text-[14px] font-bold">DPI</div>
          <div className="text-[12px] text-text-2">2 archivos · 14 abr</div>
        </div>
        <div onClick={() => showToast("Visor de documentos próximamente")} className="bg-white dark:bg-surface backdrop-blur-md border border-border/60 shadow-sm rounded-2xl p-4 flex flex-col gap-1.5 cursor-pointer hover:border-primary/50 hover:bg-surface2 transition-all">
          <div className="text-3xl mb-1">✈️</div>
          <div className="text-[14px] font-bold">Pasaporte</div>
          <div className="text-[12px] text-text-2">1 archivo</div>
        </div>
        <div onClick={() => showToast("Visor de documentos próximamente")} className="bg-white dark:bg-surface backdrop-blur-md border border-border/60 shadow-sm rounded-2xl p-4 flex flex-col gap-1.5 cursor-pointer hover:border-primary/50 hover:bg-surface2 transition-all">
          <div className="text-3xl mb-1">🚗</div>
          <div className="text-[14px] font-bold">Licencia</div>
          <div className="text-[12px] text-text-2">1 archivo</div>
        </div>
        <div onClick={() => showToast("Sube foto o PDF próximamente")} className="border-2 border-dashed border-border/60 bg-white/50 dark:bg-surface2 rounded-2xl p-4 flex flex-col items-center justify-center text-center text-text-3 cursor-pointer hover:border-primary/50 hover:bg-white dark:hover:bg-surface transition-all">
          <div className="text-3xl mb-1">+</div>
          <div className="text-[13px] font-medium">Agregar</div>
        </div>
      </div>

      <h2 className="text-[11px] font-bold tracking-widest uppercase text-text-3 mx-5 mb-3">Vehículo</h2>
      <div className="grid grid-cols-2 gap-3 mx-4 mb-8">
        <div onClick={() => showToast("Visor de documentos próximamente")} className="bg-white dark:bg-surface backdrop-blur-md border border-border/60 shadow-sm rounded-2xl p-4 flex flex-col gap-1.5 cursor-pointer hover:border-primary/50 hover:bg-surface2 transition-all">
          <div className="text-3xl mb-1">📄</div>
          <div className="text-[14px] font-bold">Tarjeta circulación</div>
          <div className="text-[12px] text-text-2">1 archivo</div>
        </div>
        <div onClick={() => showToast("Visor de documentos próximamente")} className="bg-white dark:bg-surface backdrop-blur-md border border-border/60 shadow-sm rounded-2xl p-4 flex flex-col gap-1.5 cursor-pointer hover:border-primary/50 hover:bg-surface2 transition-all">
          <div className="text-3xl mb-1">🛡</div>
          <div className="text-[14px] font-bold">Seguro</div>
          <div className="text-[12px] text-text-2">1 archivo · PDF</div>
        </div>
      </div>

      <h2 className="text-[11px] font-bold tracking-widest uppercase text-text-3 mx-5 mb-3">Subir nuevo archivo</h2>
      <div onClick={() => showToast("Sube foto o PDF próximamente")} className="mx-4 mb-8 border-2 border-dashed border-border/60 bg-white/50 dark:bg-surface2 rounded-2xl p-8 text-center text-text-3 cursor-pointer hover:border-primary/50 hover:bg-white dark:hover:bg-surface transition-all">
        <Paperclip size={32} className="mx-auto mb-3 text-primary/70" />
        <div className="text-[14px] font-medium">Toca para subir foto o PDF</div>
        <div className="text-[12px] mt-1.5">JPG, PNG, PDF · Máx 10MB</div>
      </div>

      <h2 className="text-[11px] font-bold tracking-widest uppercase text-text-3 mx-5 mb-3">Compartir de forma segura</h2>
      <Card className="mx-4 mb-6">
        <div className="text-[15px] font-bold">Enlace temporal</div>
        <div className="text-[13px] text-text-2 mt-1.5 mb-4">Genera un enlace protegido con contraseña que expira en 7 días</div>
        <Button className="py-3 text-[14px] w-full" onClick={() => showToast("Enlace generado: guatealdia.app/s/abc123 (demo)")}>🔗 Generar enlace para contador</Button>
      </Card>
      {toast && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-gray-900 text-white px-5 py-3 rounded-2xl text-[13px] font-medium shadow-xl z-[200] whitespace-nowrap animate-in fade-in slide-in-from-bottom-4 duration-200">
          {toast}
        </div>
      )}
    </div>
  );
}
