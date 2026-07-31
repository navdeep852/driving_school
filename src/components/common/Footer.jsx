import React from 'react';
import { Car, Shield, Phone, Mail, MapPin, Award, CheckCircle, Smartphone } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const Footer = () => {
  const { setActivePortal, setActiveStudentTab } = useApp();

  return (
    <footer className="bg-slate-950 text-slate-400 text-sm border-t border-slate-800">
      {/* Top Value Banner */}
      <div className="border-b border-slate-800/80 bg-slate-900/60 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6 text-slate-300">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-600/20 border border-brand-500/30 flex items-center justify-center text-brand-400">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-white uppercase">100% Dual-Control Cars</p>
              <p className="text-xs text-slate-400">Instructor override pedal safety</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-white uppercase">99.4% First-Try Pass Rate</p>
              <p className="text-xs text-slate-400">Official RTO test track practice</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <CheckCircle className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-white uppercase">Doorstep Pickup</p>
              <p className="text-xs text-slate-400">Home, office or college pickup</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-purple-400">
              <Smartphone className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-white uppercase">Live Progress App</p>
              <p className="text-xs text-slate-400">Track skills & schedules online</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-5 gap-8">
        {/* Brand Col */}
        <div className="md:col-span-2 space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-600 to-emerald-500 flex items-center justify-center text-white">
              <Car className="w-5 h-5" />
            </div>
            <span className="text-xl font-extrabold text-white tracking-tight">Drive<span className="text-brand-500">Pulse</span></span>
          </div>
          <p className="text-xs leading-relaxed text-slate-400 max-w-sm">
            DrivePulse is an award-winning driving school management platform empowering students to master driving, schedule 1-on-1 practical lessons, track live skill matrices, and obtain government driving licenses effortlessly.
          </p>
          <div className="flex items-center gap-3 pt-2 text-xs font-medium text-slate-300">
            <div className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-brand-400" />
              <span>4 Metropolitan Branches</span>
            </div>
            <span>•</span>
            <div className="flex items-center gap-1">
              <Phone className="w-3.5 h-3.5 text-emerald-400" />
              <span>+1 (800) DRIVE-NOW</span>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Driving Courses</h4>
          <ul className="space-y-2 text-xs">
            <li><a href="#courses" className="hover:text-white transition-colors">Beginner Complete Mastery</a></li>
            <li><a href="#courses" className="hover:text-white transition-colors">Women-Only Safe Program</a></li>
            <li><a href="#courses" className="hover:text-white transition-colors">Automatic Specialist</a></li>
            <li><a href="#courses" className="hover:text-white transition-colors">Highway & Defensive Driving</a></li>
            <li><a href="#courses" className="hover:text-white transition-colors">Confidence Refresher</a></li>
          </ul>
        </div>

        {/* Portals */}
        <div>
          <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Live Platform</h4>
          <ul className="space-y-2 text-xs">
            <li><button onClick={() => { setActivePortal('student'); setActiveStudentTab('dashboard'); }} className="hover:text-white transition-colors">Student Dashboard</button></li>
            <li><button onClick={() => { setActivePortal('student'); setActiveStudentTab('booking'); }} className="hover:text-white transition-colors">Book Lesson Slot</button></li>
            <li><button onClick={() => { setActivePortal('student'); setActiveStudentTab('rto'); }} className="hover:text-white transition-colors">RTO License Tracker</button></li>
            <li><button onClick={() => { setActivePortal('instructor'); }} className="hover:text-white transition-colors">Instructor Portal</button></li>
            <li><button onClick={() => { setActivePortal('admin'); }} className="hover:text-white transition-colors">Admin Dashboard</button></li>
          </ul>
        </div>

        {/* Contact & Legal */}
        <div>
          <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">RTO & Compliance</h4>
          <ul className="space-y-2 text-xs">
            <li><a href="#rto-services" className="hover:text-white transition-colors">Form 1A Medical Guide</a></li>
            <li><a href="#rto-services" className="hover:text-white transition-colors">Learning License Quiz</a></li>
            <li><a href="#rto-services" className="hover:text-white transition-colors">RTO Track Rules</a></li>
            <li><a href="#faqs" className="hover:text-white transition-colors">Refund & Cancellation</a></li>
            <li><a href="#faqs" className="hover:text-white transition-colors">Privacy Policy</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-900 bg-slate-950 py-6 px-4 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>© 2026 DrivePulse Technologies Inc. All rights reserved.</p>
          <div className="flex items-center gap-4 text-slate-400">
            <span>Terms of Service</span>
            <span>•</span>
            <span>Security & SSL</span>
            <span>•</span>
            <span>RTO Official Accreditation #DL-2026-88</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
