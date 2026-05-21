import React from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Activity, MessageSquare, AlertTriangle, TrendingUp, ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import StatCard from '@/components/dashboard/StatCard';
import RecentConsultations from '@/components/dashboard/RecentConsultations';
import { motion } from 'framer-motion';

export default function Dashboard() {
  const { data: consultations = [], isLoading } = useQuery({
    queryKey: ['consultations'],
    queryFn: () => base44.entities.Consultation.list('-created_date', 50),
  });

  const stats = React.useMemo(() => {
    const total = consultations.length;
    const highRisk = consultations.filter(c => c.risk_level === 'high' || c.risk_level === 'critical').length;
    const thisWeek = consultations.filter(c => {
      const d = new Date(c.created_date);
      const now = new Date();
      const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      return d >= weekAgo;
    }).length;

    return { total, highRisk, thisWeek };
  }, [consultations]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary/90 to-primary p-8 sm:p-10 text-primary-foreground"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/4" />
        
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-5 h-5" />
            <span className="text-sm font-medium opacity-90">AI-Powered Health Analysis</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-display font-bold mb-3">
            Welcome to AI Health Copilot
          </h1>
          <p className="text-sm sm:text-base opacity-80 max-w-lg mb-6 leading-relaxed">
            Get instant AI-powered symptom analysis, personalized health advice, and risk assessments — all in real time.
          </p>
          <Link to="/analyze">
            <Button size="lg" variant="secondary" className="rounded-full px-8 font-semibold shadow-lg">
              Start Analysis
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </motion.div>

      {/* Stats */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[1,2,3].map(i => (
            <Skeleton key={i} className="h-28 rounded-xl" />
          ))}
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.5 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4"
        >
          <StatCard
            icon={MessageSquare}
            label="Total Analyses"
            value={stats.total}
            color="bg-primary/10 text-primary"
            sublabel="All time consultations"
          />
          <StatCard
            icon={TrendingUp}
            label="This Week"
            value={stats.thisWeek}
            color="bg-chart-2/10 text-chart-2"
            sublabel="Analyses in last 7 days"
          />
          <StatCard
            icon={AlertTriangle}
            label="High Risk"
            value={stats.highRisk}
            color="bg-destructive/10 text-destructive"
            sublabel="Flagged consultations"
          />
        </motion.div>
      )}

      {/* Recent */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        <RecentConsultations consultations={consultations} />
      </motion.div>
    </div>
  );
}