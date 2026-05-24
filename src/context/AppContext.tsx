import React, { createContext, useContext, useState } from 'react';

export type FineStatus = 'unpaid' | 'paid';

export interface Fine {
  id: string;
  plate: string;
  amount: number;
  status: FineStatus;
  source: string;
  dueDate: string;
}

export interface Document {
  id: string;
  type: string;
  title: string;
  number: string;
  expiresInDays: number;
  expiryDate: string;
}

export interface User {
  id: string;
  name: string;
  baseScore: number;
  type: 'empleado' | 'freelancer' | 'familia';
  municipio?: string;
}

export interface NavItem {
  id: string;
  label: string;
  iconName: string;
}

export type SecurityType = 'none' | 'password' | 'fingerprint' | 'pattern' | 'face';

interface AppState {
  user: User;
  familyMembers: User[];
  activeProfileId: string;
  setActiveProfileId: (id: string) => void;
  updateUser: (data: Partial<User>) => void;
  fines: Fine[];
  documents: Document[];
  payFine: (id: string) => void;
  getScore: () => number;
  navItems: NavItem[];
  setNavItems: (items: NavItem[]) => void;
  vaultSecurityType: SecurityType;
  setVaultSecurityType: (type: SecurityType) => void;
  isVaultUnlocked: boolean;
  setVaultUnlocked: (unlocked: boolean) => void;
}

const AppContext = createContext<AppState | undefined>(undefined);

export const AppProvider: React.FC<{children: React.ReactNode}> = ({ children }) => {
  const [familyMembers, setFamilyMembers] = useState<User[]>([
    { id: 'u1', name: 'Raúl', baseScore: 100, type: 'empleado', municipio: 'Guatemala Ciudad' },
    { id: 'u2', name: 'María', baseScore: 100, type: 'freelancer', municipio: 'Mixco' },
    { id: 'u3', name: 'Carlos', baseScore: 100, type: 'familia', municipio: 'Guatemala Ciudad' },
  ]);
  
  const [activeProfileId, setActiveProfileId] = useState('u1');

  const [navItems, setNavItems] = useState<NavItem[]>([
    { id: 'home', label: 'Inicio', iconName: 'Home' },
    { id: 'documents', label: 'Docs', iconName: 'FileText' },
    { id: 'fines', label: 'Multas', iconName: 'AlertTriangle' },
    { id: 'calculators', label: 'Calcular', iconName: 'Calculator' },
    { id: 'settings', label: 'Config', iconName: 'Settings' },
  ]);
  
  const [fines, setFines] = useState<Fine[]>([
    { 
      id: 'f1', 
      plate: 'ABC-123', 
      amount: 350, 
      status: 'unpaid', 
      source: 'PMT', 
      dueDate: '2026-04-20' 
    }
  ]);
  
  const [documents] = useState<Document[]>([
    { 
      id: 'd1', 
      type: 'DPI', 
      title: 'Documento Personal de Identificación', 
      number: '2345 67890 1011', 
      expiresInDays: 12, 
      expiryDate: '2026-04-14' 
    },
    { 
      id: 'd2', 
      type: 'Pasaporte', 
      title: 'Pasaporte guatemalteco', 
      number: 'GT-1234567', 
      expiresInDays: 270, 
      expiryDate: '2027-01-03' 
    }
  ]);

  const payFine = (id: string) => {
    setFines(prev => prev.map(f => f.id === id ? { ...f, status: 'paid' } : f));
  };

  const updateUser = (data: Partial<User>) => {
    setFamilyMembers(prev => prev.map(m => m.id === activeProfileId ? { ...m, ...data } : m));
  };

  const activeUser = familyMembers.find(m => m.id === activeProfileId) || familyMembers[0];

  const getScore = () => {
    let score = activeUser.baseScore;
    const unpaidFines = fines.filter(f => f.status === 'unpaid').length;
    // Deduct 13 points per unpaid fine (100 - 13 = 87)
    score -= (unpaidFines * 13); 
    return score;
  };

  const [isVaultUnlocked, setVaultUnlocked] = useState(false);
  const [vaultSecurityType, setVaultSecurityType] = useState<SecurityType>('none');

  return (
    <AppContext.Provider value={{ 
      user: activeUser, 
      familyMembers,
      activeProfileId,
      setActiveProfileId,
      updateUser,
      fines, 
      documents, 
      payFine, 
      getScore,
      navItems,
      setNavItems,
      vaultSecurityType,
      setVaultSecurityType,
      isVaultUnlocked,
      setVaultUnlocked
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within AppProvider');
  return context;
};
