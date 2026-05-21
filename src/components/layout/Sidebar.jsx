import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Activity, MessageSquare, History, LayoutDashboard, 
  Heart, Menu, X, Shield
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const navItems = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/analyze', label: 'Symptom Analysis', icon: MessageSquare },
  { path: '/history', label: 'History', icon: History },
];

export default function Sidebar({ open, onToggle }) {
  const location = useLocation();

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div 
          className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 lg:hidden"
          onClick={onToggle}
        />
      )}

      {/* Sidebar */}
      <aside className={cn(
        "fixed top-0 left-0 z-50 h-full w-72 bg-card border-r border-border flex flex-col transition-transform duration-300 ease-out",
        "lg:translate-x-0 lg:static lg:z-auto",
        open ? "translate-x-0" : "-translate-x-full"
      )}>
        {/* Logo */}
        <div className="px-6 py-6 border-b border-border">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Activity className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h1 className="font-display font-bold text-base text-foreground leading-tight">
                  AI Health
                </h1>
                <p className="text-[11px] text-muted-foreground font-medium tracking-wide uppercase">
                  Copilot
                </p>
              </div>
            </Link>
            <Button variant="ghost" size="icon" className="lg:hidden" onClick={onToggle}>
              <X className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          {navItems.map(({ path, label, icon: Icon }) => {
            const isActive = location.pathname === path;
            return (
              <Link
                key={path}
                to={path}
                onClick={() => window.innerWidth < 1024 && onToggle?.()}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                )}
              >
                <Icon className="w-[18px] h-[18px]" />
                {label}
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 mx-3 mb-4 rounded-xl bg-accent/50 border border-border">
          <div className="flex items-start gap-3">
            <Shield className="w-5 h-5 text-primary mt-0.5 shrink-0" />
            <div>
              <p className="text-xs font-semibold text-foreground">Medical Disclaimer</p>
              <p className="text-[11px] text-muted-foreground mt-1 leading-relaxed">
                This tool provides general information only. Always consult a healthcare professional.
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}