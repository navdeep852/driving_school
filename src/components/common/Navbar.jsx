import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Car, Shield, GraduationCap, LayoutDashboard, UserCheck, Calendar, FileText, 
  CreditCard, BookOpen, Bell, PhoneCall, ChevronRight, Menu, X, ArrowUpRight
} from 'lucide-react';

export const Navbar = () => {
  const { 
    activePortal, 
    setActivePortal, 
    activeStudentTab, 
    setActiveStudentTab,
    activeAdminTab,
    setActiveAdminTab,
    activeInstructorTab,
    setActiveInstructorTab,
    setIsAuthModalOpen,
    setAuthMode,
    studentProfile
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm">
      {/* Role / Portal Switcher Top Banner */}
      <div className="bg-slate-900 text-slate-200 px-4 py-2 text-xs font-medium border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            <span className="text-slate-300">Live Demo Environment — Switch Portal Mode:</span>
          </div>

          <div className="flex items-center gap-1.5 bg-slate-800/80 p-1 rounded-lg border border-slate-700">
            <button
              onClick={() => { setActivePortal('public'); setMobileMenuOpen(false); }}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md transition-all ${
                activePortal === 'public'
                  ? 'bg-brand-600 text-white font-semibold shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              <Car className="w-3.5 h-3.5" />
              <span>Public Website</span>
            </button>

            <button
              onClick={() => { setActivePortal('student'); setMobileMenuOpen(false); }}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md transition-all ${
                activePortal === 'student'
                  ? 'bg-brand-600 text-white font-semibold shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Student Portal</span>
            </button>

            <button
              onClick={() => { setActivePortal('instructor'); setMobileMenuOpen(false); }}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md transition-all ${
                activePortal === 'instructor'
                  ? 'bg-brand-600 text-white font-semibold shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>Instructor Portal</span>
            </button>

            <button
              onClick={() => { setActivePortal('admin'); setMobileMenuOpen(false); }}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md transition-all ${
                activePortal === 'admin'
                  ? 'bg-brand-600 text-white font-semibold shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              <Shield className="w-3.5 h-3.5" />
              <span>Admin Dashboard</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActivePortal('public')}>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-700 via-brand-600 to-emerald-500 flex items-center justify-center text-white shadow-md shadow-brand-600/20">
            <Car className="w-6 h-6 stroke-[2.2]" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xl font-extrabold tracking-tight text-slate-900 font-sans">Drive<span className="text-brand-600">Pulse</span></span>
              <span className="text-[10px] font-bold tracking-wider px-1.5 py-0.5 rounded bg-brand-50 text-brand-700 uppercase border border-brand-200">PRO</span>
            </div>
            <p className="text-[10px] text-slate-500 font-medium hidden sm:block">Driving School & RTO Management</p>
          </div>
        </div>

        {/* Portal-Specific Navigation Tabs */}
        {activePortal === 'public' && (
          <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold text-slate-600">
            <a href="#courses" className="hover:text-brand-600 transition-colors">Courses</a>
            <a href="#instructors" className="hover:text-brand-600 transition-colors">Instructors</a>
            <a href="#fleet" className="hover:text-brand-600 transition-colors">Fleet</a>
            <a href="#rto-services" className="hover:text-brand-600 transition-colors">RTO Assistance</a>
            <a href="#testimonials" className="hover:text-brand-600 transition-colors">Reviews</a>
            <a href="#faqs" className="hover:text-brand-600 transition-colors">FAQs</a>
          </nav>
        )}

        {activePortal === 'student' && (
          <nav className="hidden md:flex items-center gap-1 bg-slate-100/80 p-1 rounded-xl border border-slate-200/80 text-xs font-semibold">
            <button
              onClick={() => setActiveStudentTab('dashboard')}
              className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all ${
                activeStudentTab === 'dashboard' ? 'bg-white text-brand-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              <span>Dashboard</span>
            </button>
            <button
              onClick={() => setActiveStudentTab('booking')}
              className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all ${
                activeStudentTab === 'booking' ? 'bg-white text-brand-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book Lessons</span>
            </button>
            <button
              onClick={() => setActiveStudentTab('skills')}
              className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all ${
                activeStudentTab === 'skills' ? 'bg-white text-brand-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Skills Matrix</span>
            </button>
            <button
              onClick={() => setActiveStudentTab('documents')}
              className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all ${
                activeStudentTab === 'documents' ? 'bg-white text-brand-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Document Center</span>
            </button>
            <button
              onClick={() => setActiveStudentTab('rto')}
              className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all ${
                activeStudentTab === 'rto' ? 'bg-white text-brand-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Shield className="w-3.5 h-3.5" />
              <span>RTO Tracker</span>
            </button>
            <button
              onClick={() => setActiveStudentTab('quiz')}
              className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all ${
                activeStudentTab === 'quiz' ? 'bg-white text-brand-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Practice Quiz</span>
            </button>
          </nav>
        )}

        {activePortal === 'admin' && (
          <nav className="hidden md:flex items-center gap-1 bg-slate-100/80 p-1 rounded-xl border border-slate-200/80 text-xs font-semibold">
            <button
              onClick={() => setActiveAdminTab('overview')}
              className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all ${
                activeAdminTab === 'overview' ? 'bg-white text-brand-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              <span>Overview</span>
            </button>
            <button
              onClick={() => setActiveAdminTab('students')}
              className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all ${
                activeAdminTab === 'students' ? 'bg-white text-brand-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Students</span>
            </button>
            <button
              onClick={() => setActiveAdminTab('scheduler')}
              className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all ${
                activeAdminTab === 'scheduler' ? 'bg-white text-brand-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Scheduler</span>
            </button>
            <button
              onClick={() => setActiveAdminTab('vehicles')}
              className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all ${
                activeAdminTab === 'vehicles' ? 'bg-white text-brand-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Car className="w-3.5 h-3.5" />
              <span>Fleet</span>
            </button>
            <button
              onClick={() => setActiveAdminTab('crm')}
              className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all ${
                activeAdminTab === 'crm' ? 'bg-white text-brand-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>CRM & Leads</span>
            </button>
          </nav>
        )}

        {/* Right CTA Actions */}
        <div className="flex items-center gap-3">
          <a
            href="tel:+18003748378"
            className="hidden xl:flex items-center gap-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 px-3 py-2 rounded-xl transition-colors"
          >
            <PhoneCall className="w-3.5 h-3.5 text-brand-600" />
            <span>+1 (800) DRIVE-NOW</span>
          </a>

          {activePortal === 'public' ? (
            <div className="flex items-center gap-2">
              <button
                onClick={() => { setAuthMode('login'); setIsAuthModalOpen(true); }}
                className="text-xs font-bold text-slate-700 hover:text-brand-600 px-3 py-2 transition-colors"
              >
                Sign In
              </button>
              <button
                onClick={() => { setActivePortal('student'); setActiveStudentTab('booking'); }}
                className="text-xs font-bold bg-gradient-to-r from-brand-600 to-brand-700 hover:from-brand-700 hover:to-brand-800 text-white px-4 py-2.5 rounded-xl shadow-md shadow-brand-600/20 flex items-center gap-1.5 transition-all transform hover:-translate-y-0.5"
              >
                <span>Book Lesson</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <div className="relative">
                <button className="p-2 rounded-xl bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200 transition-colors">
                  <Bell className="w-4 h-4" />
                  <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-white"></span>
                </button>
              </div>

              {/* Student / Admin Avatar */}
              <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 p-1.5 rounded-xl">
                <img
                  src={studentProfile.avatar}
                  alt={studentProfile.name}
                  className="w-7 h-7 rounded-lg object-cover ring-1 ring-slate-300"
                />
                <div className="text-left hidden sm:block pr-1">
                  <p className="text-xs font-bold text-slate-800 leading-tight">
                    {activePortal === 'student' ? studentProfile.name : activePortal === 'instructor' ? 'Capt. Rajesh Sharma' : 'Admin Operations'}
                  </p>
                  <p className="text-[10px] text-slate-500 font-medium capitalize">{activePortal} Account</p>
                </div>
              </div>
            </div>
          )}

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 py-4 space-y-3 animate-fade-in">
          <div className="font-semibold text-xs text-slate-400 uppercase tracking-wider">Switch Portal</div>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => { setActivePortal('public'); setMobileMenuOpen(false); }}
              className={`p-2.5 rounded-xl border text-xs font-bold text-left flex items-center gap-2 ${activePortal === 'public' ? 'border-brand-600 bg-brand-50 text-brand-700' : 'border-slate-200'}`}
            >
              <Car className="w-4 h-4 text-brand-600" />
              Public Website
            </button>
            <button
              onClick={() => { setActivePortal('student'); setMobileMenuOpen(false); }}
              className={`p-2.5 rounded-xl border text-xs font-bold text-left flex items-center gap-2 ${activePortal === 'student' ? 'border-brand-600 bg-brand-50 text-brand-700' : 'border-slate-200'}`}
            >
              <GraduationCap className="w-4 h-4 text-brand-600" />
              Student Portal
            </button>
            <button
              onClick={() => { setActivePortal('instructor'); setMobileMenuOpen(false); }}
              className={`p-2.5 rounded-xl border text-xs font-bold text-left flex items-center gap-2 ${activePortal === 'instructor' ? 'border-brand-600 bg-brand-50 text-brand-700' : 'border-slate-200'}`}
            >
              <UserCheck className="w-4 h-4 text-brand-600" />
              Instructor Portal
            </button>
            <button
              onClick={() => { setActivePortal('admin'); setMobileMenuOpen(false); }}
              className={`p-2.5 rounded-xl border text-xs font-bold text-left flex items-center gap-2 ${activePortal === 'admin' ? 'border-brand-600 bg-brand-50 text-brand-700' : 'border-slate-200'}`}
            >
              <Shield className="w-4 h-4 text-brand-600" />
              Admin Dashboard
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
