import React, { useState } from 'react';
import { COURSES } from '../../data/mockData';
import { useApp } from '../../context/AppContext';
import { Check, Star, Clock, ShieldCheck, ChevronRight, Sparkles } from 'lucide-react';
import { Badge } from '../common/Badge';

export const CourseCatalog = () => {
  const { navigateToBooking } = useApp();
  const [filterCategory, setFilterCategory] = useState('All');

  const categories = ['All', 'Full Course', 'Short Course', 'Specialized', 'Advanced', 'Motorcycle'];

  const filteredCourses = filterCategory === 'All' 
    ? COURSES 
    : COURSES.filter(c => c.category === filterCategory);

  return (
    <section id="courses" className="py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto space-y-3 mb-12">
          <Badge variant="blue">Certified Curriculum</Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Affordable Driving Packages for Every Skill Level
          </h2>
          <p className="text-base text-slate-600">
            Whether you are getting behind the wheel for the first time or conquering high-speed highway merges, our structured courses get you road-ready fast.
          </p>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  filterCategory === cat
                    ? 'bg-brand-600 text-white shadow-md shadow-brand-600/20'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:bg-slate-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Course Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
          {filteredCourses.map(course => (
            <div
              key={course.id}
              className={`bg-white rounded-2xl p-6 border transition-all duration-300 flex flex-col justify-between relative hover:shadow-card-hover ${
                course.popular 
                  ? 'border-brand-500 ring-2 ring-brand-500/20 shadow-lg' 
                  : 'border-slate-200 shadow-sm'
              }`}
            >
              {course.popular && (
                <div className="absolute -top-3.5 right-6 bg-gradient-to-r from-brand-600 to-emerald-600 text-white text-[10px] font-extrabold uppercase px-3 py-1 rounded-full shadow-md flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  Most Enrolled
                </div>
              )}

              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{course.category}</span>
                  <Badge variant={course.popular ? 'green' : 'blue'}>{course.badge}</Badge>
                </div>

                <h3 className="text-xl font-bold text-slate-900 leading-snug mb-2">{course.title}</h3>
                
                <p className="text-xs text-slate-500 mb-4">{course.recommendedFor}</p>

                {/* Duration & Rating */}
                <div className="flex items-center justify-between text-xs py-3 border-y border-slate-100 mb-4 font-semibold text-slate-700">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-brand-600" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-1 text-amber-500">
                    <Star className="w-4 h-4 fill-amber-400" />
                    <span>{course.rating} ({course.reviewsCount})</span>
                  </div>
                </div>

                {/* Features list */}
                <ul className="space-y-2.5 mb-6 text-xs text-slate-600">
                  {course.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </div>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="flex items-baseline justify-between pt-4 border-t border-slate-100 mb-4">
                  <div>
                    <span className="text-xs text-slate-400 block font-medium">All-Inclusive Fee</span>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-2xl font-extrabold text-slate-900">₹{course.price.toLocaleString('en-IN')}</span>
                      <span className="text-xs text-slate-400 line-through">₹{course.originalPrice.toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                  <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded">
                    Save ₹{(course.originalPrice - course.price).toLocaleString('en-IN')}
                  </span>
                </div>

                <button
                  onClick={() => navigateToBooking(course)}
                  className={`w-full py-3 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all ${
                    course.popular
                      ? 'bg-brand-600 hover:bg-brand-700 text-white shadow-md shadow-brand-600/25'
                      : 'bg-slate-900 hover:bg-slate-800 text-white'
                  }`}
                >
                  <span>Enroll in Course</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
