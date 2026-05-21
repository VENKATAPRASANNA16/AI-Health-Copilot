import React, { useState, useRef, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Activity, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import SymptomInput from '@/components/analyze/SymptomInput';
import QuickSymptoms from '@/components/analyze/QuickSymptoms';
import AnalysisCard from '@/components/analyze/AnalysisCard';

export default function Analyze() {
  const [analyses, setAnalyses] = useState([]);
  const scrollRef = useRef(null);
  const queryClient = useQueryClient();

  const analysisMutation = useMutation({
    mutationFn: async (symptoms) => {
      const result = await base44.integrations.Core.InvokeLLM({
        prompt: `You are an expert medical AI assistant. A patient reports the following symptoms:

"${symptoms}"

Analyze these symptoms thoroughly and provide a structured medical assessment. Consider the following:
- The combination and severity of symptoms
- Common and uncommon conditions that match
- Age-appropriate conditions
- When emergency care should be sought

Provide your analysis in the following JSON format. Be specific, helpful, and accurate. If symptoms suggest something serious, flag it clearly.`,
        response_json_schema: {
          type: "object",
          properties: {
            risk_level: {
              type: "string",
              enum: ["low", "medium", "high", "critical"],
              description: "Overall risk assessment based on symptom severity"
            },
            possible_conditions: {
              type: "array",
              items: { type: "string" },
              description: "List of 3-5 possible conditions that match the symptoms"
            },
            advice: {
              type: "string",
              description: "Detailed health advice and recommended actions (2-3 paragraphs)"
            },
            diet_suggestions: {
              type: "string",
              description: "Specific diet and nutrition recommendations to help with the symptoms"
            },
            precautions: {
              type: "string",
              description: "Step-by-step precautionary measures the patient should take"
            },
            emergency_warning: {
              type: "string",
              description: "Emergency warning if symptoms are serious, or 'None' if not critical"
            }
          }
        },
        add_context_from_internet: true,
      });

      // Save to database
      const consultation = await base44.entities.Consultation.create({
        symptoms,
        risk_level: result.risk_level,
        possible_conditions: result.possible_conditions,
        advice: result.advice,
        diet_suggestions: result.diet_suggestions,
        precautions: result.precautions,
        emergency_warning: result.emergency_warning,
      });

      queryClient.invalidateQueries({ queryKey: ['consultations'] });
      return consultation;
    },
    onSuccess: (data) => {
      setAnalyses(prev => [data, ...prev]);
    },
  });

  useEffect(() => {
    if (scrollRef.current && analyses.length > 0) {
      scrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [analyses]);

  const handleSubmit = (symptoms) => {
    analysisMutation.mutate(symptoms);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-6" ref={scrollRef}>
      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <Activity className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h1 className="text-xl font-display font-bold text-foreground">Symptom Analysis</h1>
            <p className="text-xs text-muted-foreground">Powered by AI · Real-time analysis</p>
          </div>
        </div>
      </div>

      {/* Input */}
      <SymptomInput onSubmit={handleSubmit} isLoading={analysisMutation.isPending} />
      
      {/* Quick Symptoms */}
      <QuickSymptoms onSelect={handleSubmit} disabled={analysisMutation.isPending} />

      {/* Loading indicator */}
      <AnimatePresence>
        {analysisMutation.isPending && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex items-center gap-3 p-5 rounded-2xl bg-card border border-border"
          >
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center animate-pulse-soft">
              <Sparkles className="w-4 h-4 text-primary" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">Analyzing your symptoms...</p>
              <p className="text-xs text-muted-foreground">Consulting medical knowledge base</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Results */}
      <div className="space-y-4">
        <AnimatePresence>
          {analyses.map((consultation) => (
            <AnalysisCard key={consultation.id} consultation={consultation} />
          ))}
        </AnimatePresence>
      </div>

      {/* Empty state */}
      {analyses.length === 0 && !analysisMutation.isPending && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16"
        >
          <div className="w-20 h-20 rounded-3xl bg-muted flex items-center justify-center mx-auto mb-5">
            <Activity className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="text-base font-semibold text-foreground mb-2">Describe your symptoms</h3>
          <p className="text-sm text-muted-foreground max-w-sm mx-auto leading-relaxed">
            Enter your symptoms above and our AI will analyze them to provide personalized health guidance and risk assessment.
          </p>
        </motion.div>
      )}
    </div>
  );
}