import React from 'react';
import { useApp } from '../../context/AppContext';
import { ShieldCheck, Star, Award, ChevronRight, Calendar, Users, CheckCircle2 } from 'lucide-react';
import { QuickBookingWidget } from './QuickBookingWidget';

export const HeroSection = () => {
  const { setActivePortal, setActiveStudentTab } = useApp();

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-900 via-brand-900 to-slate-900 text-white pt-12 pb-20 lg:pt-16 lg:pb-28">
      {/* Background Subtle Grid & Glow */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-brand-600/20 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Hero Text Column */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Top Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md text-xs font-semibold text-brand-200">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>RTO Government Accredited #1 Driving Academy</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15] text-white">
              Learn Driving with <span className="bg-gradient-to-r from-brand-300 via-brand-200 to-emerald-400 bg-clip-text text-transparent">Certified Professionals</span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg text-slate-300 max-w-2xl font-normal leading-relaxed mx-auto lg:mx-0">
              Book lessons online, choose your preferred instructor & dual-control car, track your progress live, and get your driver’s license with zero hassle.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={() => { setActivePortal('student'); setActiveStudentTab('booking'); }}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-brand-500 via-brand-600 to-emerald-600 hover:from-brand-600 hover:to-emerald-700 text-white font-bold text-base shadow-xl shadow-brand-600/30 flex items-center justify-center gap-2 transition-all transform hover:-translate-y-0.5"
              >
                <span>Book Your First Lesson</span>
                <ChevronRight className="w-5 h-5" />
              </button>

              <a
                href="#courses"
                className="w-full sm:w-auto px-7 py-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-base transition-colors flex items-center justify-center gap-2 backdrop-blur-md"
              >
                <span>View All Courses</span>
              </a>
            </div>

            {/* Trust Metrics */}
            <div className="pt-6 border-t border-slate-800/80 grid grid-cols-3 gap-4 text-left">
              <div>
                <div className="flex items-center gap-1 text-emerald-400 font-extrabold text-2xl">
                  <span>14,500+</span>
                </div>
                <p className="text-xs text-slate-400">Students Trained</p>
              </div>

              <div>
                <div className="flex items-center gap-1 text-amber-400 font-extrabold text-2xl">
                  <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                  <span>4.96/5</span>
                </div>
                <p className="text-xs text-slate-400">Google Rating (2.8k+)</p>
              </div>

              <div>
                <div className="flex items-center gap-1 text-brand-300 font-extrabold text-2xl">
                  <span>99.4%</span>
                </div>
                <p className="text-xs text-slate-400">RTO Test Pass Rate</p>
              </div>
            </div>
          </div>

          {/* Right Column: Quick Booking Calculator Widget */}
          <div className="lg:col-span-5">
            <QuickBookingWidget />
          </div>
        </div>
      </div>
    </section>
  );
};
