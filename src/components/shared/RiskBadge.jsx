import React from 'react';
import { AlertTriangle, CheckCircle, AlertCircle, ShieldAlert } from 'lucide-react';
import { cn } from '@/lib/utils';

const riskConfig = {
  low: {
    label: 'Low Risk',
    icon: CheckCircle,
    bg: 'bg-emerald-500/10',
    text: 'text-emerald-600',
    border: 'border-emerald-200',
  },
  medium: {
    label: 'Medium Risk',
    icon: AlertCircle,
    bg: 'bg-amber-500/10',
    text: 'text-amber-600',
    border: 'border-amber-200',
  },
  high: {
    label: 'High Risk',
    icon: AlertTriangle,
    bg: 'bg-red-500/10',
    text: 'text-red-600',
    border: 'border-red-200',
  },
  critical: {
    label: 'Critical',
    icon: ShieldAlert,
    bg: 'bg-rose-500/10',
    text: 'text-rose-600',
    border: 'border-rose-200',
  },
};

export default function RiskBadge({ level, size = 'md' }) {
  const config = riskConfig[level] || riskConfig.low;
  const Icon = config.icon;

  return (
    <span className={cn(
      "inline-flex items-center gap-1.5 font-semibold rounded-full border",
      config.bg, config.text, config.border,
      size === 'sm' ? 'px-2.5 py-0.5 text-[11px]' : 'px-3.5 py-1.5 text-xs'
    )}>
      <Icon className={size === 'sm' ? 'w-3 h-3' : 'w-3.5 h-3.5'} />
      {config.label}
    </span>
  );
}