import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Search, Filter, MoreVertical, GraduationCap, UserCheck, Shield, CheckCircle2 } from 'lucide-react';
import { Badge } from '../common/Badge';

export const StudentManagementTable = () => {
  const { studentsList, addToast } = useApp();
  const [search, setSearch] = useState('');

  const filtered = studentsList.filter(s => 
    s.name.toLowerCase().includes(search.toLowerCase()) || 
    s.course.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Badge variant="blue font-bold">CRM Student Management</Badge>
          <h2 className="text-2xl font-extrabold text-slate-900 mt-1">Enrolled Students Roster</h2>
          <p className="text-xs text-slate-500 mt-1">Manage student course progress, instructor assignments, and RTO status.</p>
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search student or course..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 pr-4 py-2 rounded-xl border border-slate-300 text-xs font-semibold focus:ring-2 focus:ring-brand-600 outline-none w-64"
          />
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-600">
            <thead className="bg-slate-50 text-slate-700 font-bold uppercase tracking-wider border-b border-slate-200">
              <tr>
                <th className="p-4">Student ID & Name</th>
                <th className="p-4">Course Enrolled</th>
                <th className="p-4">Assigned Instructor</th>
                <th className="p-4">Branch</th>
                <th className="p-4">Progress</th>
                <th className="p-4">RTO Stage</th>
                <th className="p-4">Payment</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {filtered.map(st => (
                <tr key={st.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="p-4">
                    <p className="font-extrabold text-slate-900">{st.name}</p>
                    <p className="text-[10px] font-mono text-slate-400">{st.id}</p>
                  </td>
                  <td className="p-4 font-bold text-slate-800">{st.course}</td>
                  <td className="p-4 text-brand-600 font-semibold">{st.instructor}</td>
                  <td className="p-4 text-slate-600">{st.branch}</td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-2 rounded-full bg-slate-100 overflow-hidden">
                        <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${st.progress}%` }}></div>
                      </div>
                      <span className="font-bold text-slate-900">{st.progress}%</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <Badge variant={st.rtoStatus.includes('Issued') ? 'green' : 'amber'}>{st.rtoStatus}</Badge>
                  </td>
                  <td className="p-4 font-mono font-bold text-slate-800">{st.paid}</td>
                  <td className="p-4">
                    <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 mr-1.5"></span>
                    <span className="font-bold text-slate-800">{st.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
