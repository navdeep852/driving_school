import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Calendar, Clock, Award, Shield, FileText, CheckCircle2, 
  ArrowUpRight, MapPin, User, Car, Star, BookOpen, AlertCircle
} from 'lucide-react';
import { Badge } from '../common/Badge';

export const StudentDashboard = () => {
  const { studentProfile, setActiveStudentTab } = useApp();

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-brand-900 via-brand-800 to-slate-900 rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden shadow-xl">
        <div className="absolute right-0 top-0 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-semibold text-brand-200 border border-white/10">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              <span>Enrolled in {studentProfile.courseEnrolled}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              Welcome back, {studentProfile.name}! 👋
            </h1>
            <p className="text-sm text-slate-300">
              You are {studentProfile.progressPercentage}% through your driving license journey. Next session is tomorrow morning!
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveStudentTab('booking')}
              className="px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs shadow-lg shadow-emerald-500/20 flex items-center gap-2 transition-all transform hover:-translate-y-0.5"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Practical Slot</span>
            </button>
            <button
              onClick={() => setActiveStudentTab('quiz')}
              className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs backdrop-blur-md transition-colors flex items-center gap-2 border border-white/20"
            >
              <BookOpen className="w-4 h-4" />
              <span>Take RTO Quiz</span>
            </button>
          </div>
        </div>
      </div>

      {/* KPI Overview Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase">Driving Progress</p>
            <h3 className="text-2xl font-extrabold text-slate-900 mt-1">{studentProfile.progressPercentage}%</h3>
            <p className="text-xs text-slate-500 mt-1">{studentProfile.completedLessons} of {studentProfile.totalLessons} Lessons Done</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center font-bold">
            <Award className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase">Driving Competency Score</p>
            <h3 className="text-2xl font-extrabold text-emerald-600 mt-1">{studentProfile.drivingScore} / 100</h3>
            <p className="text-xs text-emerald-600 font-semibold mt-1">Ready for RTO Track</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
            <Star className="w-6 h-6 fill-emerald-100" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase">RTO Application Stage</p>
            <h3 className="text-base font-bold text-slate-900 mt-1">LL Issued</h3>
            <p className="text-xs text-amber-600 font-semibold mt-1">Practical Test Aug 15</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
            <Shield className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase">Payment Status</p>
            <h3 className="text-2xl font-extrabold text-slate-900 mt-1">₹{studentProfile.payments.paidAmount.toLocaleString('en-IN')}</h3>
            <p className="text-xs text-slate-500 mt-1">Remaining: ₹{studentProfile.payments.dueAmount.toLocaleString('en-IN')}</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
            <FileText className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Main Grid: Next Lesson & Assigned Trainer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Next Lesson Box */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-brand-600 animate-ping"></div>
              <h3 className="text-lg font-bold text-slate-900">Upcoming Lesson Session</h3>
            </div>
            <Badge variant="green">Confirmed Slot</Badge>
          </div>

          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/80 space-y-4">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span className="flex items-center gap-1 font-semibold text-brand-600">
                <Calendar className="w-4 h-4" />
                {studentProfile.nextLesson.date}
              </span>
              <span className="flex items-center gap-1 font-bold text-slate-800 bg-white px-2.5 py-1 rounded-md border border-slate-200">
                <Clock className="w-3.5 h-3.5 text-brand-600" />
                {studentProfile.nextLesson.time}
              </span>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Lesson Topic</p>
              <h4 className="text-base font-extrabold text-slate-900 mt-0.5">{studentProfile.nextLesson.topic}</h4>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs pt-2 border-t border-slate-200/60">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-slate-400" />
                <div>
                  <p className="text-[10px] text-slate-400">Instructor</p>
                  <p className="font-bold text-slate-800">{studentProfile.nextLesson.instructor}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Car className="w-4 h-4 text-slate-400" />
                <div>
                  <p className="text-[10px] text-slate-400">Assigned Car</p>
                  <p className="font-bold text-slate-800">{studentProfile.vehicleAssigned}</p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-600 bg-white p-3 rounded-xl border border-slate-200">
              <MapPin className="w-4 h-4 text-brand-600 shrink-0" />
              <span><strong>Pickup Spot:</strong> {studentProfile.nextLesson.pickup}</span>
            </div>
          </div>
        </div>

        {/* Assigned Instructor Profile Card */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
          <h3 className="text-lg font-bold text-slate-900 pb-3 border-b border-slate-100">Assigned Master Trainer</h3>

          <div className="flex items-center gap-4">
            <img
              src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80"
              alt="Capt. Rajesh Sharma"
              className="w-16 h-16 rounded-2xl object-cover ring-2 ring-brand-500/20"
            />
            <div>
              <h4 className="text-base font-bold text-slate-900">{studentProfile.instructorAssigned}</h4>
              <p className="text-xs text-brand-600 font-semibold">14 Years Exp • 98.5% Pass Rate</p>
              <div className="flex items-center gap-1 text-xs text-amber-500 mt-1 font-bold">
                <Star className="w-3.5 h-3.5 fill-amber-400" />
                <span>4.97 (840 reviews)</span>
              </div>
            </div>
          </div>

          <div className="p-3 bg-slate-50 rounded-xl text-xs text-slate-600 space-y-1.5 border border-slate-200/60">
            <p><strong>Languages:</strong> English, Hindi, Punjabi</p>
            <p><strong>Specialty:</strong> Parallel Parking & Highway Control</p>
          </div>

          <button
            onClick={() => setActiveStudentTab('booking')}
            className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition-colors"
          >
            Reschedule or Change Instructor
          </button>
        </div>
      </div>
    </div>
  );
};
