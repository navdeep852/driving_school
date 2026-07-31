import React, { useState } from 'react';
import { VEHICLES } from '../../data/mockData';
import { ShieldCheck, Shield, Car, CheckCircle2, AlertTriangle, Zap, Fuel } from 'lucide-react';
import { Badge } from '../common/Badge';

export const FleetShowcase = () => {
  const [filter, setFilter] = useState('All');

  const filtered = filter === 'All'
    ? VEHICLES
    : VEHICLES.filter(v => v.transmission === filter || v.fuel === filter);

  return (
    <section id="fleet" className="py-20 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <Badge variant="green">Safety First Engineering</Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-2 text-white">
              100% Dual-Control Modern Fleet
            </h2>
            <p className="text-base text-slate-300 max-w-xl mt-2">
              Every training car is equipped with certified co-driver dual pedals, 5-star NCAP safety ratings, and sanitized daily.
            </p>
          </div>

          <div className="flex items-center gap-2 bg-slate-800 p-1 rounded-xl border border-slate-700 text-xs font-bold">
            <button
              onClick={() => setFilter('All')}
              className={`px-3 py-1.5 rounded-lg transition-all ${filter === 'All' ? 'bg-brand-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
            >
              All Vehicles
            </button>
            <button
              onClick={() => setFilter('Automatic')}
              className={`px-3 py-1.5 rounded-lg transition-all ${filter === 'Automatic' ? 'bg-brand-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
            >
              Automatic
            </button>
            <button
              onClick={() => setFilter('Manual')}
              className={`px-3 py-1.5 rounded-lg transition-all ${filter === 'Manual' ? 'bg-brand-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
            >
              Manual
            </button>
            <button
              onClick={() => setFilter('Electric')}
              className={`px-3 py-1.5 rounded-lg transition-all ${filter === 'Electric' ? 'bg-brand-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
            >
              EV Electric
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map(veh => (
            <div
              key={veh.id}
              className="bg-slate-800/80 rounded-2xl p-5 border border-slate-700 hover:border-brand-500 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="relative mb-4 overflow-hidden rounded-xl">
                  <img
                    src={veh.image}
                    alt={veh.name}
                    className="w-full h-44 object-cover transform hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-emerald-600 text-white text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-md shadow-md flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Dual-Control Active
                  </div>
                  <div className="absolute bottom-3 right-3 bg-slate-900/90 backdrop-blur-md text-amber-400 text-xs font-bold px-2 py-0.5 rounded border border-slate-700">
                    {veh.ncapRating}
                  </div>
                </div>

                <h3 className="text-lg font-bold text-white">{veh.name}</h3>
                <p className="text-xs text-slate-400 mb-3">{veh.category} • Model {veh.year}</p>

                <div className="space-y-2 text-xs text-slate-300 bg-slate-900/60 p-3 rounded-xl border border-slate-700/60">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Transmission:</span>
                    <span className="font-semibold text-brand-300">{veh.transmission}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Fuel Type:</span>
                    <span className="font-semibold text-slate-200 flex items-center gap-1">
                      {veh.fuel === 'Electric' ? <Zap className="w-3 h-3 text-emerald-400" /> : <Fuel className="w-3 h-3 text-amber-400" />}
                      {veh.fuel}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Reg No:</span>
                    <span className="font-mono text-slate-400">{veh.registrationNo}</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-700/80 flex items-center justify-between text-xs">
                <span className="text-slate-400">Branch:</span>
                <span className="font-semibold text-slate-200">{veh.branch}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
