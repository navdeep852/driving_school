import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { COURSES, BRANCHES, INSTRUCTORS } from '../../data/mockData';
import { Calendar, Car, MapPin, User, ChevronRight, Sparkles, Clock, Check } from 'lucide-react';

export const QuickBookingWidget = () => {
  const { navigateToBooking } = useApp();

  const [courseId, setCourseId] = useState('c-beginner');
  const [branchId, setBranchId] = useState('b-1');
  const [transmission, setTransmission] = useState('Manual');
  const [preferredDate, setPreferredDate] = useState('2026-08-01');
  const [preferredTime, setPreferredTime] = useState('09:00 AM');

  const selectedCourse = COURSES.find(c => c.id === courseId) || COURSES[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    navigateToBooking(selectedCourse);
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-2xl text-slate-900 border border-slate-200 animate-fade-in relative">
      <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
        <div>
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-brand-600 bg-brand-50 px-2 py-0.5 rounded">Fast Booking</span>
          <h3 className="text-xl font-bold text-slate-900 mt-1">Quick Lesson Booking</h3>
        </div>
        <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center text-brand-600">
          <Sparkles className="w-5 h-5" />
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 text-left">
        {/* Select Course */}
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">Select Course Package</label>
          <select
            value={courseId}
            onChange={(e) => setCourseId(e.target.value)}
            className="w-full text-xs font-semibold px-3 py-2.5 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-brand-600 focus:border-brand-600 outline-none transition-all"
          >
            {COURSES.map(c => (
              <option key={c.id} value={c.id}>
                {c.title} — ₹{c.price.toLocaleString('en-IN')} ({c.duration})
              </option>
            ))}
          </select>
        </div>

        {/* Branch & Transmission Grid */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Branch Location</label>
            <select
              value={branchId}
              onChange={(e) => setBranchId(e.target.value)}
              className="w-full text-xs font-semibold px-3 py-2.5 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-brand-600 focus:border-brand-600 outline-none transition-all"
            >
              {BRANCHES.map(b => (
                <option key={b.id} value={b.id}>{b.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Transmission</label>
            <select
              value={transmission}
              onChange={(e) => setTransmission(e.target.value)}
              className="w-full text-xs font-semibold px-3 py-2.5 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-brand-600 focus:border-brand-600 outline-none transition-all"
            >
              <option value="Manual">Manual Transmission</option>
              <option value="Automatic">Automatic Transmission</option>
            </select>
          </div>
        </div>

        {/* Preferred Date & Time */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Start Date</label>
            <input
              type="date"
              value={preferredDate}
              onChange={(e) => setPreferredDate(e.target.value)}
              className="w-full text-xs font-semibold px-3 py-2.5 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-brand-600 outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Preferred Slot</label>
            <select
              value={preferredTime}
              onChange={(e) => setPreferredTime(e.target.value)}
              className="w-full text-xs font-semibold px-3 py-2.5 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-brand-600 outline-none"
            >
              <option value="08:00 AM">08:00 AM - Morning</option>
              <option value="10:00 AM">10:00 AM - Morning</option>
              <option value="02:00 PM">02:00 PM - Afternoon</option>
              <option value="05:00 PM">05:00 PM - Evening</option>
            </select>
          </div>
        </div>

        {/* Selected Summary Card */}
        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs">
          <div>
            <p className="font-bold text-slate-900">{selectedCourse.title}</p>
            <p className="text-slate-500">{selectedCourse.duration} • Dual-Control Car</p>
          </div>
          <div className="text-right">
            <span className="text-sm font-extrabold text-brand-600">₹{selectedCourse.price.toLocaleString('en-IN')}</span>
            <span className="text-[10px] text-slate-400 line-through block">₹{selectedCourse.originalPrice.toLocaleString('en-IN')}</span>
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-3.5 px-4 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm shadow-lg shadow-brand-600/25 flex items-center justify-center gap-2 transition-all transform active:scale-95"
        >
          <span>Continue to Reserve Slot</span>
          <ChevronRight className="w-4 h-4" />
        </button>

        <p className="text-[11px] text-center text-slate-500 font-medium flex items-center justify-center gap-1.5">
          <Check className="w-3.5 h-3.5 text-emerald-600" />
          <span>No credit card required upfront • Free rescheduling</span>
        </p>
      </form>
    </div>
  );
};
