import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Clock, MessageSquare } from 'lucide-react';
import RiskBadge from '@/components/shared/RiskBadge';
import { format } from 'date-fns';

export default function RecentConsultations({ consultations }) {
  if (!consultations?.length) {
    return (
      <Card className="border border-border">
        <CardContent className="py-12 text-center">
          <div className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-4">
            <MessageSquare className="w-6 h-6 text-muted-foreground" />
          </div>
          <h3 className="text-sm font-semibold text-foreground mb-1">No consultations yet</h3>
          <p className="text-xs text-muted-foreground mb-4">Start your first symptom analysis</p>
          <Link to="/analyze">
            <Button size="sm" className="rounded-full px-6">
              Analyze Symptoms
              <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
            </Button>
          </Link>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border border-border">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base font-display">Recent Consultations</CardTitle>
          <Link to="/history">
            <Button variant="ghost" size="sm" className="text-xs text-muted-foreground hover:text-primary">
              View All <ArrowRight className="w-3 h-3 ml-1" />
            </Button>
          </Link>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {consultations.slice(0, 5).map((c) => (
          <div
            key={c.id}
            className="flex items-start gap-3 p-3 rounded-xl hover:bg-muted/50 transition-colors"
          >
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">{c.symptoms}</p>
              <div className="flex items-center gap-3 mt-1.5">
                <RiskBadge level={c.risk_level} size="sm" />
                <span className="text-[11px] text-muted-foreground flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {format(new Date(c.created_date), 'MMM d, h:mm a')}
                </span>
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}