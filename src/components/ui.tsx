import React from 'react';
import { cn } from '@/lib/utils';

export const Card: React.FC<{ className?: string, children: React.ReactNode, onClick?: () => void }> = ({ className, children, onClick }) => {
  return (
    <div onClick={onClick} className={cn("bg-white dark:bg-surface backdrop-blur-md border border-border/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-2xl p-5", onClick && "cursor-pointer hover:border-primary/50 transition-colors", className)}>
      {children}
    </div>
  );
}

export const Badge: React.FC<{ children: React.ReactNode, variant?: 'default' | 'green' | 'amber' | 'red' | 'blue' | 'neutral', className?: string }> = ({ children, variant = 'default', className }) => {
  const variants = {
    default: "bg-surface2 text-text-2 border border-border",
    neutral: "bg-surface2 text-text-2 border border-border",
    green: "bg-green/15 text-green",
    amber: "bg-amber/15 text-amber",
    red: "bg-red/15 text-red",
    blue: "bg-primary/15 text-primary",
  };
  return (
    <span className={cn("text-[11px] font-semibold px-3 py-1.5 rounded-full whitespace-nowrap", variants[variant], className)}>
      {children}
    </span>
  );
}

export const Button: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'ghost' | 'danger' | 'outline' }> = ({ children, variant = 'primary', className, ...props }) => {
  const variants = {
    primary: "bg-primary hover:bg-primary-d text-white shadow-md shadow-primary/20",
    ghost: "bg-white dark:bg-surface border border-border text-text-2 hover:border-primary/50 hover:bg-surface2",
    danger: "bg-red hover:bg-red/90 text-white shadow-md shadow-red/20",
    outline: "bg-transparent border border-border text-text hover:bg-surface2",
  };
  return (
    <button 
      className={cn(
        "w-full rounded-xl py-3.5 px-4 font-semibold text-[15px] transition-all disabled:opacity-50 disabled:cursor-not-allowed",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = ({ className, ...props }) => {
  return (
    <input 
      className={cn("w-full bg-white dark:bg-surface border border-border rounded-xl text-text text-[15px] p-3.5 focus:outline-none focus:border-primary transition-colors", className)}
      {...props}
    />
  );
}

export const AlertBanner: React.FC<{ type: 'danger' | 'warning' | 'success' | 'info', title: string, subtitle: React.ReactNode, icon: React.ReactNode, onClick?: () => void, className?: string }> = ({ type, title, subtitle, icon, onClick, className }) => {
  const styles = {
    danger: "bg-red/5 border-red/20 text-red",
    warning: "bg-amber/5 border-amber/20 text-amber",
    success: "bg-green/5 border-green/20 text-green",
    info: "bg-primary/5 border-primary/20 text-primary",
  };
  return (
    <div onClick={onClick} className={cn("p-4 rounded-2xl border flex items-start gap-3.5 text-[13px] backdrop-blur-sm", onClick && "cursor-pointer hover:bg-white/50 dark:hover:bg-surface/50 transition-colors", styles[type], className)}>
      <div className="shrink-0 mt-0.5">{icon}</div>
      <div>
        <strong className="text-[14px]">{title}</strong><br/>
        <span className="opacity-90">{subtitle}</span>
      </div>
    </div>
  );
}

export const RowItem: React.FC<{ icon: React.ReactNode, iconBg: string, title: string, subtitle: React.ReactNode, rightContent?: React.ReactNode, onClick?: () => void }> = ({ icon, iconBg, title, subtitle, rightContent, onClick }) => {
  return (
    <div onClick={onClick} className={cn("flex items-center gap-4 py-3.5 border-b border-border/60", onClick && "cursor-pointer hover:bg-surface2 transition-colors -mx-2 px-2 rounded-xl")}>
      <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center shrink-0", iconBg)}>
        {icon}
      </div>
      <div className="flex-1">
        <div className="text-[15px] font-medium">{title}</div>
        <div className="text-[13px] text-text-2 mt-0.5">{subtitle}</div>
      </div>
      {rightContent && (
        <div className="text-right text-[13px] text-text-2">
          {rightContent}
        </div>
      )}
    </div>
  );
}