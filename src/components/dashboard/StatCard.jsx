import React from 'react';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

export default function StatCard({ icon: Icon, label, value, color, sublabel }) {
  return (
    <Card className="p-5 border border-border hover:shadow-md transition-all duration-200">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{label}</p>
          <p className="text-2xl font-bold font-display text-foreground mt-1">{value}</p>
          {sublabel && (
            <p className="text-[11px] text-muted-foreground mt-1">{sublabel}</p>
          )}
        </div>
        <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", color)}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
    </Card>
  );
}