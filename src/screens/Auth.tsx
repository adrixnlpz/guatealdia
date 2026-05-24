import React, { useState } from 'react';
import { Button, Input } from '@/components/ui';
import { cn } from '@/lib/utils';

export default function Auth({ navigate }: { navigate: (screen: string) => void }) {
  const [profile, setProfile] = useState('empleado');
  const [isLoading, setIsLoading] = useState(false);

  const doLogin = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      navigate('home');
    }, 1200);
  };

  return (
    <div className="min-h-screen flex flex-col px-6 py-12 animate-in fade-in duration-500">
      <div className="text-4xl font-sans font-extrabold tracking-tighter text-center mb-3">
        Guate<span className="text-primary">AlDía</span>
      </div>
      <div className="text-center text-text-2 text-[15px] mb-12">
        Todo en regla, sin estrés.
      </div>

      <div className="mb-5">
        <label className="block text-[13px] font-medium text-text-2 mb-2 ml-1">Correo electrónico</label>
        <Input placeholder="tu@correo.com" className="py-3.5" />
      </div>
      <div className="mb-8">
        <label className="block text-[13px] font-medium text-text-2 mb-2 ml-1">Contraseña</label>
        <Input type="password" placeholder="••••••••" className="py-3.5" />
      </div>

      <Button onClick={doLogin} disabled={isLoading} className="py-3.5 text-[15px]">
        {isLoading ? 'Iniciando sesión...' : 'Iniciar sesión / Sign in'}
      </Button>

      <div className="flex items-center gap-4 text-text-3 text-[13px] my-8">
        <div className="flex-1 h-px bg-border/60"></div>
        o continúa sin cuenta
        <div className="flex-1 h-px bg-border/60"></div>
      </div>

      <Button variant="ghost" onClick={() => navigate('home')} className="py-3.5 text-[14px] bg-white/50 dark:bg-surface2 border border-border/60 hover:bg-white dark:hover:bg-surface hover:border-primary/50 transition-all">
        👤 Modo invitado — sin registro
      </Button>

      <div className="mt-6 text-center text-[12px] text-text-3">
        En modo invitado, tus datos se guardan<br/>solo en este dispositivo.
      </div>

      <div className="mt-10">
        <div className="text-[13px] font-medium text-text-2 mb-4 text-center">¿Para quién usas GuateAlDía?</div>
        <div className="flex gap-3">
          {[
            { id: 'empleado', icon: '👔', label: 'Empleado' },
            { id: 'freelancer', icon: '💼', label: 'Freelancer' },
            { id: 'familia', icon: '👨‍👩‍👧', label: 'Familia' },
          ].map(p => (
            <div 
              key={p.id}
              onClick={() => setProfile(p.id)}
              className={cn(
                "flex-1 border rounded-2xl p-4 text-center cursor-pointer transition-all bg-white/60 dark:bg-surface/60 backdrop-blur-md shadow-sm",
                profile === p.id ? "bg-primary/10 border-primary ring-1 ring-primary/20 scale-105" : "border-border/60 hover:border-primary/50 hover:bg-white dark:hover:bg-surface"
              )}
            >
              <div className="text-2xl mb-1">{p.icon}</div>
              <div className="text-[12px] font-medium">{p.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-auto pt-10 text-[11px] text-text-3 text-center leading-relaxed">
        Al continuar aceptas nuestros Términos de Uso y Política de Privacidad, adaptados a la Ley de Protección de Datos de Guatemala.
      </div>
    </div>
  );
}
