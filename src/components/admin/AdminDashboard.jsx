import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Users, DollarSign, Calendar, Car, Shield, Award, 
  TrendingUp, ArrowUpRight, CheckCircle2, UserCheck, AlertCircle, Sparkles
} from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid, BarChart, Bar } from 'recharts';
import { Badge } from '../common/Badge';

export const AdminDashboard = () => {
  const { activeAdminTab, setActiveAdminTab, studentsList, instructorsList, vehiclesList } = useApp();

  const revenueData = [
    { month: 'Jan', revenue: 142000, students: 42 },
    { month: 'Feb', revenue: 185000, students: 58 },
    { month: 'Mar', revenue: 221000, students: 71 },
    { month: 'Apr', revenue: 268000, students: 89 },
    { month: 'May', revenue: 310000, students: 104 },
    { month: 'Jun', revenue: 384000, students: 128 },
    { month: 'Jul', revenue: 452000, students: 142 }
  ];

  return (
    <div className="space-y-8 animate-fade-in max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-brand-900 to-slate-900 rounded-3xl p-6 sm:p-8 text-white flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl">
        <div>
          <Badge variant="blue font-bold">Executive Control Center</Badge>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">DrivePulse Driving Academy Operations</h1>
          <p className="text-xs text-slate-300">4 Active Branches • 14,500+ Lifetime Graduates • 99.4% RTO Pass Rate</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setActiveAdminTab('students')}
            className="px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs shadow-md transition-colors"
          >
            + Enroll New Student
          </button>
        </div>
      </div>

      {/* Overview Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase">Monthly Revenue</p>
            <h3 className="text-2xl font-extrabold text-slate-900 mt-1">₹4,52,000</h3>
            <p className="text-xs text-emerald-600 font-semibold mt-1 flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" />
              +18.4% vs last month
            </p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
            <span className="text-xl font-black">₹</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase">Active Students</p>
            <h3 className="text-2xl font-extrabold text-slate-900 mt-1">142 Enrolled</h3>
            <p className="text-xs text-brand-600 font-semibold mt-1">94 Lessons Today</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center font-bold">
            <Users className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase">Instructor Utilization</p>
            <h3 className="text-2xl font-extrabold text-purple-600 mt-1">91.2%</h3>
            <p className="text-xs text-slate-500 mt-1">12 Certified Trainers</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
            <UserCheck className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase">Fleet Health</p>
            <h3 className="text-2xl font-extrabold text-slate-900 mt-1">8 Active</h3>
            <p className="text-xs text-amber-600 font-semibold mt-1">1 In Maintenance</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
            <Car className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Analytics Recharts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Revenue Growth Chart */}
        <div className="lg:col-span-8 bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Revenue Growth & Student Enrollments</h3>
              <p className="text-xs text-slate-500">Monthly course revenue trend (in ₹ INR) for 2026</p>
            </div>
            <Badge variant="green">2026 Q3 Live</Badge>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1e40af" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#1e40af" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} />
                <Tooltip formatter={(val) => `₹${val.toLocaleString('en-IN')}`} />
                <Area type="monotone" dataKey="revenue" stroke="#1e40af" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quick Operations Summary */}
        <div className="lg:col-span-4 bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
          <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3">Pending RTO Tasks</h3>

          <div className="space-y-3">
            <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs space-y-1">
              <p className="font-bold text-amber-900">5 Form 1A Medical Forms Pending Approval</p>
              <p className="text-amber-700">Review student uploaded medical certificates.</p>
            </div>

            <div className="p-3.5 rounded-xl bg-blue-50 border border-blue-200 text-xs space-y-1">
              <p className="font-bold text-blue-900">12 RTO Practical Test Track Slots Booked</p>
              <p className="text-blue-700">Test dates starting Aug 15 at Regional Transport Office.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
