import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { BookOpen, Code, Hammer, ShieldCheck, ChevronLeft, CheckCircle2, ArrowRight } from 'lucide-react';
import type { StudentProfile } from '../types';
import { cn } from '../lib/utils';

export default function SkillJourney({ student, setStudent }: { student: StudentProfile, setStudent: any }) {
  const { skillId } = useParams();
  const navigate = useNavigate();
  
  const skill = student.skills.find(s => s.id === skillId);
  const [completedStages, setCompletedStages] = useState<number[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [activeStage, setActiveStage] = useState<any>(null);

  useEffect(() => {
    if (skill?.isVerified) {
      setCompletedStages([1, 2, 3, 4]);
    }
  }, [skill]);

  if (!skill) return <div>Skill not found</div>;

  const stages = [
    { id: 1, type: 'LEARN', title: 'REST API fundamentals', time: '25 min', icon: BookOpen },
    { id: 2, type: 'PRACTICE', title: 'Fix an API endpoint', time: '15 min', icon: Code },
    { id: 3, type: 'BUILD', title: 'Build a CRUD API', time: '60 min', icon: Hammer },
    { id: 4, type: 'VERIFY', title: 'Complete assessment', time: '15 min', icon: ShieldCheck },
  ];

  const handleStageClick = (stage: any) => {
    setActiveStage(stage);
    setShowModal(true);
  };

  const completeStage = () => {
    if (!activeStage) return;
    
    if (!completedStages.includes(activeStage.id)) {
      const newStages = [...completedStages, activeStage.id];
      setCompletedStages(newStages);
      
      // If all completed, update skill progress
      if (newStages.length === 4) {
        const updatedSkills = student.skills.map(s => 
          s.id === skill.id ? { ...s, progress: 78, isVerified: true } : s
        );
        setStudent({ 
          ...student, 
          skills: updatedSkills,
          readinessScore: student.readinessScore + 6
        });
      }
    }
    setShowModal(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-10 animate-in fade-in slide-in-from-bottom-4">
      <button onClick={() => navigate('/skills')} className="text-sm font-medium text-zinc-400 hover:text-white flex items-center gap-1 transition-colors bg-zinc-900 px-3 py-1.5 rounded-full border border-zinc-800 self-start">
        <ChevronLeft className="w-4 h-4" /> Back to Skills
      </button>

      {/* Header */}
      <div className="card-base p-8 relative overflow-hidden bg-gradient-to-br from-card to-background border-primary/20">
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <div className="text-xs font-bold text-primary tracking-widest uppercase mb-2">Skill Journey</div>
            <h1 className="text-4xl font-bold text-white mb-2 tracking-tighter">{skill.name}</h1>
            <p className="text-zinc-400 text-lg">Master {skill.name} to boost your career readiness.</p>
          </div>

          <div className="flex gap-8 items-center bg-zinc-950/80 p-4 px-6 rounded-2xl border border-zinc-800/50 shadow-inner">
            <div>
              <p className="text-xs text-zinc-500 uppercase tracking-widest mb-1 font-bold">Current</p>
              <p className="text-3xl font-black text-white">{completedStages.length === 4 ? 78 : skill.progress}%</p>
            </div>
            <div className="w-px h-12 bg-zinc-800"></div>
            <div>
              <p className="text-xs text-zinc-500 uppercase tracking-widest mb-1 font-bold">Target</p>
              <p className="text-3xl font-black text-success">75%</p>
            </div>
          </div>
        </div>
      </div>

      {completedStages.length === 4 && (
        <div className="bg-success/10 border border-success/20 p-6 rounded-2xl flex items-center gap-4 animate-in zoom-in-95">
          <div className="w-12 h-12 rounded-full bg-success/20 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-8 h-8 text-success" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-success mb-1">Skill verified 🎉</h3>
            <p className="text-success/80 font-medium">Your career readiness increased by 6%. Great job!</p>
          </div>
        </div>
      )}

      {/* Journey Stages */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {stages.map((stage, idx) => {
          const isCompleted = completedStages.includes(stage.id);
          const isNext = completedStages.length === stage.id - 1;
          const isLocked = !isCompleted && !isNext && stage.id !== 1 && completedStages.length !== 4; 
          
          const Icon = stage.icon;

          return (
            <div 
              key={stage.id} 
              onClick={() => (!isLocked || isCompleted) && handleStageClick(stage)}
              className={cn(
                "card-base p-6 transition-all duration-300 relative overflow-hidden group flex flex-col",
                (!isLocked || isCompleted) ? "cursor-pointer" : "opacity-60 grayscale",
                isNext ? "border-primary/50 bg-primary/5 hover:border-primary/80" : "",
                isCompleted ? "border-success/30 bg-success/5 hover:border-success/50" : ""
              )}
            >
              <div className="flex items-start justify-between mb-6 relative z-10">
                <div className={cn(
                  "w-12 h-12 rounded-xl flex items-center justify-center shadow-lg transition-transform group-hover:scale-110",
                  isCompleted ? "bg-success text-white" :
                  isNext ? "bg-primary text-white" :
                  "bg-zinc-800 text-zinc-400"
                )}>
                  {isCompleted ? <CheckCircle2 className="w-6 h-6" /> : <Icon className="w-6 h-6" />}
                </div>
                <div className="text-xs font-bold text-zinc-500 tracking-widest uppercase">{idx + 1}. {stage.type}</div>
              </div>

              <div className="flex-1 relative z-10">
                <h3 className={cn(
                  "text-xl font-bold mb-2",
                  isCompleted || isNext ? "text-white" : "text-zinc-400"
                )}>{stage.title}</h3>
                <p className="text-sm text-zinc-500 font-medium">{stage.time}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-zinc-800/50 flex justify-end relative z-10">
                 {!isLocked && !isCompleted && (
                   <span className="text-sm font-bold text-primary flex items-center group-hover:text-primary-hover">
                     START <ArrowRight className="w-4 h-4 ml-1" />
                   </span>
                 )}
                 {isCompleted && (
                   <span className="text-sm font-bold text-success flex items-center">
                     COMPLETED <CheckCircle2 className="w-4 h-4 ml-1" />
                   </span>
                 )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Mock Modal */}
      {showModal && activeStage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-card border border-card-border rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-card-border">
              <span className="text-xs font-bold text-primary tracking-wider uppercase mb-1 block">{activeStage.type}</span>
              <h3 className="text-2xl font-bold text-white tracking-tighter">{activeStage.title}</h3>
            </div>
            <div className="p-8 flex flex-col items-center text-center space-y-4">
              <div className="w-20 h-20 bg-zinc-900 rounded-full border-2 border-zinc-800 flex items-center justify-center">
                <activeStage.icon className="w-10 h-10 text-zinc-500" />
              </div>
              <p className="text-zinc-400 text-lg">
                This is an interactive mock module. In the real application, you would complete coding exercises here.
              </p>
            </div>
            <div className="p-6 border-t border-card-border bg-background flex justify-end gap-3">
              <button onClick={() => setShowModal(false)} className="btn-secondary">CANCEL</button>
              <button onClick={completeStage} className="btn-primary">MARK AS DONE</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
