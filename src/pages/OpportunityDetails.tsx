import { useParams, useNavigate } from 'react-router-dom';
import { Building2, MapPin, Briefcase, ChevronLeft, Check, AlertTriangle, ArrowRight, Sparkles } from 'lucide-react';
import { mockJobs } from '../data/mockData';
import type { StudentProfile } from '../types';
import { calculateJobMatch } from '../utils/coreLogic';
import { cn } from '../lib/utils';
import { useLocalStorage } from '../hooks/useLocalStorage';

export default function OpportunityDetails({ student }: { student: StudentProfile }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [, setTargetJob] = useLocalStorage('nextstep_target_job', null);
  
  const job = mockJobs.find(j => j.id === id);

  if (!job) return <div>Job not found</div>;

  const match = calculateJobMatch(student, job);
  // Only count VERIFIED skills towards Job Matching
  const studentSkillNames = student.skills.filter(s => s.isVerified).map(s => s.name.toLowerCase());
  
  const matchedSkills = job.requiredSkills.filter(s => studentSkillNames.includes(s.toLowerCase()));
  const missingSkills = job.requiredSkills.filter(s => !studentSkillNames.includes(s.toLowerCase()));

  const handleImproveApplication = () => {
    // Save target job for resume optimizer
    setTargetJob(job as any);
    navigate('/resume');
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-10 animate-in fade-in slide-in-from-bottom-4">
      <button onClick={() => navigate('/opportunities')} className="text-sm font-medium text-zinc-400 hover:text-white flex items-center gap-1 transition-colors bg-zinc-900 px-3 py-1.5 rounded-full border border-zinc-800 self-start">
        <ChevronLeft className="w-4 h-4" /> Back to Opportunities
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Job Details */}
        <div className="lg:col-span-2 space-y-6">
          <div className="card-base p-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <Building2 className="w-48 h-48" />
            </div>
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-zinc-800 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">{job.type}</span>
                <span className="text-zinc-500 text-sm font-medium">Posted 2 days ago</span>
              </div>

              <h1 className="text-4xl font-bold text-white mb-2 tracking-tighter">{job.title}</h1>
              
              <div className="flex flex-wrap items-center gap-6 text-sm text-zinc-400 mb-8 font-medium">
                <span className="flex items-center gap-2"><Building2 className="w-5 h-5 text-primary" /> {job.company}</span>
                <span className="flex items-center gap-2"><MapPin className="w-5 h-5 text-primary" /> {job.location}</span>
                <span className="flex items-center gap-2"><Briefcase className="w-5 h-5 text-primary" /> 0-2 Years Exp</span>
              </div>

              <div className="prose prose-invert max-w-none">
                <h3 className="text-white font-bold text-xl mb-3">About the role</h3>
                <p className="text-zinc-400 leading-relaxed">{job.description}</p>
                
                <h3 className="text-white font-bold text-xl mt-8 mb-4">Requirements</h3>
                <ul className="text-zinc-400 space-y-3">
                  {job.requiredSkills.map(s => (
                    <li key={s} className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Match Analysis */}
        <div className="space-y-6">
          <div className="card-base p-6 border-primary/30 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl"></div>
            
            <div className="text-center mb-8 relative z-10">
              <div className="inline-flex items-center justify-center w-28 h-28 rounded-full border-[6px] border-zinc-800 bg-zinc-950 mb-4 relative shadow-[0_0_30px_rgba(249,115,22,0.1)]">
                <svg className="w-full h-full transform -rotate-90 absolute inset-0">
                  <circle cx="50" cy="50" r="46" className="text-zinc-800" strokeWidth="8" fill="none" />
                  <circle cx="50" cy="50" r="46" className={cn(
                    match.overall >= 80 ? "text-success" : match.overall >= 60 ? "text-warning" : "text-danger"
                  )} strokeWidth="8" fill="none" strokeDasharray={`${match.overall * 2.89} 289`} strokeLinecap="round" />
                </svg>
                <span className="text-4xl font-black text-white relative z-10">{match.overall}%</span>
              </div>
              <h2 className="text-2xl font-bold text-white tracking-tight">Match Score</h2>
            </div>

            <div className="space-y-5 mb-8 relative z-10">
              <div>
                <div className="flex justify-between text-xs font-bold uppercase tracking-widest mb-2">
                  <span className="text-zinc-400">Skills Match</span>
                  <span className="text-white">{match.breakdown.skills}%</span>
                </div>
                <div className="h-2 bg-zinc-800/80 rounded-full"><div className="h-full bg-primary rounded-full shadow-[0_0_10px_rgba(249,115,22,0.5)]" style={{width: `${match.breakdown.skills}%`}}></div></div>
              </div>
              <div>
                <div className="flex justify-between text-xs font-bold uppercase tracking-widest mb-2">
                  <span className="text-zinc-400">Resume Match</span>
                  <span className="text-white">{match.breakdown.resume}%</span>
                </div>
                <div className="h-2 bg-zinc-800/80 rounded-full"><div className="h-full bg-primary rounded-full shadow-[0_0_10px_rgba(249,115,22,0.5)]" style={{width: `${match.breakdown.resume}%`}}></div></div>
              </div>
              <div>
                <div className="flex justify-between text-xs font-bold uppercase tracking-widest mb-2">
                  <span className="text-zinc-400">Projects Match</span>
                  <span className="text-white">{match.breakdown.education}%</span>
                </div>
                <div className="h-2 bg-zinc-800/80 rounded-full"><div className="h-full bg-primary rounded-full shadow-[0_0_10px_rgba(249,115,22,0.5)]" style={{width: `${match.breakdown.education}%`}}></div></div>
              </div>
            </div>

            <button onClick={handleImproveApplication} className="w-full btn-primary py-4 flex items-center justify-center gap-2 relative z-10 text-sm">
              <Sparkles className="w-4 h-4" /> TUNE RESUME FOR THIS JOB
            </button>
          </div>

          <div className="card-base p-6">
            <h3 className="font-bold text-white mb-4 uppercase tracking-widest text-xs">Why you match</h3>
            <div className="flex flex-col gap-3 mb-8">
              {matchedSkills.map(skill => (
                <div key={skill} className="flex items-center gap-3 bg-success/5 border border-success/20 p-3 rounded-lg">
                  <div className="bg-success/20 p-1 rounded">
                    <Check className="w-4 h-4 text-success" />
                  </div>
                  <span className="text-sm font-bold text-success">{skill}</span>
                </div>
              ))}
              {matchedSkills.length === 0 && (
                <p className="text-sm text-zinc-500 italic">No verified skills match yet.</p>
              )}
            </div>

            <h3 className="font-bold text-white mb-4 uppercase tracking-widest text-xs">Skills to improve</h3>
            <div className="flex flex-col gap-3">
              {missingSkills.map(skill => (
                <div key={skill} className="flex items-center justify-between bg-warning/5 border border-warning/20 p-3 rounded-lg group cursor-pointer hover:border-warning/50 transition-colors" onClick={() => navigate('/skills')}>
                  <div className="flex items-center gap-3">
                    <div className="bg-warning/20 p-1 rounded">
                      <AlertTriangle className="w-4 h-4 text-warning" />
                    </div>
                    <span className="text-sm font-bold text-warning">{skill}</span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-warning/50 group-hover:text-warning transition-colors" />
                </div>
              ))}
              {missingSkills.length === 0 && (
                <p className="text-sm text-zinc-500 italic">You meet all core requirements!</p>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
