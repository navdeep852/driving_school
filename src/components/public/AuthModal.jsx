import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { X, Lock, Mail, User, Shield, GraduationCap, UserCheck, ArrowRight } from 'lucide-react';

export const AuthModal = () => {
  const { 
    isAuthModalOpen, 
    setIsAuthModalOpen, 
    authMode, 
    setAuthMode, 
    setActivePortal, 
    addToast 
  } = useApp();

  const [role, setRole] = useState('student');
  const [email, setEmail] = useState('aarav.m@example.com');
  const [password, setPassword] = useState('••••••••');

  if (!isAuthModalOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsAuthModalOpen(false);
    setActivePortal(role);
    addToast(`Successfully signed in as ${role.toUpperCase()}!`, 'success');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-fade-in">
      <div className="bg-white rounded-3xl max-w-md w-full p-7 border border-slate-200 shadow-2xl relative">
        <button
          onClick={() => setIsAuthModalOpen(false)}
          className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center mx-auto mb-3 border border-brand-100">
            <Lock className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-extrabold text-slate-900">
            {authMode === 'login' ? 'Welcome Back to DrivePulse' : 'Create Your Student Account'}
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            Access your driving schedule, progress report & RTO paperwork
          </p>
        </div>

        {/* Role Selector Pills */}
        <div className="grid grid-cols-3 gap-2 p-1 bg-slate-100 rounded-xl mb-6 text-xs font-bold">
          <button
            type="button"
            onClick={() => setRole('student')}
            className={`py-2 rounded-lg flex items-center justify-center gap-1.5 transition-all ${role === 'student' ? 'bg-white text-brand-600 shadow-sm' : 'text-slate-600'}`}
          >
            <GraduationCap className="w-3.5 h-3.5" />
            Student
          </button>
          <button
            type="button"
            onClick={() => setRole('instructor')}
            className={`py-2 rounded-lg flex items-center justify-center gap-1.5 transition-all ${role === 'instructor' ? 'bg-white text-brand-600 shadow-sm' : 'text-slate-600'}`}
          >
            <UserCheck className="w-3.5 h-3.5" />
            Instructor
          </button>
          <button
            type="button"
            onClick={() => setRole('admin')}
            className={`py-2 rounded-lg flex items-center justify-center gap-1.5 transition-all ${role === 'admin' ? 'bg-white text-brand-600 shadow-sm' : 'text-slate-600'}`}
          >
            <Shield className="w-3.5 h-3.5" />
            Admin
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold focus:ring-2 focus:ring-brand-600 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold focus:ring-2 focus:ring-brand-600 outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm shadow-lg shadow-brand-600/25 flex items-center justify-center gap-2 transition-all mt-2"
          >
            <span>{authMode === 'login' ? `Sign In as ${role.toUpperCase()}` : 'Register Account'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-5 text-center text-xs text-slate-500">
          {authMode === 'login' ? (
            <p>
              Don't have an account?{' '}
              <button onClick={() => setAuthMode('register')} className="text-brand-600 font-bold hover:underline">
                Create one now
              </button>
            </p>
          ) : (
            <p>
              Already registered?{' '}
              <button onClick={() => setAuthMode('login')} className="text-brand-600 font-bold hover:underline">
                Sign in instead
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
