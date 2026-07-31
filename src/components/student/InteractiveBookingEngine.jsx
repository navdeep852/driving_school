import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { COURSES, BRANCHES, INSTRUCTORS, VEHICLES } from '../../data/mockData';
import { 
  CheckCircle2, ChevronRight, ChevronLeft, Calendar, Clock, MapPin, 
  User, Car, Shield, CreditCard, Sparkles, AlertCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Badge } from '../common/Badge';

export const InteractiveBookingEngine = () => {
  const { selectedCourseForBooking, handleAddBooking, addToast } = useApp();

  const [step, setStep] = useState(1);
  const [course, setCourse] = useState(selectedCourseForBooking || COURSES[0]);
  const [branch, setBranch] = useState(BRANCHES[0]);
  const [instructor, setInstructor] = useState(INSTRUCTORS[0]);
  const [vehicle, setVehicle] = useState(VEHICLES[0]);
  const [selectedDate, setSelectedDate] = useState('2026-08-03');
  const [selectedSlot, setSelectedSlot] = useState('08:00 AM - 09:00 AM (Morning)');
  const [paymentOption, setPaymentOption] = useState('full'); // 'full' | 'installment'
  const [isCompleted, setIsCompleted] = useState(false);

  const stepsList = [
    'Course', 'Branch', 'Instructor', 'Vehicle', 'Date & Slot', 'Documents', 'Payment', 'Confirmed'
  ];

  const timeSlots = [
    '07:00 AM - 08:00 AM (Early Bird)',
    '08:00 AM - 09:00 AM (Morning Peak)',
    '09:30 AM - 10:30 AM (Morning)',
    '02:00 PM - 03:00 PM (Afternoon)',
    '04:30 PM - 05:30 PM (Evening Traffic)',
    '06:00 PM - 07:00 PM (Sunset Ride)'
  ];

  const handleFinishBooking = () => {
    handleAddBooking({
      course: course.title,
      branch: branch.name,
      instructor: instructor.name,
      vehicle: vehicle.name,
      date: selectedDate,
      time: selectedSlot
    });
    setIsCompleted(true);
    confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm animate-fade-in max-w-4xl mx-auto">
      {/* Step Indicator Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-3">
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-brand-600 bg-brand-50 px-2 py-0.5 rounded">
              Step {step} of 7
            </span>
            <h2 className="text-2xl font-extrabold text-slate-900 mt-1">
              {stepsList[step - 1]} Selection
            </h2>
          </div>

          <Badge variant="blue">Instant Slot Reservation</Badge>
        </div>

        {/* Stepper Progress Bar */}
        <div className="grid grid-cols-7 gap-1.5 pt-2">
          {[1, 2, 3, 4, 5, 6, 7].map(sNum => (
            <div
              key={sNum}
              className={`h-2 rounded-full transition-all duration-300 ${
                sNum < step 
                  ? 'bg-emerald-500' 
                  : sNum === step 
                  ? 'bg-brand-600 ring-2 ring-brand-400/50' 
                  : 'bg-slate-100'
              }`}
            ></div>
          ))}
        </div>
      </div>

      {!isCompleted ? (
        <div className="space-y-6">
          {/* Step 1: Course Selection */}
          {step === 1 && (
            <div className="space-y-4">
              <p className="text-xs font-semibold text-slate-500">Choose your desired training package:</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {COURSES.map(c => (
                  <div
                    key={c.id}
                    onClick={() => setCourse(c)}
                    className={`p-5 rounded-2xl border cursor-pointer transition-all ${
                      course.id === c.id
                        ? 'border-brand-600 bg-brand-50/50 ring-2 ring-brand-500/30'
                        : 'border-slate-200 hover:border-slate-300 bg-slate-50/50'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-base font-bold text-slate-900">{c.title}</h4>
                      <span className="text-sm font-extrabold text-brand-600">₹{c.price.toLocaleString('en-IN')}</span>
                    </div>
                    <p className="text-xs text-slate-500 mb-3">{c.duration} • {c.lessonsCount} Practical Lessons</p>
                    <Badge variant={course.id === c.id ? 'green' : 'gray'}>{c.badge}</Badge>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Branch Selection */}
          {step === 2 && (
            <div className="space-y-4">
              <p className="text-xs font-semibold text-slate-500">Select closest DrivePulse branch location:</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {BRANCHES.map(b => (
                  <div
                    key={b.id}
                    onClick={() => setBranch(b)}
                    className={`p-5 rounded-2xl border cursor-pointer transition-all ${
                      branch.id === b.id
                        ? 'border-brand-600 bg-brand-50/50 ring-2 ring-brand-500/30'
                        : 'border-slate-200 hover:border-slate-300 bg-slate-50/50'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin className="w-4 h-4 text-brand-600" />
                      <h4 className="text-base font-bold text-slate-900">{b.name}</h4>
                    </div>
                    <p className="text-xs text-slate-500 mb-1">{b.address}</p>
                    <p className="text-[11px] font-mono text-slate-400">{b.phone}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Instructor Selection */}
          {step === 3 && (
            <div className="space-y-4">
              <p className="text-xs font-semibold text-slate-500">Select certified 1-on-1 driving instructor:</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {INSTRUCTORS.map(inst => (
                  <div
                    key={inst.id}
                    onClick={() => setInstructor(inst)}
                    className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center gap-4 ${
                      instructor.id === inst.id
                        ? 'border-brand-600 bg-brand-50/50 ring-2 ring-brand-500/30'
                        : 'border-slate-200 hover:border-slate-300 bg-slate-50/50'
                    }`}
                  >
                    <img src={inst.photo} alt={inst.name} className="w-14 h-14 rounded-xl object-cover" />
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">{inst.name}</h4>
                      <p className="text-xs text-brand-600 font-semibold">{inst.experienceYears} Years Exp • ⭐ {inst.rating}</p>
                      <p className="text-[11px] text-slate-500">{inst.specialization}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step 4: Vehicle Selection */}
          {step === 4 && (
            <div className="space-y-4">
              <p className="text-xs font-semibold text-slate-500">Choose dual-control training car:</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {VEHICLES.map(v => (
                  <div
                    key={v.id}
                    onClick={() => setVehicle(v)}
                    className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center gap-4 ${
                      vehicle.id === v.id
                        ? 'border-brand-600 bg-brand-50/50 ring-2 ring-brand-500/30'
                        : 'border-slate-200 hover:border-slate-300 bg-slate-50/50'
                    }`}
                  >
                    <img src={v.image} alt={v.name} className="w-20 h-16 rounded-xl object-cover" />
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">{v.name}</h4>
                      <p className="text-xs text-slate-500">{v.transmission} • {v.fuel}</p>
                      <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                        Dual Pedals Active
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step 5: Date & Slot */}
          {step === 5 && (
            <div className="space-y-6">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">Preferred Training Start Date</label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full sm:w-auto px-4 py-3 rounded-xl border border-slate-300 font-semibold text-sm focus:ring-2 focus:ring-brand-600 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">Available Daily Time Slot</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {timeSlots.map((slot, idx) => (
                    <div
                      key={idx}
                      onClick={() => setSelectedSlot(slot)}
                      className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-center gap-3 text-xs font-bold ${
                        selectedSlot === slot
                          ? 'border-brand-600 bg-brand-600 text-white shadow-md'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <Clock className="w-4 h-4" />
                      <span>{slot}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 6: Documents Checklist */}
          {step === 6 && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs space-y-1">
                <p className="font-bold">✓ Automated KYC Check Passed</p>
                <p>Your Aadhaar ID and Medical Form 1A are linked to your profile.</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 text-xs">
                <h4 className="font-bold text-slate-800">Booking Summary Checklist</h4>
                <div className="grid grid-cols-2 gap-2 text-slate-600">
                  <p><strong>Course:</strong> {course.title}</p>
                  <p><strong>Branch:</strong> {branch.name}</p>
                  <p><strong>Instructor:</strong> {instructor.name}</p>
                  <p><strong>Vehicle:</strong> {vehicle.name}</p>
                  <p><strong>Date:</strong> {selectedDate}</p>
                  <p><strong>Slot:</strong> {selectedSlot}</p>
                </div>
              </div>
            </div>
          )}

          {/* Step 7: Payment Mock */}
          {step === 7 && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div
                  onClick={() => setPaymentOption('full')}
                  className={`p-4 rounded-2xl border cursor-pointer text-xs ${
                    paymentOption === 'full' ? 'border-brand-600 bg-brand-50 ring-2 ring-brand-500/30' : 'border-slate-200'
                  }`}
                >
                  <p className="font-bold text-slate-900">Pay Full Amount</p>
                  <p className="text-xl font-extrabold text-brand-600 mt-1">₹{course.price.toLocaleString('en-IN')}</p>
                  <p className="text-[10px] text-emerald-600 font-semibold mt-1">Get 5% instant cashback</p>
                </div>

                <div
                  onClick={() => setPaymentOption('installment')}
                  className={`p-4 rounded-2xl border cursor-pointer text-xs ${
                    paymentOption === 'installment' ? 'border-brand-600 bg-brand-50 ring-2 ring-brand-500/30' : 'border-slate-200'
                  }`}
                >
                  <p className="font-bold text-slate-900">2-Installment Plan</p>
                  <p className="text-xl font-extrabold text-brand-600 mt-1">₹{Math.round(course.price / 2).toLocaleString('en-IN')} <span className="text-xs font-normal text-slate-400">now</span></p>
                  <p className="text-[10px] text-slate-500 mt-1">Balance due after 10th lesson</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900 text-white space-y-3">
                <div className="flex items-center justify-between text-xs border-b border-slate-800 pb-2">
                  <span>DrivePulse Checkout Gateway (Razorpay / UPI / PhonePe)</span>
                  <Badge variant="green">SSL Encrypted</Badge>
                </div>
                <div className="flex items-center justify-between text-base font-extrabold">
                  <span>Total Due Today:</span>
                  <span className="text-emerald-400">₹{(paymentOption === 'full' ? course.price : Math.round(course.price / 2)).toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Controls */}
          <div className="flex items-center justify-between pt-6 border-t border-slate-100">
            <button
              disabled={step === 1}
              onClick={() => setStep(prev => prev - 1)}
              className="px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-bold text-xs hover:bg-slate-100 disabled:opacity-40 flex items-center gap-1 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Back</span>
            </button>

            {step < 7 ? (
              <button
                onClick={() => setStep(prev => prev + 1)}
                className="px-6 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs shadow-md shadow-brand-600/20 flex items-center gap-1.5 transition-all"
              >
                <span>Continue Step</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={handleFinishBooking}
                className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white font-extrabold text-sm shadow-xl shadow-emerald-600/30 flex items-center gap-2 transition-all transform hover:-translate-y-0.5"
              >
                <Sparkles className="w-4 h-4" />
                <span>Confirm & Reserve Lesson</span>
              </button>
            )}
          </div>
        </div>
      ) : (
        /* Confirmed State */
        <div className="text-center py-10 space-y-5 animate-fade-in">
          <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/20">
            <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
          </div>

          <Badge variant="green">Booking Confirmed</Badge>
          <h2 className="text-3xl font-extrabold text-slate-900">Your Practical Lesson is Booked! 🎉</h2>
          
          <div className="max-w-md mx-auto bg-slate-50 p-5 rounded-2xl border border-slate-200 text-xs text-slate-700 space-y-2 text-left">
            <p><strong>Course:</strong> {course.title}</p>
            <p><strong>Date & Time:</strong> {selectedDate} at {selectedSlot}</p>
            <p><strong>Instructor:</strong> {instructor.name}</p>
            <p><strong>Dual-Control Car:</strong> {vehicle.name}</p>
            <p><strong>Location:</strong> {branch.name}</p>
          </div>

          <button
            onClick={() => { setIsCompleted(false); setStep(1); }}
            className="px-6 py-3 rounded-xl bg-brand-600 text-white font-bold text-xs"
          >
            Book Another Session
          </button>
        </div>
      )}
    </div>
  );
};
