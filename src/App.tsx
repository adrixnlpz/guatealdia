import React, { useState, useEffect } from 'react';
import * as Icons from 'lucide-react';
import { cn } from '@/lib/utils';
import { AppProvider, useAppContext } from '@/context/AppContext';
import Home from '@/screens/Home';
import Documents from '@/screens/Documents';
import Fines from '@/screens/Fines';
import Auth from '@/screens/Auth';
import Vehicles from '@/screens/Vehicles';
import Tax from '@/screens/Tax';
import Calculators from '@/screens/Calculators';
import Forecast from '@/screens/Forecast';
import Tramites from '@/screens/Tramites';
import Vault from '@/screens/Vault';
import Settings from '@/screens/Settings';
import Reportes from '@/screens/Reportes';

function AppLayout() {
  const { user, navItems } = useAppContext();
  const [activeScreen, setActiveScreen] = useState('home');

  const getIcon = (name: string) => {
    const Icon = (Icons as any)[name] || Icons.HelpCircle;
    return Icon;
  };

  const renderScreen = () => {
    switch (activeScreen) {
      case 'home': return <Home navigate={setActiveScreen} />;
      case 'auth': return <Auth navigate={setActiveScreen} />;
      case 'documents': return <Documents navigate={setActiveScreen} />;
      case 'vehicles': return <Vehicles navigate={setActiveScreen} />;
      case 'fines': return <Fines navigate={setActiveScreen} />;
      case 'tax': return <Tax />;
      case 'calculators': return <Calculators />;
      case 'forecast': return <Forecast />;
      case 'tramites': return <Tramites />;
      case 'vault': return <Vault />;
      case 'reportes': return <Reportes />;
      case 'settings': return <Settings />;
      default: return <Home navigate={setActiveScreen} />;
    }
  };

  return (
    <div className="min-h-screen bg-bg text-text flex font-sans transition-colors duration-300">
      
      {/* Desktop/Tablet Sidebar */}
      <aside className="hidden md:flex flex-col w-64 lg:w-72 border-r border-border/60 bg-white/50 dark:bg-black/20 backdrop-blur-md p-6 sticky top-0 h-screen overflow-y-auto transition-colors duration-300">
        <div className="text-2xl font-sans font-extrabold tracking-tighter text-primary mb-10 flex items-center gap-3 px-2">
          <div className="w-8 h-8 rounded-xl bg-primary text-white flex items-center justify-center font-sans text-lg shadow-sm">G</div>
          GuateAlDía
        </div>
        
        <nav className="flex flex-col gap-2 flex-1">
          {navItems.map(item => {
            const Icon = getIcon(item.iconName);
            const isActive = activeScreen === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveScreen(item.id)}
                className={cn(
                  "flex items-center gap-3 px-4 py-3.5 rounded-2xl font-bold transition-all text-[15px]",
                  isActive 
                    ? "bg-primary text-white shadow-md shadow-primary/20" 
                    : "text-text-2 hover:bg-white/60 dark:hover:bg-white/10 hover:text-text"
                )}
              >
                <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
        
        <div className="mt-auto pt-6 border-t border-border/60">
          <div 
            className="flex items-center gap-3 px-2 cursor-pointer hover:opacity-80 transition-opacity" 
            onClick={() => setActiveScreen('settings')}
          >
             <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold">
               {user.name.charAt(0)}
             </div>
             <div className="flex-1 overflow-hidden">
               <div className="text-sm font-bold truncate">{user.name}</div>
               <div className="text-[11px] text-text-3 truncate">Mi Perfil</div>
             </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-h-screen relative overflow-x-hidden">
        <main className="flex-1 w-full max-w-4xl mx-auto md:pt-6">
          {renderScreen()}
        </main>

        {/* Bottom Navigation (Mobile Only) */}
        <nav
          className="md:hidden fixed bottom-0 left-0 right-0 bg-white/80 dark:bg-black/80 backdrop-blur-lg border-t border-border/60 flex px-2 pb-2 pt-3 z-50 shadow-[0_-10px_40px_rgb(0,0,0,0.03)] transition-colors duration-300"
          style={{ paddingBottom: 'max(0.5rem, env(safe-area-inset-bottom, 0px))' }}
        >
          {navItems.map(item => {
            const Icon = getIcon(item.iconName);
            const isActive = activeScreen === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveScreen(item.id)}
                className={cn(
                  "flex-1 flex flex-col items-center gap-1.5 text-[10px] font-medium transition-all",
                  isActive ? "text-primary -translate-y-1" : "text-text-3 hover:text-text-2"
                )}
              >
                <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppLayout />
    </AppProvider>
  );
}
