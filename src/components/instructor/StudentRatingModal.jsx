import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { X, Star, CheckCircle2, Award } from 'lucide-react';

export const StudentRatingModal = ({ student, onClose }) => {
  const { addToast } = useApp();
  const [parkingScore, setParkingScore] = useState(90);
  const [clutchScore, setClutchScore] = useState(85);
  const [trafficScore, setTrafficScore] = useState(92);
  const [notes, setNotes] = useState('Great steering control. Needs slight improvement on smooth clutch release on slopes.');

  const handleSubmit = (e) => {
    e.preventDefault();
    addToast(`Evaluation submitted for ${student.studentName}!`, 'success');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-fade-in">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 border border-slate-200 shadow-2xl relative">
        <button onClick={onClose} className="absolute top-5 right-5 text-slate-400 hover:text-slate-600">
          <X className="w-5 h-5" />
        </button>

        <h3 className="text-xl font-extrabold text-slate-900 mb-1">Evaluate Student Performance</h3>
        <p className="text-xs text-slate-500 mb-5">Grade {student.studentName} for today's session</p>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs font-bold text-slate-700">
          <div>
            <div className="flex justify-between mb-1">
              <span>Parallel Parking & Reverse:</span>
              <span className="text-brand-600">{parkingScore}%</span>
            </div>
            <input
              type="range"
              min="50"
              max="100"
              value={parkingScore}
              onChange={(e) => setParkingScore(e.target.value)}
              className="w-full"
            />
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <span>Clutch Control & Gear Shifts:</span>
              <span className="text-brand-600">{clutchScore}%</span>
            </div>
            <input
              type="range"
              min="50"
              max="100"
              value={clutchScore}
              onChange={(e) => setClutchScore(e.target.value)}
              className="w-full"
            />
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <span>Traffic Signals & Hazard Awareness:</span>
              <span className="text-brand-600">{trafficScore}%</span>
            </div>
            <input
              type="range"
              min="50"
              max="100"
              value={trafficScore}
              onChange={(e) => setTrafficScore(e.target.value)}
              className="w-full"
            />
          </div>

          <div>
            <label className="block mb-1">Instructor Feedback Notes</label>
            <textarea
              rows="3"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full p-3 rounded-xl border border-slate-300 font-normal outline-none focus:ring-2 focus:ring-brand-600"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold shadow-md transition-colors"
          >
            Save & Update Student Skill Scorecard
          </button>
        </form>
      </div>
    </div>
  );
};
