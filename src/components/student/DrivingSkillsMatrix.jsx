import React from 'react';
import { SKILLS_CHECKLIST } from '../../data/mockData';
import { Award, CheckCircle2, AlertCircle, Clock, TrendingUp } from 'lucide-react';
import { Badge } from '../common/Badge';

export const DrivingSkillsMatrix = () => {
  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
        <div>
          <Badge variant="blue">Real-Time Evaluation</Badge>
          <h2 className="text-2xl font-extrabold text-slate-900 mt-1">Driving Skill Matrix & Radar</h2>
          <p className="text-xs text-slate-500 mt-1">Evaluated by Capt. Rajesh Sharma after each practical session</p>
        </div>

        <div className="flex items-center gap-3 bg-emerald-50 px-4 py-3 rounded-2xl border border-emerald-200">
          <TrendingUp className="w-6 h-6 text-emerald-600" />
          <div>
            <p className="text-[10px] uppercase font-bold text-emerald-700">Overall Rating</p>
            <p className="text-xl font-extrabold text-emerald-700">88% (Proficient)</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {SKILLS_CHECKLIST.map(skill => {
          let badgeVariant = 'gray';
          if (skill.status === 'Mastered') badgeVariant = 'green';
          if (skill.status === 'In Progress') badgeVariant = 'amber';

          return (
            <div key={skill.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{skill.category}</span>
                <Badge variant={badgeVariant}>{skill.status}</Badge>
              </div>

              <h4 className="text-sm font-bold text-slate-900">{skill.name}</h4>

              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-slate-500">Competency Level:</span>
                  <span className={skill.score >= 90 ? 'text-emerald-600 font-extrabold' : 'text-slate-800'}>{skill.score}%</span>
                </div>

                <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      skill.score >= 90 ? 'bg-emerald-500' : skill.score >= 75 ? 'bg-amber-500' : 'bg-slate-400'
                    }`}
                    style={{ width: `${skill.score}%` }}
                  ></div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
