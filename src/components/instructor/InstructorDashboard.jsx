import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Calendar, Clock, UserCheck, CheckCircle2, Car, Shield, 
  MapPin, Star, AlertCircle, Award, FileText, Check
} from 'lucide-react';
import { Badge } from '../common/Badge';
import { StudentRatingModal } from './StudentRatingModal';
import { VehicleChecklistModal } from './VehicleChecklistModal';

export const InstructorDashboard = () => {
  const { addToast } = useApp();
  const [selectedStudentForRating, setSelectedStudentForRating] = useState(null);
  const [isChecklistOpen, setIsChecklistOpen] = useState(false);

  const instructorSchedule = [
    {
      id: 'sch-1',
      studentName: 'Aarav Mehta',
      time: '08:00 AM - 09:00 AM',
      topic: 'Parallel Parking & Reverse S-Bend',
      car: 'Hyundai i20 (Dual-Control)',
      pickup: '42 Lotus Park, Tower B',
      status: 'Completed',
      scored: true
    },
    {
      id: 'sch-2',
      studentName: 'Sophia Chen',
      time: '10:00 AM - 11:00 AM',
      topic: 'Heavy City Traffic & Roundabout',
      car: 'Tata Nexon EV (Dual-Control)',
      pickup: 'Tech Park Metro Gate 2',
      status: 'In Progress',
      scored: false
    },
    {
      id: 'sch-3',
      studentName: 'Devansh Kapur',
      time: '02:00 PM - 03:00 PM',
      topic: 'Hill Assist & Slope Stop',
      car: 'Hyundai i20 (Dual-Control)',
      pickup: '18 Grand Avenue, City Center',
      status: 'Upcoming',
      scored: false
    }
  ];

  return (
    <div className="space-y-8 animate-fade-in max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Instructor Welcome Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-brand-900 to-slate-900 rounded-3xl p-6 sm:p-8 text-white flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl">
        <div className="space-y-2">
          <Badge variant="green font-bold">Senior Master Instructor</Badge>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Capt. Rajesh Sharma 👋</h1>
          <p className="text-sm text-slate-300">You have 3 scheduled practical sessions today. Vehicle check completed.</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsChecklistOpen(true)}
            className="px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs shadow-lg flex items-center gap-2 transition-all"
          >
            <Car className="w-4 h-4" />
            <span>Pre-Trip Vehicle Inspection</span>
          </button>
        </div>
      </div>

      {/* Overview Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-5">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-xs font-semibold text-slate-400 uppercase">Today's Sessions</p>
          <h3 className="text-2xl font-extrabold text-slate-900 mt-1">3 Lessons</h3>
          <p className="text-xs text-emerald-600 font-semibold mt-1">1 Done • 1 Active</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-xs font-semibold text-slate-400 uppercase">Instructor Pass Rate</p>
          <h3 className="text-2xl font-extrabold text-emerald-600 mt-1">98.5%</h3>
          <p className="text-xs text-slate-500 mt-1">1,450 Total Graduates</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-xs font-semibold text-slate-400 uppercase">Average Student Rating</p>
          <h3 className="text-2xl font-extrabold text-amber-500 mt-1">4.97 / 5</h3>
          <p className="text-xs text-slate-500 mt-1">840 Reviews</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-xs font-semibold text-slate-400 uppercase">Assigned Dual-Car</p>
          <h3 className="text-base font-bold text-slate-900 mt-1">Hyundai i20</h3>
          <p className="text-xs text-brand-600 font-semibold mt-1">Reg: MH-12-DV-4091</p>
        </div>
      </div>

      {/* Today's Schedule Timeline */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <h3 className="text-lg font-bold text-slate-900">Today's Training Timeline</h3>
          <Badge variant="blue">Aug 01, 2026</Badge>
        </div>

        <div className="space-y-4">
          {instructorSchedule.map(sch => (
            <div key={sch.id} className="p-5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-brand-600 bg-brand-50 px-2.5 py-1 rounded-md border border-brand-200">{sch.time}</span>
                  <Badge variant={sch.status === 'Completed' ? 'green' : sch.status === 'In Progress' ? 'amber' : 'gray'}>
                    {sch.status}
                  </Badge>
                </div>
                <h4 className="text-base font-extrabold text-slate-900">{sch.studentName} — <span className="text-slate-600 font-normal text-sm">{sch.topic}</span></h4>
                <p className="text-xs text-slate-500 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  {sch.pickup}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSelectedStudentForRating(sch)}
                  className="px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs shadow-md transition-colors"
                >
                  Grade Student Skills
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedStudentForRating && (
        <StudentRatingModal
          student={selectedStudentForRating}
          onClose={() => setSelectedStudentForRating(null)}
        />
      )}

      {isChecklistOpen && (
        <VehicleChecklistModal
          onClose={() => setIsChecklistOpen(false)}
        />
      )}
    </div>
  );
};
