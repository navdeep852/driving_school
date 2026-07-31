import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Calendar, Clock, User, Car, AlertTriangle, CheckCircle2, Plus } from 'lucide-react';
import { Badge } from '../common/Badge';

export const DragDropSchedulerGrid = () => {
  const { addToast } = useApp();

  const slots = ['08:00 AM', '10:00 AM', '02:00 PM', '04:00 PM', '06:00 PM'];
  const instructors = ['Capt. Rajesh Sharma', 'Priya Sundaram', 'Marcus Vance', 'Ananya Verma'];

  const [scheduleGrid, setScheduleGrid] = useState({
    'Capt. Rajesh Sharma-08:00 AM': { student: 'Aarav Mehta', car: 'Hyundai i20', topic: 'Parallel Parking' },
    'Priya Sundaram-10:00 AM': { student: 'Sophia Chen', car: 'Tata Nexon EV', topic: 'City Traffic' },
    'Marcus Vance-02:00 PM': { student: 'Rohan Deshmukh', car: 'Suzuki Swift', topic: 'Hill Assist' }
  });

  const handleCellClick = (inst, slot) => {
    const key = `${inst}-${slot}`;
    if (scheduleGrid[key]) {
      addToast(`Slot ${slot} for ${inst} is already assigned to ${scheduleGrid[key].student}`, 'info');
    } else {
      setScheduleGrid(prev => ({
        ...prev,
        [key]: { student: 'New Student', car: 'Hyundai i20', topic: 'Basic Steering' }
      }));
      addToast(`Scheduled new lesson for ${inst} at ${slot}!`, 'success');
    }
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Badge variant="green font-bold">Smart Conflict Detection</Badge>
          <h2 className="text-2xl font-extrabold text-slate-900 mt-1">Interactive Scheduler & Slot Allocator</h2>
          <p className="text-xs text-slate-500 mt-1">Assign instructors and dual-control cars without double-booking conflicts.</p>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden p-6">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-700 font-bold uppercase">
                <th className="p-3">Instructor</th>
                {slots.map(slot => (
                  <th key={slot} className="p-3 text-center bg-slate-50">{slot}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {instructors.map(inst => (
                <tr key={inst}>
                  <td className="p-3 font-extrabold text-slate-900 bg-slate-50/50">{inst}</td>
                  {slots.map(slot => {
                    const key = `${inst}-${slot}`;
                    const booking = scheduleGrid[key];

                    return (
                      <td
                        key={slot}
                        onClick={() => handleCellClick(inst, slot)}
                        className="p-2 text-center cursor-pointer transition-all hover:bg-slate-100"
                      >
                        {booking ? (
                          <div className="p-2.5 rounded-xl bg-brand-600 text-white font-bold shadow-sm space-y-0.5 text-left">
                            <p className="text-[11px] font-extrabold leading-tight">{booking.student}</p>
                            <p className="text-[9px] text-brand-200">{booking.car}</p>
                          </div>
                        ) : (
                          <div className="p-3 rounded-xl border border-dashed border-slate-300 text-slate-400 text-[10px] font-semibold flex items-center justify-center gap-1 hover:border-brand-500 hover:text-brand-600">
                            <Plus className="w-3 h-3" />
                            <span>Assign</span>
                          </div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
