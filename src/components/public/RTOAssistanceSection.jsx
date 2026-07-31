import React from 'react';
import { ShieldCheck, FileCheck, CalendarCheck, HelpCircle, CheckCircle2, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Badge } from '../common/Badge';

export const RTOAssistanceSection = () => {
  const { setActivePortal, setActiveStudentTab } = useApp();

  const checklist = [
    { title: 'Form 1A Medical Certificate', desc: 'Certified doctor signature setup for vision & physical fitness.' },
    { title: 'Proof of Age & Identity', desc: 'Aadhaar Card, Passport, PAN Card, or Birth Certificate upload.' },
    { title: 'Address Proof', desc: 'Utility bill, passport, or rent agreement verification.' },
    { title: 'Learner License Slot Booking', desc: 'Automatic scheduling of online RTO traffic rule exam.' },
    { title: 'Permanent DL Track Slot', desc: 'Guaranteed RTO test slot reservation upon course completion.' }
  ];

  return (
    <section id="rto-services" className="py-20 bg-slate-900 text-white border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <Badge variant="amber">Government RTO Desk</Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Zero Paperwork Hassle. <br />
              <span className="text-brand-400">We Handle 100% of RTO Formalities.</span>
            </h2>
            <p className="text-base text-slate-300 leading-relaxed">
              Navigating government transport office forms, appointments, and medical certificates can be confusing. DrivePulse automates your entire RTO license pipeline digitally.
            </p>

            <div className="space-y-4">
              {checklist.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3 bg-slate-800/60 p-4 rounded-xl border border-slate-700/80">
                  <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">{item.title}</h4>
                    <p className="text-xs text-slate-400">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => { setActivePortal('student'); setActiveStudentTab('rto'); }}
              className="px-6 py-3.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm shadow-lg flex items-center gap-2 transition-all"
            >
              <span>Track Your RTO Application Live</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Right Visual Card */}
          <div className="lg:col-span-6">
            <div className="bg-slate-800 rounded-3xl p-8 border border-slate-700 shadow-2xl relative">
              <div className="flex items-center justify-between border-b border-slate-700 pb-6 mb-6">
                <div>
                  <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest">Official Smart Card</span>
                  <h3 className="text-xl font-extrabold text-white mt-1">Driving License Pipeline</h3>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30">
                  <ShieldCheck className="w-6 h-6" />
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-emerald-500 text-white font-bold flex items-center justify-center text-sm shadow-md">✓</div>
                  <div className="flex-1 bg-slate-900/80 p-3 rounded-xl border border-slate-700">
                    <p className="text-xs font-bold text-white">Form 1A & KYC Verified</p>
                    <p className="text-[11px] text-emerald-400">Approved by RTO Registrar</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-emerald-500 text-white font-bold flex items-center justify-center text-sm shadow-md">✓</div>
                  <div className="flex-1 bg-slate-900/80 p-3 rounded-xl border border-slate-700">
                    <p className="text-xs font-bold text-white">Learning License Issued</p>
                    <p className="text-[11px] text-emerald-400">LL No: LL-2026-987410</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-brand-600 text-white font-bold flex items-center justify-center text-sm shadow-md animate-pulse">3</div>
                  <div className="flex-1 bg-slate-900 p-3 rounded-xl border border-brand-500/50 ring-1 ring-brand-500/30">
                    <p className="text-xs font-bold text-white">Practical RTO Track Test Reserved</p>
                    <p className="text-[11px] text-brand-300">Aug 15, 2026 • Dual-Control Car Assigned</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
