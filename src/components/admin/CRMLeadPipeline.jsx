import React from 'react';
import { MOCK_LEADS_CRM } from '../../data/mockData';
import { useApp } from '../../context/AppContext';
import { User, Phone, Mail, ArrowRight, Plus, Sparkles } from 'lucide-react';
import { Badge } from '../common/Badge';

export const CRMLeadPipeline = () => {
  const { addToast } = useApp();

  const stages = ['Inquiry', 'Trial Booked', 'Follow Up Needed', 'Enrolled'];

  return (
    <div className="space-y-6 animate-fade-in max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Badge variant="blue font-bold">Sales & Inquiry CRM</Badge>
          <h2 className="text-2xl font-extrabold text-slate-900 mt-1">Lead Pipeline & Trial Conversion</h2>
          <p className="text-xs text-slate-500 mt-1">Track incoming website inquiries, trial class requests, and student enrollments.</p>
        </div>

        <button
          onClick={() => addToast('Opening New Lead Form...', 'info')}
          className="px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs flex items-center gap-1.5 transition-colors shadow-md"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Lead</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {stages.map(stage => {
          const leadsInStage = MOCK_LEADS_CRM.filter(l => l.stage === stage);

          return (
            <div key={stage} className="bg-slate-50 p-4 rounded-3xl border border-slate-200 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">{stage}</h4>
                <span className="text-xs font-extrabold text-brand-600 bg-white px-2 py-0.5 rounded border border-slate-200">
                  {leadsInStage.length}
                </span>
              </div>

              <div className="space-y-3">
                {leadsInStage.map(lead => (
                  <div key={lead.id} className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-2">
                    <div className="flex items-center justify-between">
                      <h5 className="text-sm font-bold text-slate-900">{lead.name}</h5>
                      <span className="text-xs font-extrabold text-emerald-600">{lead.value}</span>
                    </div>

                    <p className="text-xs text-slate-500 font-semibold">{lead.course}</p>

                    <div className="p-2 bg-slate-50 rounded-xl text-[11px] text-slate-600 font-mono">
                      {lead.phone} • {lead.source}
                    </div>

                    <p className="text-[11px] text-slate-500 italic">"{lead.notes}"</p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
