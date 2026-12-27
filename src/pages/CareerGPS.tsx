import { CheckCircle2, Lock, Map as MapIcon, ArrowRight } from 'lucide-react';
import type { StudentProfile } from '../types';
import { cn } from '../lib/utils';
import { useNavigate } from 'react-router-dom';

export default function CareerGPS({ student }: { student: StudentProfile }) {
  const navigate = useNavigate();
  
  const verifiedSkills = student.skills.filter(s => s.isVerified);
  const unverifiedSkills = student.skills.filter(s => !s.isVerified);

  const phases = [
    {
      id: 1,
      title: 'FOUNDATION',
      desc: 'Verify the skills you already know.',
      status: 'completed',
      items: verifiedSkills.length > 0 ? verifiedSkills.map(s => ({
        name: s.name,
        status: 'completed',
        id: s.id
      })) : [
        { name: 'Start verifying skills', status: 'completed', id: '' }
      ]
    },
    {
      id: 2,
      title: 'CLOSE YOUR SKILL GAPS',
      desc: 'Learn and practice missing skills.',
      status: unverifiedSkills.length > 0 ? 'active' : 'completed',
      items: unverifiedSkills.length > 0 ? unverifiedSkills.map(s => ({
        name: s.name,
        status: 'active',
        id: s.id
      })) : [
        { name: 'All gaps closed!', status: 'completed', id: '' }
      ]
    },
    {
      id: 3,
      title: 'BUILD PROOF',
      desc: 'Create portfolio projects.',
      status: unverifiedSkills.length === 0 ? 'active' : 'locked',
      items: [
        { name: 'Full-stack project', status: unverifiedSkills.length === 0 ? 'active' : 'locked' },
        { name: 'GitHub portfolio', status: unverifiedSkills.length === 0 ? 'active' : 'locked' }
      ]
    },
    {
      id: 4,
      title: 'GET INTERVIEW READY',
      desc: 'Practice technical and behavioral rounds.',
      status: 'locked',
      items: [
        { name: 'Technical interview', status: 'locked' },
        { name: 'Behavioral interview', status: 'locked' },
        { name: 'System design', status: 'locked' }
      ]
    },
    {
      id: 5,
      title: 'APPLY',
      desc: 'Optimize your resume and start applying.',
      status: 'locked',
      items: [
        { name: 'Targeted resume', status: 'locked' },
        { name: 'Job matching', status: 'locked' },
        { name: 'Applications', status: 'locked' }
      ]
    }
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-10 animate-in fade-in slide-in-from-bottom-4">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold text-white flex items-center gap-3 tracking-tighter">
            <div className="w-12 h-12 bg-primary/20 text-primary rounded-xl flex items-center justify-center">
              <MapIcon className="w-6 h-6" />
            </div>
            Career GPS
          </h1>
          <p className="text-zinc-400 text-lg mt-2">Roadmap to become a <span className="text-white font-medium">{student.targetCareer}</span></p>
        </div>
        <div className="glass-card p-4 px-6 flex flex-wrap items-center gap-8 border-primary/20">
          <div>
            <p className="text-xs text-zinc-500 uppercase tracking-widest mb-1 font-bold">Current Readiness</p>
            <p className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-amber-400">{student.readinessScore}%</p>
          </div>
          <div className="w-px h-10 bg-zinc-800/80 hidden sm:block"></div>
          <div>
            <p className="text-xs text-zinc-500 uppercase tracking-widest mb-1 font-bold">Target</p>
            <p className="text-2xl font-bold text-white">70%</p>
          </div>
          <div className="w-px h-10 bg-zinc-800/80 hidden sm:block"></div>
          <div>
            <p className="text-xs text-zinc-500 uppercase tracking-widest mb-1 font-bold">Estimated</p>
            <p className="text-2xl font-bold text-white">24 days</p>
          </div>
        </div>
      </div>

      <div className="relative mt-12">
        {/* Desktop Horizontal Connecting Line */}
        <div className="hidden xl:block absolute top-12 left-10 right-10 h-1 bg-zinc-800 rounded-full z-0"></div>
        
        <div className="flex flex-col xl:flex-row gap-6 xl:gap-4 relative z-10">
          {phases.map((phase, index) => (
            <div key={phase.id} className="flex-1 flex flex-col relative group">
              {/* Desktop Node */}
              <div className="hidden xl:flex items-center justify-center mb-6 relative">
                {/* Active progress line up to the active node */}
                {phase.status === 'completed' && index < phases.length - 1 && (
                  <div className="absolute top-1/2 left-1/2 right-[-50%] h-1 bg-primary -translate-y-1/2 z-0"></div>
                )}
                {phase.status === 'active' && index > 0 && (
                  <div className="absolute top-1/2 right-1/2 left-[-50%] h-1 bg-primary -translate-y-1/2 z-0"></div>
                )}
                
                <div className={cn(
                  "w-12 h-12 rounded-full border-4 flex items-center justify-center font-bold text-lg relative z-10 transition-transform group-hover:scale-110",
                  phase.status === 'completed' ? "bg-success border-success/30 text-white shadow-[0_0_20px_rgba(34,197,94,0.3)]" :
                  phase.status === 'active' ? "bg-primary border-primary/30 text-white shadow-[0_0_20px_rgba(249,115,22,0.4)]" :
                  "bg-card border-card-border text-zinc-500"
                )}>
                  {phase.status === 'completed' ? <CheckCircle2 className="w-6 h-6" /> : phase.id}
                </div>
              </div>

              {/* Mobile Mobile Node */}
              <div className="xl:hidden flex items-center gap-4 mb-4">
                <div className={cn(
                  "w-10 h-10 rounded-full border-2 flex items-center justify-center font-bold",
                  phase.status === 'completed' ? "bg-success/20 border-success text-success" :
                  phase.status === 'active' ? "bg-primary/20 border-primary text-primary" :
                  "bg-zinc-900 border-zinc-800 text-zinc-500"
                )}>
                  {phase.status === 'completed' ? <CheckCircle2 className="w-5 h-5" /> : phase.id}
                </div>
                <div>
                  <h3 className={cn(
                    "text-sm font-bold tracking-wider uppercase",
                    phase.status === 'completed' ? "text-success" :
                    phase.status === 'active' ? "text-primary" :
                    "text-zinc-500"
                  )}>PHASE {phase.id}</h3>
                  <p className="text-white font-bold">{phase.title}</p>
                </div>
              </div>

              {/* Card Content */}
              <div className={cn(
                "card-base p-5 flex-1 flex flex-col transition-all duration-300",
                phase.status === 'active' ? "border-primary/40 bg-primary/5 ring-1 ring-primary/20" : "",
                phase.status === 'locked' ? "opacity-60" : ""
              )}>
                <div className="hidden xl:block text-center mb-4 border-b border-card-border pb-4">
                  <h3 className={cn(
                    "text-[10px] font-bold tracking-wider uppercase mb-1",
                    phase.status === 'completed' ? "text-success" :
                    phase.status === 'active' ? "text-primary" :
                    "text-zinc-500"
                  )}>PHASE {phase.id}</h3>
                  <h4 className="font-bold text-white leading-tight">{phase.title}</h4>
                  <p className="text-xs text-zinc-400 mt-1">{phase.desc}</p>
                </div>

                <div className="space-y-2 flex-1">
                  {phase.items.map((item, i) => (
                    <div 
                      key={i} 
                      onClick={() => 'id' in item && item.status === 'active' && item.id ? navigate(`/skills/${item.id}`) : null}
                      className={cn(
                        "p-3 rounded-xl flex items-center justify-between transition-all text-sm",
                        item.status === 'completed' ? "bg-success/10 text-success" :
                        item.status === 'active' ? "bg-zinc-900 border border-zinc-800 text-white cursor-pointer hover:border-primary/50 hover:bg-zinc-800" :
                        "bg-zinc-900/50 text-zinc-500"
                      )}
                    >
                      <span className="font-medium tracking-wide truncate pr-2">{item.name}</span>
                      
                      {item.status === 'completed' && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                      {item.status === 'active' && <ArrowRight className="w-4 h-4 shrink-0 text-zinc-400" />}
                      {item.status === 'locked' && <Lock className="w-3.5 h-3.5 shrink-0" />}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
