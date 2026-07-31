import React from 'react';
import { RTO_TIMELINE_STAGES } from '../../data/mockData';
import { ShieldCheck, CheckCircle2, Clock, AlertCircle, Award } from 'lucide-react';
import { Badge } from '../common/Badge';

export const RTOTracker = () => {
  return (
    <div className="space-y-8 animate-fade-in">
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Badge variant="amber font-bold">RTO Transport Authority Status</Badge>
          <h2 className="text-2xl font-extrabold text-slate-900 mt-1">Driving License Application Tracker</h2>
          <p className="text-xs text-slate-500 mt-1">Application No: <strong>RTO-MH12-2026-88192</strong></p>
        </div>

        <div className="bg-emerald-50 px-4 py-2.5 rounded-2xl border border-emerald-200 text-xs font-extrabold text-emerald-800 flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-emerald-600" />
          <span>Stage 3 of 5: Practical Test Reserved</span>
        </div>
      </div>

      {/* Visual Vertical Timeline */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
        <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-4">Government Process Timeline</h3>

        <div className="relative pl-6 space-y-8 before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
          {RTO_TIMELINE_STAGES.map((stage) => {
            const isCompleted = stage.status === 'completed';
            const isCurrent = stage.status === 'current';

            return (
              <div key={stage.id} className="relative flex items-start gap-4">
                <div className={`absolute -left-6 top-0 w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs shadow-sm ${
                  isCompleted 
                    ? 'bg-emerald-500 text-white ring-4 ring-emerald-50' 
                    : isCurrent 
                    ? 'bg-brand-600 text-white ring-4 ring-brand-100 animate-pulse' 
                    : 'bg-slate-200 text-slate-500'
                }`}>
                  {isCompleted ? '✓' : stage.id}
                </div>

                <div className={`flex-1 p-5 rounded-2xl border transition-all ${
                  isCurrent 
                    ? 'border-brand-500 bg-brand-50/40 ring-1 ring-brand-400/30' 
                    : 'border-slate-200 bg-slate-50/50'
                }`}>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h4 className="text-base font-bold text-slate-900">{stage.title}</h4>
                    <span className="text-xs font-semibold text-slate-400">{stage.date}</span>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">{stage.note}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
