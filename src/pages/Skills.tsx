import { CheckCircle2, AlertCircle, Flame, ArrowRight, BrainCircuit } from 'lucide-react';
import type { StudentProfile } from '../types';
import { cn } from '../lib/utils';
import { useNavigate } from 'react-router-dom';

export default function Skills({ student }: { student: StudentProfile }) {
  const navigate = useNavigate();
  const categories = Array.from(new Set(student.skills.map(s => s.category)));

  // Fallback evidence helper
  const getSkillEvidence = (skillName: string) => {
    if (student.skillEvidence && student.skillEvidence[skillName]) {
      return student.skillEvidence[skillName];
    }
    if (skillName === 'React') return ['Portfolio Project', 'Skill Assessment', 'Career Challenge'];
    if (skillName === 'JavaScript') return ['Portfolio Project', 'Skill Assessment'];
    if (skillName === 'SQL') return ['Skill Assessment', 'Database Project'];
    if (skillName === 'Node.js') return ['Portfolio Project', 'Career Challenge'];
    if (skillName === 'REST API Design') return ['Career Challenge', 'Backend Project', 'Skill Assessment'];
    return [];
  };

  return (
    <div className="space-y-8 pb-12 animate-in fade-in slide-in-from-bottom-3 duration-500">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold mb-3">
            <BrainCircuit className="w-3.5 h-3.5" /> SKILL COMPETENCY MATRIX
          </div>
          <h1 className="text-3xl md:text-4xl font-black text-white tracking-tight">
            Your Technical Skills & Evidence
          </h1>
          <p className="text-zinc-400 text-sm md:text-base mt-1">
            Master requirements for <strong className="text-white font-semibold">{student.targetCareer}</strong> backed by verified proof.
          </p>
        </div>

        <div className="card-base p-4 px-6 flex items-center gap-4 shrink-0">
          <div>
            <p className="text-[10px] text-zinc-400 uppercase tracking-widest font-bold">Overall Mastery</p>
            <p className="text-3xl font-black text-white">62%</p>
          </div>
          <div className="w-14 h-14 relative">
            <svg viewBox="0 0 36 36" className="w-14 h-14 transform -rotate-90">
              <path className="text-zinc-800" strokeWidth="4" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
              <path className="text-primary" strokeDasharray="62, 100" strokeWidth="4" strokeLinecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
            </svg>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="space-y-10">
        {categories.map(category => {
          const categorySkills = student.skills.filter(s => s.category === category);
          if (categorySkills.length === 0) return null;

          return (
            <div key={category} className="space-y-4">
              <h2 className="text-lg font-black text-white flex items-center gap-2 tracking-tight">
                <span className="w-2 h-2 rounded-full bg-primary" /> {category}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {categorySkills.map(skill => {
                  const evidenceList = getSkillEvidence(skill.name);

                  return (
                    <div 
                      key={skill.id} 
                      onClick={() => navigate(`/skills/${skill.id}`)} 
                      className={cn(
                        "p-5 rounded-2xl flex flex-col justify-between transition-all duration-300 cursor-pointer group relative overflow-hidden border",
                        skill.impact === 'HIGH IMPACT' && !skill.isVerified
                          ? "glass-card-highlight"
                          : "card-base hover:border-white/20"
                      )}
                    >
                      <div>
                        <div className="flex justify-between items-start mb-3">
                          <h3 className="text-base font-black text-white group-hover:text-primary transition-colors tracking-tight">
                            {skill.name}
                          </h3>
                          {skill.isVerified ? (
                            <span className="flex items-center gap-1 text-[10px] font-black text-emerald-400 bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 rounded-full">
                              <CheckCircle2 className="w-3 h-3" /> VERIFIED
                            </span>
                          ) : (
                            <span className={cn(
                              "text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider border",
                              skill.impact === 'HIGH IMPACT' 
                                ? "bg-primary/20 text-primary border-primary/30 font-black" 
                                : "bg-amber-500/15 text-amber-400 border-amber-500/25"
                            )}>
                              {skill.impact}
                            </span>
                          )}
                        </div>

                        <div className="mb-4">
                          <div className="flex justify-between items-baseline mb-1.5">
                            <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Proficiency</span>
                            <span className="text-xl font-black text-white">{skill.progress}%</span>
                          </div>
                          <div className="w-full bg-zinc-900 rounded-full h-2 overflow-hidden border border-white/5">
                            <div 
                              className={cn("h-full rounded-full transition-all duration-500", skill.isVerified ? "bg-emerald-500" : "bg-primary")} 
                              style={{ width: `${skill.progress}%` }}
                            />
                          </div>
                          {!skill.isVerified && skill.estimatedTime > 0 && (
                            <p className="text-[11px] text-zinc-400 mt-2 flex items-center gap-1">
                              <AlertCircle className="w-3 h-3 text-primary" /> ~{skill.estimatedTime} min to verify
                            </p>
                          )}
                        </div>
                      </div>

                      {/* VERIFIED SKILL EVIDENCE SECTION */}
                      <div className="pt-3 border-t border-white/10">
                        {evidenceList.length > 0 ? (
                          <div className="space-y-1.5">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500 block">
                              Verified Evidence:
                            </span>
                            <div className="flex flex-wrap gap-1">
                              {evidenceList.map(ev => (
                                <span 
                                  key={ev}
                                  className={cn(
                                    "text-[10px] font-semibold px-2 py-0.5 rounded-md flex items-center gap-1 border",
                                    ev === 'Career Challenge' 
                                      ? "bg-primary/15 text-primary border-primary/30 font-bold" 
                                      : "bg-white/[0.04] text-zinc-300 border-white/10"
                                  )}
                                >
                                  {ev === 'Career Challenge' ? <Flame className="w-2.5 h-2.5 text-primary" /> : "✓"} {ev}
                                </span>
                              ))}
                            </div>
                          </div>
                        ) : (
                          <div className="flex items-center justify-between text-xs text-zinc-500">
                            <span>No verified evidence yet</span>
                            <span className="text-primary font-bold flex items-center gap-0.5 group-hover:translate-x-1 transition-transform">
                              Verify <ArrowRight className="w-3 h-3" />
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
