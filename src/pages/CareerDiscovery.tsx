import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowLeft, Check, Sparkles, Briefcase } from 'lucide-react';
import type { StudentProfile } from '../types';
import { cn } from '../lib/utils';

export default function CareerDiscovery({ student, setStudent }: { student: StudentProfile, setStudent: any }) {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState<Record<number, string[]>>({
    1: [],
    2: [],
    3: [],
    4: []
  });

  const questions = [
    {
      id: 1,
      title: 'What do you enjoy?',
      options: ['Building User Interfaces', 'Working with Databases', 'Designing Systems', 'Analyzing Data', 'Managing Infrastructure']
    },
    {
      id: 2,
      title: 'What technologies do you know?',
      options: ['JavaScript / TypeScript', 'Python', 'Java', 'SQL', 'React', 'Node.js', 'Docker']
    },
    {
      id: 3,
      title: 'What type of work interests you?',
      options: ['Web Applications', 'Mobile Apps', 'Machine Learning', 'Cloud Architecture', 'Cybersecurity']
    },
    {
      id: 4,
      title: 'What are you preparing for?',
      options: ['Summer Internship', 'First Full-Time Job', 'Freelance Career', 'Further Studies']
    }
  ];

  const toggleOption = (qId: number, option: string) => {
    setAnswers(prev => {
      const current = prev[qId] || [];
      return {
        ...prev,
        [qId]: current.includes(option) ? current.filter(o => o !== option) : [...current, option]
      };
    });
  };

  const handleComplete = () => {
    setStudent({ ...student, targetCareer: 'Full-Stack Developer' });
    navigate('/dashboard');
  };

  if (step === 5) {
    return (
      <div className="max-w-3xl mx-auto space-y-8 py-10 animate-in fade-in slide-in-from-bottom-4">
        <div className="text-center space-y-2 mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/20 text-primary mb-4 shadow-[0_0_30px_rgba(249,115,22,0.3)]">
            <Sparkles className="w-8 h-8" />
          </div>
          <h1 className="text-4xl font-bold text-white tracking-tighter">YOUR BEST CAREER MATCH</h1>
          <p className="text-zinc-400 text-lg">Based on your interests and skills, here is our recommendation.</p>
        </div>

        <div className="card-base p-10 border-primary/30 shadow-[0_0_40px_rgba(249,115,22,0.1)] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8 relative z-10">
            <div>
              <h2 className="text-4xl font-black text-white mb-2 uppercase tracking-tight">Full-Stack Developer</h2>
              <div className="flex items-center gap-3">
                <span className="bg-success/20 text-success border border-success/30 font-bold px-3 py-1 rounded text-sm">91% MATCH</span>
                <span className="text-zinc-400 text-sm">High Demand Role</span>
              </div>
            </div>
            <div className="w-20 h-20 rounded-2xl bg-zinc-900 border border-zinc-700 flex items-center justify-center">
              <Briefcase className="w-10 h-10 text-primary" />
            </div>
          </div>

          <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 mb-8 relative z-10">
            <h3 className="font-bold text-white mb-4 uppercase tracking-widest text-xs text-zinc-500">Why this fits you</h3>
            <ul className="space-y-3">
              {[
                "You enjoy building applications",
                "Strong JavaScript skills",
                "React experience",
                "Good foundation in SQL"
              ].map((reason, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <div className="mt-0.5 bg-success/20 p-1 rounded text-success">
                    <Check className="w-3 h-3" />
                  </div>
                  <span className="text-zinc-300 font-medium">{reason}</span>
                </li>
              ))}
            </ul>
          </div>

          <button onClick={handleComplete} className="w-full btn-primary text-lg py-4 relative z-10">
            MAKE THIS MY CAREER
          </button>
        </div>
      </div>
    );
  }

  const currentQ = questions[step - 1];

  return (
    <div className="max-w-3xl mx-auto space-y-8 py-8 animate-in fade-in">
      <div className="text-center space-y-2 mb-8">
        <h1 className="text-3xl font-bold text-white tracking-tighter">Not sure what career fits you?</h1>
        <p className="text-zinc-400 text-lg">Tell us what you enjoy, what you know and what you want to build.</p>
      </div>

      <div className="flex items-center justify-center gap-2 mb-10">
        {[1, 2, 3, 4].map(s => (
          <div key={s} className="flex items-center gap-2">
            <div className={cn(
              "w-10 h-2 rounded-full transition-colors duration-500",
              s === step ? "bg-primary" : s < step ? "bg-primary/50" : "bg-zinc-800"
            )}></div>
          </div>
        ))}
      </div>

      <div className="card-base p-8 min-h-[400px] flex flex-col relative overflow-hidden">
        <h2 className="text-2xl font-bold text-white mb-8">{currentQ.title}</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
          {currentQ.options.map((option) => {
            const isSelected = (answers[currentQ.id] || []).includes(option);
            return (
              <button
                key={option}
                onClick={() => toggleOption(currentQ.id, option)}
                className={cn(
                  "p-5 rounded-2xl border-2 text-left transition-all duration-200 text-lg font-medium",
                  isSelected 
                    ? "border-primary bg-primary/10 text-white shadow-[0_0_20px_rgba(249,115,22,0.1)]" 
                    : "border-zinc-800 bg-zinc-900/50 text-zinc-400 hover:border-zinc-600 hover:text-zinc-200"
                )}
              >
                {option}
              </button>
            )
          })}
        </div>

        <div className="mt-auto flex justify-between pt-6 border-t border-zinc-800">
          <button 
            onClick={() => setStep(step - 1)} 
            disabled={step === 1}
            className={cn("btn-secondary", step === 1 && "opacity-0 pointer-events-none")}
          >
            <ArrowLeft className="w-4 h-4" /> BACK
          </button>
          
          <button 
            onClick={() => setStep(step + 1)}
            disabled={(answers[currentQ.id] || []).length === 0}
            className="btn-primary"
          >
            NEXT STEP <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
