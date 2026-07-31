import React, { useState } from 'react';
import { BookOpen, CheckCircle2, XCircle, RotateCcw, Award } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Badge } from '../common/Badge';

export const PracticeQuiz = () => {
  const quizQuestions = [
    {
      id: 1,
      question: 'What does an octave triangular inverted traffic sign pointing downwards indicate?',
      options: ['Stop completely', 'Give Way / Yield', 'No Entry', 'One-way Street'],
      correct: 1,
      explanation: 'An inverted triangle sign is the official mandatory "Give Way" or "Yield" traffic sign.'
    },
    {
      id: 2,
      question: 'When approaching an uncontrolled road intersection, who has the right of way?',
      options: ['Vehicles coming from the right', 'Vehicles driving faster', 'Commercial heavy vehicles', 'Vehicles turning left'],
      correct: 0,
      explanation: 'Traffic coming from your right side has the right of way at uncontrolled junctions.'
    },
    {
      id: 3,
      question: 'What is the mandatory minimum distance you should maintain behind a moving car in dry weather?',
      options: ['1 Car Length', '2-Second Rule Distance', '5 Meters Constant', 'No minimum required'],
      correct: 1,
      explanation: 'The 2-Second rule ensures adequate safe stopping distance at any speed.'
    },
    {
      id: 4,
      question: 'Continuous double solid white lines along the center of the road mean:',
      options: ['Overtaking allowed carefully', 'Strictly No Overtaking or Line Crossing', 'Parking permitted', 'U-turn zone'],
      correct: 1,
      explanation: 'Double solid white lines prohibit crossing or overtaking under any circumstances.'
    }
  ];

  const [currentQ, setCurrentQ] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [score, setScore] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  const handleSelect = (idx) => {
    if (isSubmitted) return;
    setSelectedOpt(idx);
  };

  const handleNext = () => {
    if (selectedOpt === quizQuestions[currentQ].correct) {
      setScore(prev => prev + 1);
    }
    
    if (currentQ < quizQuestions.length - 1) {
      setCurrentQ(prev => prev + 1);
      setSelectedOpt(null);
      setIsSubmitted(false);
    } else {
      setIsFinished(true);
      confetti({ particleCount: 100, spread: 70 });
    }
  };

  return (
    <div className="space-y-8 animate-fade-in max-w-3xl mx-auto">
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center justify-between">
        <div>
          <Badge variant="blue font-bold">RTO Exam Simulator</Badge>
          <h2 className="text-2xl font-extrabold text-slate-900 mt-1">Official RTO Learner’s License Practice Quiz</h2>
          <p className="text-xs text-slate-500 mt-1">Master traffic signs and road safety laws before taking your official test.</p>
        </div>

        <div className="w-12 h-12 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center font-bold">
          <BookOpen className="w-6 h-6" />
        </div>
      </div>

      {!isFinished ? (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <span className="text-xs font-mono font-bold text-brand-600 uppercase">Question {currentQ + 1} of {quizQuestions.length}</span>
            <span className="text-xs font-bold text-slate-400">Score: {score}</span>
          </div>

          <h3 className="text-lg font-extrabold text-slate-900 leading-snug">
            {quizQuestions[currentQ].question}
          </h3>

          <div className="space-y-3">
            {quizQuestions[currentQ].options.map((opt, idx) => {
              let btnStyle = 'border-slate-200 bg-slate-50 text-slate-800 hover:border-slate-300';
              if (selectedOpt === idx) {
                btnStyle = 'border-brand-600 bg-brand-600 text-white shadow-md';
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleSelect(idx)}
                  className={`w-full p-4 rounded-2xl border text-left text-xs font-bold transition-all flex items-center justify-between ${btnStyle}`}
                >
                  <span>{opt}</span>
                  {selectedOpt === idx && <CheckCircle2 className="w-4 h-4" />}
                </button>
              );
            })}
          </div>

          <div className="flex justify-end pt-4 border-t border-slate-100">
            <button
              disabled={selectedOpt === null}
              onClick={handleNext}
              className="px-6 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs shadow-md disabled:opacity-40 transition-all"
            >
              {currentQ < quizQuestions.length - 1 ? 'Next Question →' : 'Finish Quiz & View Results'}
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm text-center space-y-5 animate-fade-in">
          <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-lg">
            <Award className="w-10 h-10" />
          </div>

          <Badge variant="green font-bold">Passed RTO Mock Exam</Badge>
          <h3 className="text-3xl font-extrabold text-slate-900">Quiz Completed! 🎉</h3>
          <p className="text-lg font-bold text-brand-600">Your Score: {score} / {quizQuestions.length}</p>
          <p className="text-xs text-slate-500">You are 100% prepared for your official RTO online Learner's License exam.</p>

          <button
            onClick={() => { setCurrentQ(0); setSelectedOpt(null); setScore(0); setIsFinished(false); }}
            className="px-6 py-3 rounded-xl bg-slate-900 text-white font-bold text-xs flex items-center gap-2 mx-auto"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Retake Practice Test</span>
          </button>
        </div>
      )}
    </div>
  );
};
