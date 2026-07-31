import React from 'react';
import { UserCheck, FileText, Calendar, Car, CheckSquare, Award, Shield, ArrowRight } from 'lucide-react';
import { Badge } from '../common/Badge';

export const LearningJourneyTimeline = () => {
  const steps = [
    { num: '01', icon: UserCheck, title: 'Enroll & Pick Instructor', desc: 'Select your preferred course, transmission, doorstep pickup spot, and trainer.' },
    { num: '02', icon: FileText, title: 'Upload KYC Documents', desc: 'Upload ID & photo via app. Our AI automatically verifies Form 1A Medical.' },
    { num: '03', icon: Shield, title: 'Learning License (LL)', desc: 'Pass the online RTO traffic sign quiz with our free practice exam app.' },
    { num: '04', icon: Calendar, title: 'Book 1-on-1 Sessions', desc: 'Choose morning/evening slots that fit your calendar with doorstep pickup.' },
    { num: '05', icon: Car, title: 'Master Driving Skills', desc: 'Conquer parking, hill start, reverse S-bend, and city traffic in dual-control cars.' },
    { num: '06', icon: CheckSquare, title: 'Mock RTO Track Test', desc: 'Take a simulated practical driving exam on our official replica track.' },
    { num: '07', icon: Award, title: 'Official RTO Practical Test', desc: 'Attend your RTO test with our instructor and dual-control car by your side.' },
    { num: '08', icon: Award, title: 'Receive Driving License', desc: 'Get your official smart card Driving License delivered directly to your doorstep!' }
  ];

  return (
    <section className="py-20 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="blue">Transparent Process</Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-2">
            Your 8-Step Path to a Driver’s License
          </h2>
          <p className="text-base text-slate-600 mt-2">
            From your very first lesson to holding your official driving license, DrivePulse guides you at every single step.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s, idx) => {
            const Icon = s.icon;
            return (
              <div
                key={idx}
                className="bg-slate-50 rounded-2xl p-6 border border-slate-200 hover:border-brand-500 hover:shadow-card-hover transition-all duration-300 relative"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-600 text-white flex items-center justify-center font-bold text-lg shadow-md shadow-brand-600/20">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-2xl font-extrabold text-slate-300 font-mono">{s.num}</span>
                </div>

                <h3 className="text-base font-bold text-slate-900 mb-2">{s.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{s.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
