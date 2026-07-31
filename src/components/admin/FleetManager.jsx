import React from 'react';
import { useApp } from '../../context/AppContext';
import { Car, ShieldCheck, Wrench, AlertTriangle, Zap, Fuel, Plus } from 'lucide-react';
import { Badge } from '../common/Badge';

export const FleetManager = () => {
  const { vehiclesList, addToast } = useApp();

  const handleServiceLog = (vehName) => {
    addToast(`Scheduled service routine for ${vehName}!`, 'info');
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Badge variant="green font-bold">Dual-Control Safety Fleet</Badge>
          <h2 className="text-2xl font-extrabold text-slate-900 mt-1">Fleet & Vehicle Maintenance Center</h2>
          <p className="text-xs text-slate-500 mt-1">Monitor dual-brake pedal health, fuel levels, registration expiry, and service schedules.</p>
        </div>

        <button
          onClick={() => addToast('Opening New Vehicle Registration Form...', 'info')}
          className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center gap-1.5 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Vehicle</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {vehiclesList.map(veh => (
          <div key={veh.id} className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm space-y-4">
            <img src={veh.image} alt={veh.name} className="w-full h-36 object-cover rounded-2xl" />

            <div>
              <div className="flex items-center justify-between">
                <h4 className="text-base font-bold text-slate-900">{veh.name}</h4>
                <Badge variant={veh.status === 'Available' ? 'green' : 'amber'}>{veh.status}</Badge>
              </div>
              <p className="text-xs text-slate-500">{veh.transmission} • {veh.branch}</p>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1.5 text-slate-600">
              <p className="flex justify-between">
                <span>Fuel/Battery Level:</span>
                <span className="font-bold text-emerald-600">{veh.fuelLevel}%</span>
              </p>
              <p className="flex justify-between">
                <span>Registration:</span>
                <span className="font-mono text-slate-800">{veh.registrationNo}</span>
              </p>
              <p className="flex justify-between">
                <span>Next Service Due:</span>
                <span className="font-semibold text-amber-700">{veh.nextServiceDue}</span>
              </p>
            </div>

            <button
              onClick={() => handleServiceLog(veh.name)}
              className="w-full py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-colors flex items-center justify-center gap-1.5"
            >
              <Wrench className="w-3.5 h-3.5" />
              <span>Log Maintenance Service</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
