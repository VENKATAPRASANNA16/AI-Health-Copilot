import React from 'react';
import { Button } from '@/components/ui/button';

const quickSymptoms = [
  "Headache and dizziness",
  "Persistent cough and sore throat",
  "Stomach pain and nausea",
  "Chest tightness and shortness of breath",
  "Joint pain and stiffness",
  "Fatigue and low energy",
];

export default function QuickSymptoms({ onSelect, disabled }) {
  return (
    <div className="space-y-2">
      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Quick Symptoms</p>
      <div className="flex flex-wrap gap-2">
        {quickSymptoms.map((symptom) => (
          <Button
            key={symptom}
            variant="outline"
            size="sm"
            disabled={disabled}
            onClick={() => onSelect(symptom)}
            className="text-xs rounded-full h-8 hover:bg-primary/5 hover:text-primary hover:border-primary/30 transition-colors"
          >
            {symptom}
          </Button>
        ))}
      </div>
    </div>
  );
}