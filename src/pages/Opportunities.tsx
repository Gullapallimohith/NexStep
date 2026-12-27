import { useState } from 'react';
import { 
  Search, 
  Building2, 
  Briefcase, 
  Bookmark, 
  BookmarkCheck, 
  ArrowRight,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { mockJobs } from '../data/mockData';
import type { StudentProfile } from '../types';
import { cn } from '../lib/utils';
import { useNavigate } from 'react-router-dom';
import { useLocalStorage } from '../hooks/useLocalStorage';

export default function Opportunities({ student }: { student: StudentProfile }) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [savedJobs, setSavedJobs] = useLocalStorage<string[]>('nextstep_saved_jobs', ['j1']);

  const tabs = ['All', 'Internships', 'Full-time', 'TechNova Targeted'];

  const toggleSave = (jobId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSavedJobs(prev => 
      prev.includes(jobId) ? prev.filter(id => id !== jobId) : [...prev, jobId]
    );
  };

  const studentSkillNames = student.skills.filter(s => s.isVerified).map(s => s.name.toLowerCase());

  const filteredJobs = mockJobs.filter(job => {
    if (activeTab === 'Internships' && job.type !== 'Internship') return false;
    if (activeTab === 'Full-time' && job.type !== 'Full-time') return false;
    if (activeTab === 'TechNova Targeted' && !job.company.includes('TechNova')) return false;
    if (searchQuery && !job.title.toLowerCase().includes(searchQuery.toLowerCase()) && !job.company.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="space-y-8 pb-12 animate-in fade-in slide-in-from-bottom-3 duration-500">
      
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold mb-3">
            <Briefcase className="w-3.5 h-3.5" /> OPPORTUNITY ENGINE & MATCHING
          </div>
          <h1 className="text-3xl md:text-4xl font-black text-white tracking-tight">
            Opportunities Matching Your Profile
          </h1>
          <p className="text-zinc-400 text-sm md:text-base mt-1">
            Roles calibrated to your verified skills, project proof, and target career.
          </p>
        </div>
      </div>

      {/* 1. DUAL READINESS MODULES: APPLICATION READINESS & INTERNSHIP READINESS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Prominent: "Am I Ready to Apply?" (Col-span-7) */}
        <div className="lg:col-span-7 glass-card-highlight p-6 md:p-8 flex flex-col justify-between relative overflow-hidden">
          <div>
            <div className="flex items-center justify-between gap-3 mb-4">
              <span className="text-xs font-black uppercase tracking-widest text-primary flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" /> AM I READY TO APPLY?
              </span>
              <span className="text-xs font-black text-emerald-400 bg-emerald-500/15 border border-emerald-500/30 px-3 py-1 rounded-full">
                74% APPLICATION READINESS
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-black text-white mb-2 tracking-tight">
              You're close. Complete these 3 actions.
            </h2>
            <p className="text-xs sm:text-sm text-zinc-300 mb-6">
              Estimated time to high callback confidence: <strong className="text-white font-bold">3 Days</strong>
            </p>

            {/* 4 Pillars Breakdown */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-6 text-center">
              <div className="bg-black/40 border border-white/10 p-3 rounded-xl">
                <span className="text-[10px] uppercase font-bold text-zinc-400 block mb-0.5">Resume</span>
                <span className="text-lg font-black text-emerald-400">91%</span>
                <span className="text-[10px] text-emerald-400/80 block mt-0.5">Ready ✓</span>
              </div>
              <div className="bg-black/40 border border-white/10 p-3 rounded-xl">
                <span className="text-[10px] uppercase font-bold text-zinc-400 block mb-0.5">Skills</span>
                <span className="text-lg font-black text-emerald-400">82%</span>
                <span className="text-[10px] text-emerald-400/80 block mt-0.5">Ready ✓</span>
              </div>
              <div className="bg-black/40 border border-white/10 p-3 rounded-xl">
                <span className="text-[10px] uppercase font-bold text-zinc-400 block mb-0.5">Portfolio</span>
                <span className="text-lg font-black text-amber-400">68%</span>
                <span className="text-[10px] text-amber-400 block mt-0.5">1 Project left</span>
              </div>
              <div className="bg-black/40 border border-white/10 p-3 rounded-xl">
                <span className="text-[10px] uppercase font-bold text-zinc-400 block mb-0.5">Interview</span>
                <span className="text-lg font-black text-amber-400">61%</span>
                <span className="text-[10px] text-amber-400 block mt-0.5">1 Mock left</span>
              </div>
            </div>

            {/* 3 Actions */}
            <div className="space-y-2 bg-black/30 p-3.5 rounded-2xl border border-white/10 text-xs">
              <div className="flex items-center gap-2 text-zinc-200">
                <div className="w-5 h-5 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-[10px]">1</div>
                <span>Complete Day 6 & 7 of the Student Management REST API challenge (+8% proof)</span>
              </div>
              <div className="flex items-center gap-2 text-zinc-200">
                <div className="w-5 h-5 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-[10px]">2</div>
                <span>Sync optimized ATS resume with TechNova target keywords in Resume Studio</span>
              </div>
              <div className="flex items-center gap-2 text-zinc-200">
                <div className="w-5 h-5 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-[10px]">3</div>
                <span>Complete 1 technical mock screening round for React & REST endpoints</span>
              </div>
            </div>
          </div>

          <div className="pt-5 mt-5 border-t border-white/10 flex flex-col sm:flex-row items-center gap-3">
            <button 
              onClick={() => navigate('/career-challenges')}
              className="w-full sm:w-auto flex-1 btn-primary py-3 text-xs font-black cursor-pointer shadow-lg"
            >
              GET APPLICATION READY →
            </button>
            <button 
              onClick={() => navigate('/resume')}
              className="w-full sm:w-auto btn-secondary py-3 text-xs font-bold cursor-pointer"
            >
              Optimize Resume (87% ATS)
            </button>
          </div>
        </div>

        {/* Internship Readiness Checklist (Col-span-5) */}
        <div className="lg:col-span-5 card-base p-6 md:p-8 flex flex-col justify-between border-white/10">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-black text-white uppercase tracking-wider flex items-center gap-2">
                <Zap className="w-4 h-4 text-primary" /> Internship Readiness
              </h3>
              <span className="text-[10px] font-bold text-zinc-400 uppercase">
                5 Pillars
              </span>
            </div>

            <div className="space-y-3 mb-5 text-xs">
              {[
                { label: 'Technical Skills', value: 82, status: 'Verified' },
                { label: 'Projects & Proof', value: 76, status: 'Strong' },
                { label: 'Resume ATS Score', value: 91, status: 'Top 10%' },
                { label: 'Interview Prep', value: 61, status: 'Action Needed' },
                { label: 'Profile Completion', value: 88, status: 'Complete' },
              ].map(item => (
                <div key={item.label} className="space-y-1">
                  <div className="flex justify-between font-medium">
                    <span className="text-zinc-300">{item.label}</span>
                    <span className={item.value >= 75 ? "text-emerald-400 font-bold" : "text-amber-400 font-bold"}>
                      {item.value}% ({item.status})
                    </span>
                  </div>
                  <div className="w-full bg-zinc-900 rounded-full h-1.5 overflow-hidden border border-white/5">
                    <div 
                      className={cn("h-full rounded-full", item.value >= 75 ? "bg-emerald-500" : "bg-amber-500")}
                      style={{ width: `${item.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="p-3 bg-white/[0.03] border border-white/5 rounded-xl text-xs text-zinc-300">
              <strong className="text-white">Missing Action: </strong>
              Complete technical interview simulation to unlock verified interview clearance.
            </div>
          </div>

          <button 
            onClick={() => navigate('/interview')}
            className="w-full btn-secondary text-xs font-bold py-2.5 mt-5 cursor-pointer"
          >
            Practice Interview Mock Round
          </button>
        </div>

      </div>

      {/* 2. FEATURED TARGET ROLE: TECHNOVA FULL-STACK DEVELOPER INTERN */}
      <div className="card-base p-6 md:p-8 border-primary/30 relative overflow-hidden group">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-white/10">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-0.5 rounded bg-primary/20 text-primary border border-primary/35">
                FEATURED TARGET JOB
              </span>
              <span className="text-xs text-zinc-400">Hyderabad / Remote</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Full-Stack Developer Intern
            </h2>
            <p className="text-sm font-semibold text-zinc-300">TechNova Corporation</p>
          </div>

          {/* 82% Match Overall Dial */}
          <div className="flex items-center gap-4 bg-black/40 border border-white/10 p-4 rounded-2xl shrink-0">
            <div className="text-right">
              <span className="text-[10px] uppercase font-bold text-zinc-400 block">OVERALL MATCH</span>
              <span className="text-3xl font-black text-emerald-400">82%</span>
            </div>
            <div className="w-12 h-12 rounded-full border-4 border-emerald-500 flex items-center justify-center text-xs font-black text-white bg-emerald-500/10">
              Top
            </div>
          </div>
        </div>

        {/* Match Breakdown 4 Categories */}
        <div className="py-6 border-b border-white/10">
          <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-4">
            Match Breakdown for TechNova Full-Stack Intern:
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center text-xs">
            <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/5">
              <span className="text-[10px] uppercase font-bold text-zinc-500 block mb-1">Skills Match</span>
              <span className="text-xl font-black text-emerald-400">90%</span>
              <span className="text-[10px] text-zinc-400 block mt-0.5">React, SQL, Node</span>
            </div>
            <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/5">
              <span className="text-[10px] uppercase font-bold text-zinc-500 block mb-1">Projects Match</span>
              <span className="text-xl font-black text-emerald-400">78%</span>
              <span className="text-[10px] text-zinc-400 block mt-0.5">Expense Tracker</span>
            </div>
            <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/5">
              <span className="text-[10px] uppercase font-bold text-zinc-500 block mb-1">Resume Match</span>
              <span className="text-xl font-black text-emerald-400">86%</span>
              <span className="text-[10px] text-zinc-400 block mt-0.5">87% ATS score</span>
            </div>
            <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/5">
              <span className="text-[10px] uppercase font-bold text-zinc-500 block mb-1">Interview Match</span>
              <span className="text-xl font-black text-amber-400">65%</span>
              <span className="text-[10px] text-zinc-400 block mt-0.5">Technical ready</span>
            </div>
          </div>
        </div>

        {/* Required Skills Chips & CTA */}
        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-zinc-400">Required:</span>
            {['React', 'Node.js', 'SQL', 'Git', 'REST API'].map(sk => (
              <span key={sk} className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-white/[0.05] text-zinc-200 border border-white/10">
                {sk}
              </span>
            ))}
          </div>

          <button 
            onClick={() => navigate('/opportunities/j1')}
            className="btn-primary py-3 px-6 text-xs font-black shadow-lg cursor-pointer shrink-0"
          >
            Prepare Application →
          </button>
        </div>
      </div>

      {/* 3. SEARCH & ALL MATCHING JOBS LIST */}
      <div className="space-y-4">
        <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
          <div className="flex flex-wrap gap-2">
            {tabs.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-4 py-1.5 rounded-full text-xs font-bold transition-all border cursor-pointer",
                  activeTab === tab 
                    ? "bg-primary/20 text-white border-primary/40 shadow-sm" 
                    : "bg-white/[0.03] text-zinc-400 border-white/10 hover:text-white"
                )}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <input 
              type="text" 
              placeholder="Search companies, titles..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-base w-full pl-9 py-2 text-xs rounded-full"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredJobs.map(job => {
            const isSaved = savedJobs.includes(job.id);

            return (
              <div 
                key={job.id}
                onClick={() => navigate(`/opportunities/${job.id}`)}
                className="card-base p-6 flex flex-col justify-between hover:border-primary/40 transition-all cursor-pointer group"
              >
                <div>
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="text-lg font-black text-white group-hover:text-primary transition-colors tracking-tight">
                        {job.title}
                      </h3>
                      <p className="text-xs text-zinc-400 flex items-center gap-1 mt-1">
                        <Building2 className="w-3.5 h-3.5" /> {job.company} • {job.location}
                      </p>
                    </div>

                    <button 
                      onClick={(e) => toggleSave(job.id, e)}
                      className="p-1.5 text-zinc-500 hover:text-primary rounded-full transition-colors"
                    >
                      {isSaved ? <BookmarkCheck className="w-4 h-4 text-primary" /> : <Bookmark className="w-4 h-4" />}
                    </button>
                  </div>

                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-[10px] font-bold text-zinc-400 bg-white/[0.05] px-2 py-0.5 rounded">
                      {job.type}
                    </span>
                    <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
                      {job.matchPercentage || 80}% Match
                    </span>
                  </div>

                  <p className="text-xs text-zinc-300 line-clamp-2 mb-4 leading-relaxed">
                    {job.description}
                  </p>

                  <div className="flex flex-wrap gap-1 mb-4">
                    {job.requiredSkills.map(sk => {
                      const hasSkill = studentSkillNames.includes(sk.toLowerCase());
                      return (
                        <span key={sk} className={cn(
                          "text-[10px] font-semibold px-2 py-0.5 rounded border",
                          hasSkill 
                            ? "bg-white/[0.04] text-zinc-300 border-white/10" 
                            : "bg-amber-500/10 text-amber-400 border-amber-500/20"
                        )}>
                          {hasSkill ? '✓ ' : '⚠ '} {sk}
                        </span>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs font-bold text-primary group-hover:translate-x-1 transition-transform">
                  <span>Prepare Application</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
