import React from 'react';
import { motion } from 'framer-motion';
import { 
  Stethoscope, ShieldCheck, Apple, AlertTriangle, 
  ChevronRight, Clock
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import RiskBadge from '@/components/shared/RiskBadge';
import ReactMarkdown from 'react-markdown';
import { format } from 'date-fns';

function Section({ icon: Icon, title, children, color }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${color}`}>
          <Icon className="w-3.5 h-3.5" />
        </div>
        <h4 className="text-sm font-semibold text-foreground">{title}</h4>
      </div>
      <div className="ml-9 text-sm text-muted-foreground leading-relaxed prose prose-sm max-w-none">
        {children}
      </div>
    </div>
  );
}

export default function AnalysisCard({ consultation }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      <Card className="overflow-hidden border border-border shadow-sm hover:shadow-md transition-shadow">
        {/* Header */}
        <div className="px-6 py-4 bg-muted/30 border-b border-border flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <RiskBadge level={consultation.risk_level} />
            <span className="text-xs text-muted-foreground flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {format(new Date(consultation.created_date), 'MMM d, yyyy · h:mm a')}
            </span>
          </div>
        </div>

        <CardContent className="p-6 space-y-5">
          {/* User Symptoms */}
          <div className="p-4 rounded-xl bg-primary/5 border border-primary/10">
            <p className="text-xs font-medium text-primary mb-1">Your Symptoms</p>
            <p className="text-sm text-foreground">{consultation.symptoms}</p>
          </div>

          {/* Possible Conditions */}
          {consultation.possible_conditions?.length > 0 && (
            <Section icon={Stethoscope} title="Possible Conditions" color="bg-chart-3/10 text-chart-3">
              <div className="flex flex-wrap gap-2">
                {consultation.possible_conditions.map((condition, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-xs font-medium border border-border"
                  >
                    <ChevronRight className="w-3 h-3" />
                    {condition}
                  </span>
                ))}
              </div>
            </Section>
          )}

          <Separator />

          {/* Advice */}
          {consultation.advice && (
            <Section icon={ShieldCheck} title="Health Advice" color="bg-emerald-500/10 text-emerald-600">
              <ReactMarkdown>{consultation.advice}</ReactMarkdown>
            </Section>
          )}

          {/* Diet */}
          {consultation.diet_suggestions && (
            <Section icon={Apple} title="Diet & Nutrition" color="bg-chart-4/10 text-chart-4">
              <ReactMarkdown>{consultation.diet_suggestions}</ReactMarkdown>
            </Section>
          )}

          {/* Precautions */}
          {consultation.precautions && (
            <Section icon={ShieldCheck} title="Precautionary Steps" color="bg-primary/10 text-primary">
              <ReactMarkdown>{consultation.precautions}</ReactMarkdown>
            </Section>
          )}

          {/* Emergency Warning */}
          {consultation.emergency_warning && consultation.emergency_warning !== 'None' && (
            <div className="p-4 rounded-xl bg-destructive/5 border border-destructive/20">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="w-4 h-4 text-destructive" />
                <h4 className="text-sm font-bold text-destructive">Emergency Warning</h4>
              </div>
              <p className="text-sm text-destructive/80 ml-6">{consultation.emergency_warning}</p>
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}