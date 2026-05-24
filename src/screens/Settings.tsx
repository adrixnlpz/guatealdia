import React, { useState, useEffect } from 'react';
import { Card, Badge, Button, Input } from '@/components/ui';
import { useAppContext } from '@/context/AppContext';
import { cn } from '@/lib/utils';
import { Globe, Moon, Sun, X, Check } from 'lucide-react';
import * as Icons from 'lucide-react';

export default function Settings() {
  const { 
    user, familyMembers, setActiveProfileId, updateUser, 
    navItems, setNavItems, vaultSecurityType, setVaultSecurityType 
  } = useAppContext();
  const [toggles, setToggles] = useState<Record<string, boolean>>({
    push: true, email: false, auto: true, isDarkMode: document.documentElement.classList.contains('dark')
  });
  const [language, setLanguage] = useState('es');
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(null), 2500); };

  const availableScreens = [
    { id: 'home', label: 'Inicio', icon: 'Home' },
    { id: 'documents', label: 'Docs', icon: 'FileText' },
    { id: 'fines', label: 'Multas', icon: 'AlertTriangle' },
    { id: 'calculators', label: 'Calcular', icon: 'Calculator' },
    { id: 'tax', label: 'Impuestos', icon: 'Calendar' },
    { id: 'forecast', label: 'Pronóstico', icon: 'BarChart2' },
    { id: 'tramites', label: 'Trámites', icon: 'Briefcase' },
    { id: 'vault', label: 'Bóveda', icon: 'Shield' },
    { id: 'vehicles', label: 'Vehículos', icon: 'Car' },
    { id: 'reportes', label: 'Denuncias', icon: 'Megaphone' },
    { id: 'settings', label: 'Config', icon: 'Settings' },
  ];

  const toggle = (key: string) => {
    setToggles(prev => {
      const newValue = !prev[key];
      if (key === 'isDarkMode') {
        if (newValue) {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      }
      return { ...prev, [key]: newValue };
    });
  };

  const SettingRow = ({ label, sub, right, onClick, className }: any) => (
    <div onClick={onClick} className={cn("flex justify-between items-center py-4 px-5 border-b border-border/60 cursor-pointer hover:bg-surface transition-colors", className)}>
      <div>
        <div className="text-[15px] font-medium">{label}</div>
        {sub && <div className="text-[13px] text-text-2 mt-0.5">{sub}</div>}
      </div>
      {right}
    </div>
  );

  const ToggleSwitch = ({ active }: { active: boolean }) => (
    <div className={cn("w-12 h-6 rounded-full relative transition-colors shrink-0 shadow-inner", active ? "bg-primary" : "bg-border")}>
      <div className={cn("absolute top-[2px] w-5 h-5 rounded-full bg-white shadow-sm transition-all", active ? "right-[2px]" : "left-[2px]")}></div>
    </div>
  );

  return (
    <div className="pb-24 animate-in fade-in duration-300">
      <div className="px-5 pt-6 pb-4">
        <h1 className="text-3xl font-sans font-bold tracking-tight">Ajustes</h1>
      </div>

      <Card className="mx-4 mb-8 flex items-center gap-4 p-4">
        <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center text-2xl font-bold text-white shrink-0 shadow-md shadow-primary/20">
          {user.name.charAt(0)}
        </div>
        <div>
          <div className="text-[16px] font-bold">{user.name} López</div>
          <div className="text-[13px] text-text-2">Cuenta activa · Sincronizando</div>
        </div>
        <Badge variant="green" className="ml-auto">Pro</Badge>
      </Card>

      <h2 className="text-[11px] font-bold tracking-widest uppercase text-text-3 mx-5 mb-2">Perfil</h2>
      <div className="mb-8 bg-white dark:bg-surface backdrop-blur-md border-y border-border/60">
        <SettingRow 
          label="Tipo de usuario" 
          sub={user.type.charAt(0).toUpperCase() + user.type.slice(1)} 
          onClick={() => setActiveModal('userType')}
          right={<span className="text-text-3">›</span>} 
        />
        <SettingRow 
          label="Perfiles de familia" 
          sub={`${familyMembers.length} miembros activos`} 
          onClick={() => setActiveModal('family')}
          right={<span className="text-text-3">›</span>} 
        />
        <SettingRow 
          label="Municipio" 
          sub={user.municipio || "No definido"} 
          onClick={() => setActiveModal('municipio')}
          right={<span className="text-text-3 border-transparent">›</span>} 
          className="border-b-0" 
        />
      </div>

      <h2 className="text-[11px] font-bold tracking-widest uppercase text-text-3 mx-5 mb-2">Personalización</h2>
      <div className="mb-8 bg-white dark:bg-surface backdrop-blur-md border-y border-border/60">
        <SettingRow 
          label="Barra de navegación" 
          sub="Personaliza tus accesos directos" 
          onClick={() => setActiveModal('toolbar')}
          right={<span className="text-text-3">›</span>} 
          className="border-b-0"
        />
      </div>

      <h2 className="text-[11px] font-bold tracking-widest uppercase text-text-3 mx-5 mb-2">Seguridad</h2>
      <div className="mb-8 bg-white dark:bg-surface backdrop-blur-md border-y border-border/60">
        <SettingRow 
          label="Bloqueo de Bóveda" 
          sub={
            vaultSecurityType === 'none' ? "Desactivado" :
            vaultSecurityType === 'password' ? "PIN de 4 dígitos" :
            vaultSecurityType === 'fingerprint' ? "Huella digital" :
            vaultSecurityType === 'pattern' ? "Patrón" : "Reconocimiento facial"
          } 
          onClick={() => setActiveModal('security')}
          right={<span className="text-text-3">›</span>} 
          className="border-b-0"
        />
      </div>

      <h2 className="text-[11px] font-bold tracking-widest uppercase text-text-3 mx-5 mb-2">Notificaciones</h2>
      <div className="mb-8 bg-white dark:bg-surface backdrop-blur-md border-y border-border/60">
        <SettingRow label="Push en móvil" onClick={() => toggle('push')} right={<ToggleSwitch active={toggles.push} />} />
        <SettingRow label="Notificaciones por email" onClick={() => toggle('email')} right={<ToggleSwitch active={toggles.email} />} />
        <SettingRow label="Chequeo automático de multas" sub="Cada 12 horas" onClick={() => toggle('auto')} right={<ToggleSwitch active={toggles.auto} />} className="border-b-0" />
      </div>

      <h2 className="text-[11px] font-bold tracking-widest uppercase text-text-3 mx-5 mb-2">Apariencia e idioma</h2>
      <div className="mb-8 bg-white dark:bg-surface backdrop-blur-md border-y border-border/60">
        <SettingRow 
          label={<div className="flex items-center gap-2"><Globe size={16} className="text-text-2"/> Idioma / Language</div>} 
          sub="Selecciona tu idioma preferido" 
          right={
            <select 
              value={language} 
              onChange={(e) => setLanguage(e.target.value)}
              className="bg-surface2 border border-border rounded-lg px-3 py-1.5 text-sm outline-none focus:border-primary"
            >
              <option value="es">Español</option>
              <option value="en">English</option>
              <option value="qu">K'iche'</option>
              <option value="ka">Kaqchikel</option>
            </select>
          } 
        />
        <SettingRow 
          label={<div className="flex items-center gap-2">{toggles.isDarkMode ? <Moon size={16} className="text-text-2"/> : <Sun size={16} className="text-text-2"/>} Modo Oscuro</div>} 
          sub="Cambiar a tema oscuro" 
          onClick={() => toggle('isDarkMode')} 
          right={<ToggleSwitch active={toggles.isDarkMode} />} 
          className="border-b-0"
        />
      </div>

      <h2 className="text-[11px] font-bold tracking-widest uppercase text-text-3 mx-5 mb-2">Datos y privacidad</h2>
      <div className="mb-8 bg-white dark:bg-surface backdrop-blur-md border-y border-border/60">
        <SettingRow label="Exportar todos mis datos" onClick={() => showToast("Exportación enviada a tu email (demo)")} right={<span className="text-text-3">›</span>} />
        <SettingRow label={<span className="text-red font-medium">Eliminar cuenta</span>} onClick={() => showToast("Contacta soporte para eliminar tu cuenta")} right={<span className="text-text-3 border-transparent">›</span>} className="border-b-0" />
      </div>

      {/* Modals */}
      {activeModal && (
        <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="absolute inset-0" onClick={() => setActiveModal(null)}></div>
          <div className="relative w-full max-w-[420px] bg-bg sm:rounded-3xl rounded-t-3xl border border-border/20 shadow-2xl overflow-hidden animate-in slide-in-from-bottom-10 duration-300">
            <div className="p-4 flex justify-between items-center border-b border-border/60 bg-surface/50 backdrop-blur-md">
              <h3 className="font-bold text-[15px]">
                {activeModal === 'userType' && "Tipo de usuario"}
                {activeModal === 'family' && "Perfiles de familia"}
                {activeModal === 'municipio' && "Municipio"}
                {activeModal === 'toolbar' && "Personalizar Barra"}
                {activeModal === 'security' && "Seguridad de Bóveda"}
              </h3>
              <button onClick={() => setActiveModal(null)} className="w-8 h-8 rounded-full bg-surface2 flex items-center justify-center text-text-2">
                <X size={18} />
              </button>
            </div>
            
            <div className="p-6 max-h-[70vh] overflow-y-auto">
              {activeModal === 'userType' && (
                <div className="space-y-3">
                  {['empleado', 'freelancer', 'familia'].map(t => (
                    <div 
                      key={t} 
                      onClick={() => { updateUser({ type: t as any }); setActiveModal(null); }}
                      className={cn("p-4 rounded-2xl border flex justify-between items-center cursor-pointer transition-all", user.type === t ? "border-primary bg-primary/5" : "border-border hover:border-primary/50")}
                    >
                      <span className="capitalize font-medium">{t}</span>
                      {user.type === t && <Check size={18} className="text-primary" />}
                    </div>
                  ))}
                </div>
              )}

              {activeModal === 'family' && (
                <div className="space-y-3">
                  {familyMembers.map(m => (
                    <div 
                      key={m.id} 
                      onClick={() => { setActiveProfileId(m.id); setActiveModal(null); }}
                      className={cn("p-4 rounded-2xl border flex justify-between items-center cursor-pointer transition-all", user.id === m.id ? "border-primary bg-primary/5" : "border-border hover:border-primary/50")}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs">{m.name.charAt(0)}</div>
                        <span className="font-medium">{m.name}</span>
                      </div>
                      {user.id === m.id && <Check size={18} className="text-primary" />}
                    </div>
                  ))}
                  <Button variant="ghost" className="mt-4" onClick={() => showToast("Agregar familiar próximamente")}>+ Agregar familiar</Button>
                </div>
              )}

              {activeModal === 'municipio' && (
                <div className="space-y-4">
                  <Input 
                    placeholder="Buscar municipio..." 
                    defaultValue={user.municipio}
                    onBlur={(e) => updateUser({ municipio: e.target.value })}
                  />
                  <div className="grid grid-cols-1 gap-2">
                    {['Guatemala Ciudad', 'Mixco', 'Villa Nueva', 'Santa Catarina Pinula', 'Antigua Guatemala'].map(m => (
                      <div 
                        key={m} 
                        onClick={() => { updateUser({ municipio: m }); setActiveModal(null); }}
                        className={cn("p-3 rounded-xl border text-sm cursor-pointer transition-all", user.municipio === m ? "border-primary bg-primary/5" : "border-border hover:border-primary/50")}
                      >
                        {m}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeModal === 'toolbar' && (
                <div className="space-y-4">
                  <p className="text-[12px] text-text-3 mb-4">Selecciona hasta 5 secciones para tu barra inferior:</p>
                  <div className="grid grid-cols-2 gap-2">
                    {availableScreens.map(s => {
                      const isSelected = navItems.some(n => n.id === s.id);
                      const Icon = (Icons as any)[s.icon] || Icons.HelpCircle;
                      return (
                        <div 
                          key={s.id} 
                          onClick={() => {
                            if (isSelected) {
                              if (navItems.length > 2) setNavItems(navItems.filter(n => n.id !== s.id));
                            } else {
                              if (navItems.length < 5) setNavItems([...navItems, { id: s.id, label: s.label, iconName: s.icon }]);
                            }
                          }}
                          className={cn(
                            "p-3 rounded-xl border flex items-center gap-3 cursor-pointer transition-all",
                            isSelected ? "border-primary bg-primary/5 text-primary" : "border-border text-text-2 hover:border-primary/50"
                          )}
                        >
                          <Icon size={16} />
                          <span className="text-[13px] font-medium">{s.label}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {activeModal === 'security' && (
                <div className="space-y-3">
                  <p className="text-[12px] text-text-3 mb-4">Elige el método para proteger tus documentos sensibles:</p>
                  {[
                    { id: 'none', label: 'Sin protección', icon: Icons.Unlock },
                    { id: 'password', label: 'PIN de seguridad', icon: Icons.Lock },
                    { id: 'fingerprint', label: 'Huella digital', icon: Icons.Fingerprint },
                    { id: 'pattern', label: 'Patrón de dibujo', icon: Icons.Grid },
                    { id: 'face', label: 'Reconocimiento facial', icon: Icons.User },
                  ].map(s => (
                    <div 
                      key={s.id} 
                      onClick={() => { setVaultSecurityType(s.id as any); setActiveModal(null); }}
                      className={cn(
                        "p-4 rounded-2xl border flex justify-between items-center cursor-pointer transition-all", 
                        vaultSecurityType === s.id ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <s.icon size={18} className={vaultSecurityType === s.id ? "text-primary" : "text-text-3"} />
                        <span className="font-medium">{s.label}</span>
                      </div>
                      {vaultSecurityType === s.id && <Check size={18} className="text-primary" />}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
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
