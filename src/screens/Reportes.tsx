import React, { useState } from 'react';
import { Card, Button, Input } from '@/components/ui';
import { Shield, Camera, Video, Mic, MapPin, Send, CheckCircle2, EyeOff } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Reportes() {
  const [step, setStep] = useState(1);
  const [isAnonymous, setIsAnonymous] = useState(true);
  const [reportId, setReportId] = useState('');
  const [toast, setToast] = useState<string | null>(null);
  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(null), 2500); };

  const handleSubmit = () => {
    // Simulate API call
    setTimeout(() => {
      setReportId('MP-' + Math.floor(Math.random() * 1000000));
      setStep(3);
    }, 1500);
    setStep(2); // Loading state
  };

  return (
    <div className="pb-24 animate-in fade-in duration-300">
      <div className="px-5 pt-6 pb-4">
        <h1 className="text-3xl font-serif font-bold tracking-tight text-text">Denuncias MP</h1>
        <p className="text-sm text-text-2 mt-1.5">Ministerio Público - Portal de Denuncias Ciudadanas</p>
      </div>

      {step === 1 && (
        <div className="mx-4 flex flex-col gap-4">
          <Card className="p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Shield size={20} />
              </div>
              <div>
                <h3 className="font-bold text-[15px]">Nueva Denuncia</h3>
                <p className="text-[12px] text-text-2">Complete los detalles a continuación</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-[12px] font-bold text-text-2 mb-1.5 uppercase tracking-wider">Tipo de Delito</label>
                <select className="w-full bg-white dark:bg-surface border border-border rounded-xl px-4 py-3 text-[14px] outline-none focus:border-primary transition-colors appearance-none">
                  <option>Robo o Hurto</option>
                  <option>Extorsión</option>
                  <option>Violencia contra la Mujer</option>
                  <option>Corrupción</option>
                  <option>Otro</option>
                </select>
              </div>

              <div>
                <label className="block text-[12px] font-bold text-text-2 mb-1.5 uppercase tracking-wider">Descripción de los hechos</label>
                <textarea 
                  className="w-full bg-white dark:bg-surface border border-border rounded-xl px-4 py-3 text-[14px] outline-none focus:border-primary transition-colors min-h-[120px] resize-none"
                  placeholder="Describa lo sucedido con el mayor detalle posible..."
                ></textarea>
              </div>

              <div>
                <label className="block text-[12px] font-bold text-text-2 mb-1.5 uppercase tracking-wider">Ubicación del incidente</label>
                <div className="relative">
                  <MapPin size={18} className="absolute left-3.5 top-3.5 text-text-3" />
                  <input 
                    type="text" 
                    className="w-full bg-white dark:bg-surface border border-border rounded-xl pl-10 pr-4 py-3 text-[14px] outline-none focus:border-primary transition-colors"
                    placeholder="Dirección o referencia"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[12px] font-bold text-text-2 mb-2 uppercase tracking-wider">Evidencia (Opcional)</label>
                <div className="flex gap-2">
                  <button onClick={() => showToast("Adjuntar foto — próximamente")} className="flex-1 flex flex-col items-center justify-center gap-2 bg-white dark:bg-surface border border-border border-dashed rounded-xl py-4 hover:bg-surface2 transition-colors text-text-2 hover:text-primary">
                    <Camera size={24} />
                    <span className="text-[11px] font-medium">Fotos</span>
                  </button>
                  <button onClick={() => showToast("Adjuntar foto — próximamente")} className="flex-1 flex flex-col items-center justify-center gap-2 bg-white dark:bg-surface border border-border border-dashed rounded-xl py-4 hover:bg-surface2 transition-colors text-text-2 hover:text-primary">
                    <Video size={24} />
                    <span className="text-[11px] font-medium">Video</span>
                  </button>
                  <button onClick={() => showToast("Adjuntar foto — próximamente")} className="flex-1 flex flex-col items-center justify-center gap-2 bg-white dark:bg-surface border border-border border-dashed rounded-xl py-4 hover:bg-surface2 transition-colors text-text-2 hover:text-primary">
                    <Mic size={24} />
                    <span className="text-[11px] font-medium">Audio</span>
                  </button>
                </div>
              </div>

              <div className="pt-2 border-t border-border">
                <div 
                  className="flex items-center justify-between py-2 cursor-pointer"
                  onClick={() => setIsAnonymous(!isAnonymous)}
                >
                  <div className="flex items-center gap-3">
                    <div className={cn("w-8 h-8 rounded-full flex items-center justify-center transition-colors", isAnonymous ? "bg-primary text-white" : "bg-surface2 text-text-3")}>
                      <EyeOff size={16} />
                    </div>
                    <div>
                      <div className="text-[14px] font-bold">Denuncia Anónima</div>
                      <div className="text-[11px] text-text-2">Ocultar mi identidad al MP</div>
                    </div>
                  </div>
                  <div className={cn("w-12 h-6 rounded-full relative transition-colors shadow-inner", isAnonymous ? "bg-primary" : "bg-border")}>
                    <div className={cn("absolute top-[2px] w-5 h-5 rounded-full bg-white shadow-sm transition-all", isAnonymous ? "right-[2px]" : "left-[2px]")}></div>
                  </div>
                </div>
              </div>

              <Button className="w-full mt-4 py-3.5 text-[15px]" onClick={handleSubmit}>
                <Send size={18} className="mr-2" /> Enviar Denuncia
              </Button>
            </div>
          </Card>
          
          <div className="text-center px-4">
            <p className="text-[11px] text-text-3 leading-relaxed">
              Al enviar esta denuncia, usted acepta los términos y condiciones del Ministerio Público. Las denuncias falsas están penadas por la ley.
            </p>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="mx-4 flex flex-col items-center justify-center min-h-[400px] text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mb-6"></div>
          <h2 className="text-xl font-serif font-bold mb-2">Procesando Denuncia</h2>
          <p className="text-text-2 text-sm">Enviando información de forma segura al Ministerio Público...</p>
        </div>
      )}

      {step === 3 && (
        <div className="mx-4 flex flex-col items-center justify-center min-h-[400px] text-center animate-in zoom-in-95 duration-500">
          <div className="w-20 h-20 bg-green/10 text-green rounded-full flex items-center justify-center mb-6">
            <CheckCircle2 size={40} />
          </div>
          <h2 className="text-2xl font-serif font-bold mb-2">Denuncia Recibida</h2>
          <p className="text-text-2 text-sm mb-6 max-w-[280px]">
            Su denuncia ha sido registrada exitosamente en el sistema del Ministerio Público.
          </p>
          
          <Card className="w-full p-5 mb-8 bg-surface2 border-dashed">
            <div className="text-[11px] font-bold text-text-3 uppercase tracking-widest mb-1">Código de Seguimiento</div>
            <div className="text-2xl font-mono font-bold text-primary tracking-wider">{reportId}</div>
            <p className="text-[12px] text-text-2 mt-3">
              Guarde este código. Lo necesitará para consultar el estado de su denuncia de forma anónima.
            </p>
          </Card>

          <Button variant="outline" className="w-full py-3.5" onClick={() => setStep(1)}>
            Volver al inicio
          </Button>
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
