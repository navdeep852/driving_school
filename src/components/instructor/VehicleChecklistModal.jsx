import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { X, CheckCircle2, ShieldCheck, Car } from 'lucide-react';

export const VehicleChecklistModal = ({ onClose }) => {
  const { addToast } = useApp();

  const [dualBrakeChecked, setDualBrakeChecked] = useState(true);
  const [fuelChecked, setFuelChecked] = useState(true);
  const [cleanlinessChecked, setCleanlinessChecked] = useState(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    addToast('Pre-trip vehicle inspection submitted & log saved!', 'success');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-fade-in">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 border border-slate-200 shadow-2xl relative">
        <button onClick={onClose} className="absolute top-5 right-5 text-slate-400 hover:text-slate-600">
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 mb-1">
          <Car className="w-5 h-5 text-brand-600" />
          <h3 className="text-xl font-extrabold text-slate-900">Vehicle Pre-Trip Checklist</h3>
        </div>
        <p className="text-xs text-slate-500 mb-5">Hyundai i20 (Dual-Control) • Reg: MH-12-DV-4091</p>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs font-bold text-slate-800">
          <label className="flex items-center gap-3 p-3.5 rounded-xl border border-slate-200 bg-slate-50 cursor-pointer">
            <input
              type="checkbox"
              checked={dualBrakeChecked}
              onChange={(e) => setDualBrakeChecked(e.target.checked)}
              className="w-4 h-4 text-emerald-600 rounded"
            />
            <span>Instructor Dual Brake Pedal Tested & Functional</span>
          </label>

          <label className="flex items-center gap-3 p-3.5 rounded-xl border border-slate-200 bg-slate-50 cursor-pointer">
            <input
              type="checkbox"
              checked={fuelChecked}
              onChange={(e) => setFuelChecked(e.target.checked)}
              className="w-4 h-4 text-emerald-600 rounded"
            />
            <span>Fuel / Battery Level Above 60%</span>
          </label>

          <label className="flex items-center gap-3 p-3.5 rounded-xl border border-slate-200 bg-slate-50 cursor-pointer">
            <input
              type="checkbox"
              checked={cleanlinessChecked}
              onChange={(e) => setCleanlinessChecked(e.target.checked)}
              className="w-4 h-4 text-emerald-600 rounded"
            />
            <span>Sanitized & Interior Inspection Cleared</span>
          </label>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-md transition-colors"
          >
            Submit Pre-Trip Safety Clearance
          </button>
        </form>
      </div>
    </div>
  );
};
