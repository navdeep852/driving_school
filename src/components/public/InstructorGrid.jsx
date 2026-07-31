import React, { useState } from 'react';
import { INSTRUCTORS } from '../../data/mockData';
import { useApp } from '../../context/AppContext';
import { Star, Award, CheckCircle2, Shield, Calendar, ChevronRight, Globe, Car } from 'lucide-react';
import { Badge } from '../common/Badge';

export const InstructorGrid = () => {
  const { navigateToBooking } = useApp();
  const [selectedGender, setSelectedGender] = useState('All');

  const filteredInstructors = selectedGender === 'All'
    ? INSTRUCTORS
    : INSTRUCTORS.filter(i => i.gender === selectedGender);

  return (
    <section id="instructors" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <Badge variant="green">Verified & Certified</Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-2">
              Meet Our Expert Driving Instructors
            </h2>
            <p className="text-base text-slate-600 max-w-xl mt-2">
              Learn from background-checked, patient professionals with thousands of hours of dual-control teaching experience.
            </p>
          </div>

          <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-xl border border-slate-200 self-start md:self-auto text-xs font-bold">
            <button
              onClick={() => setSelectedGender('All')}
              className={`px-3 py-1.5 rounded-lg transition-all ${selectedGender === 'All' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'}`}
            >
              All Trainers
            </button>
            <button
              onClick={() => setSelectedGender('Female')}
              className={`px-3 py-1.5 rounded-lg transition-all ${selectedGender === 'Female' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'}`}
            >
              Female Trainers Only
            </button>
            <button
              onClick={() => setSelectedGender('Male')}
              className={`px-3 py-1.5 rounded-lg transition-all ${selectedGender === 'Male' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'}`}
            >
              Male Trainers Only
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredInstructors.map(inst => (
            <div
              key={inst.id}
              className="bg-slate-50 rounded-2xl p-5 border border-slate-200 hover:border-brand-400 hover:shadow-card-hover transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="relative mb-4">
                  <img
                    src={inst.photo}
                    alt={inst.name}
                    className="w-full h-52 object-cover rounded-xl shadow-sm"
                  />
                  <div className="absolute top-3 left-3">
                    <Badge variant="blue">{inst.badge}</Badge>
                  </div>
                  <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-md px-2 py-1 rounded-lg text-xs font-bold text-slate-900 flex items-center gap-1 shadow-sm">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>{inst.rating} ({inst.reviewsCount})</span>
                  </div>
                </div>

                <h3 className="text-lg font-bold text-slate-900">{inst.name}</h3>
                <p className="text-xs font-semibold text-brand-600 mb-2">{inst.title}</p>
                <p className="text-xs text-slate-600 line-clamp-2 mb-4">{inst.bio}</p>

                <div className="space-y-2 text-xs text-slate-600 mb-4 bg-white p-3 rounded-xl border border-slate-200/70">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Experience:</span>
                    <span className="font-bold text-slate-800">{inst.experienceYears} Years</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Pass Rate:</span>
                    <span className="font-bold text-emerald-600">{inst.passRate}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Assigned Car:</span>
                    <span className="font-semibold text-slate-800 truncate max-w-[120px]">{inst.vehicleAssigned}</span>
                  </div>
                  <div className="flex items-center gap-1 text-[11px] text-slate-500 pt-1 border-t border-slate-100">
                    <Globe className="w-3 h-3 text-slate-400 shrink-0" />
                    <span className="truncate">{inst.languages.join(', ')}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => navigateToBooking()}
                className="w-full py-2.5 px-3 rounded-xl bg-slate-900 hover:bg-brand-600 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Book Session with {inst.name.split(' ')[0]}</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
