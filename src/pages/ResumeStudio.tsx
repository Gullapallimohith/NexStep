import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FileText, 
  Plus, 
  Eye, 
  Printer, 
  Edit2, 
  ArrowRight, 
  Flame, 
  Sparkles, 
  CheckCircle2, 
  Wand2,
  AlertTriangle,
  Zap,
  Check,
  RefreshCw
} from 'lucide-react';
import type { StudentProfile } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useChallenges } from '../hooks/useChallenges';
import { cn } from '../lib/utils';

export default function ResumeStudio({ student }: { student: StudentProfile }) {
  const navigate = useNavigate();
  const { challenges } = useChallenges();
  const [resumes, setResumes] = useLocalStorage<any[]>('nextstep_resumes', [
    {
      id: 'r-default',
      title: 'Full-Stack Developer Resume',
      contact: {
        name: student.name,
        email: student.email,
        phone: '+91 98765 43210',
        location: 'Hyderabad, India',
        linkedin: 'linkedin.com/in/mohith',
        github: 'github.com/mohith'
      },
      summary: 'Aspiring Full-Stack Developer with hands-on experience in React, JavaScript, Node.js, and SQL. Passionate about architecting performant web applications and clean REST APIs.',
      education: [{ institution: student.education, degree: 'B.Tech CSE', year: '2025' }],
      skills: ['React', 'JavaScript', 'Node.js', 'SQL', 'Git', 'HTML/CSS', 'Tailwind CSS'],
      experience: [],
      projects: student.projects.map(p => ({
        name: p.title,
        technologies: p.technologies.join(', '),
        description: [p.description]
      })),
      template: 'Modern',
      atsScore: 68
    }
  ]);

  const [isCreating, setIsCreating] = useState(false);
  const [jobTitle, setJobTitle] = useState('Full-Stack Developer');
  const [jobDescription, setJobDescription] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState<'Modern' | 'Minimal' | 'Professional' | 'Tech'>('Modern');
  const [improvedDescriptions, setImprovedDescriptions] = useState<Record<string, string>>({});
  const [isOptimizingAts, setIsOptimizingAts] = useState(false);
  const [atsOptimized, setAtsOptimized] = useState(false);
  const [redFlagsFixed, setRedFlagsFixed] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const defaultResume = resumes.length > 0 ? resumes[0] : null;
  const currentAtsScore = atsOptimized ? 87 : (defaultResume?.atsScore || 68);

  const handleOptimizeAts = () => {
    setIsOptimizingAts(true);
    setTimeout(() => {
      setIsOptimizingAts(false);
      setAtsOptimized(true);
      setRedFlagsFixed(true);
      if (resumes.length > 0) {
        const updated = [...resumes];
        updated[0].atsScore = 87;
        setResumes(updated);
      }
      showToast("ATS Score optimized from 68% to 87%!");
    }, 800);
  };

  const handleImproveDescription = (challengeId: string, currentDesc: string) => {
    const enhanced = `Architected and deployed a production-grade ${currentDesc.toLowerCase().replace(/built a |created a /g, '')} with end-to-end authentication, schema validation, and optimized query indexing, supporting 100+ concurrent requests with sub-150ms response times.`;
    setImprovedDescriptions(prev => ({ ...prev, [challengeId]: enhanced }));
    showToast("Description improved with quantifiable STAR metrics!");
  };

  const handleAddChallengeProject = (challenge: any) => {
    if (resumes.length === 0) {
      showToast("Please create a resume first.");
      return;
    }

    const updatedResumes = [...resumes];
    const resume = updatedResumes[0];

    if (!resume.projects.some((p: any) => p.name.toLowerCase() === challenge.title.toLowerCase())) {
      const desc = improvedDescriptions[challenge.id] || challenge.proofDescription || "Built a REST API with authentication, CRUD operations and database integration.";
      
      resume.projects.unshift({
        name: challenge.title,
        technologies: challenge.skills.join(', '),
        description: [
          desc,
          "Optimized system architecture ensuring 99.9% uptime and adherence to modern REST standards."
        ]
      });

      challenge.skills.forEach((s: string) => {
        if (!resume.skills.includes(s)) {
          resume.skills.push(s);
        }
      });

      resume.atsScore = Math.min(95, (resume.atsScore || 68) + 5);
      setResumes(updatedResumes);
      showToast(`Added "${challenge.title}" to your resume!`);
    } else {
      showToast("Project is already in your resume.");
    }
  };

  const handleCreate = () => {
    const newResume = {
      id: `r${Date.now()}`,
      title: `${jobTitle} Resume`,
      contact: {
        name: student.name,
        email: student.email,
        phone: '+91 98765 43210',
        location: 'Hyderabad, India',
        linkedin: 'linkedin.com/in/mohith',
        github: 'github.com/mohith'
      },
      summary: `Motivated ${jobTitle} with experience in building scalable web applications.`,
      education: [{ institution: student.education, degree: 'B.Tech', year: '2025' }],
      skills: student.skills.map(s => s.name),
      experience: [],
      projects: student.projects.map(p => ({
        name: p.title,
        technologies: p.technologies.join(', '),
        description: [p.description]
      })),
      template: selectedTemplate,
      atsScore: 68
    };
    
    setResumes([newResume, ...resumes]);
    setIsCreating(false);
    navigate(`/resume/edit`);
  };

  if (isCreating) {
    return (
      <div className="max-w-2xl mx-auto space-y-8 py-8 animate-in fade-in slide-in-from-bottom-4">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-black text-white tracking-tight">Create Tailored Resume</h1>
          <p className="text-zinc-400 text-sm">We'll optimize your layout, keywords, and ATS parsing for this role.</p>
        </div>

        <div className="card-base p-8 space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-zinc-300">Target Role</label>
            <select 
              className="input-base w-full"
              value={jobTitle}
              onChange={(e) => setJobTitle(e.target.value)}
            >
              <option>Full-Stack Developer</option>
              <option>Frontend Developer</option>
              <option>Backend Developer</option>
              <option>Data Analyst</option>
              <option>Cloud / DevOps Engineer</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-zinc-300 flex justify-between">
              <span>Target Job Description (Optional)</span>
              <span className="text-zinc-500 text-[10px]">For automatic keyword scan</span>
            </label>
            <textarea 
              rows={4}
              className="input-base w-full resize-none"
              placeholder="Paste job requirements here (e.g. TechNova Full-Stack Intern posting)..."
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-zinc-300 block">Choose Template</label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { id: 'Modern', name: 'Modern', desc: 'Clean, accent color header' },
                { id: 'Minimal', name: 'Minimal', desc: 'Simple, high whitespace' },
                { id: 'Professional', name: 'Professional', desc: 'Single-column corporate' },
                { id: 'Tech', name: 'Tech', desc: 'Two-column tech layout' }
              ].map(t => (
                <button 
                  key={t.id}
                  onClick={() => setSelectedTemplate(t.id as any)}
                  className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                    selectedTemplate === t.id 
                      ? 'border-primary bg-primary/15 text-white shadow-md' 
                      : 'border-white/10 bg-white/[0.03] hover:border-white/20'
                  }`}
                >
                  <div className="font-bold text-white text-xs mb-1">{t.name}</div>
                  <div className="text-[10px] text-zinc-400">{t.desc}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="pt-4 flex justify-end gap-3 border-t border-white/10">
            <button onClick={() => setIsCreating(false)} className="btn-secondary text-xs py-2.5 px-4 font-semibold cursor-pointer">
              CANCEL
            </button>
            <button onClick={handleCreate} className="btn-primary text-xs py-2.5 px-5 font-bold cursor-pointer">
              CONTINUE TO EDITOR <ArrowRight className="w-4 h-4 ml-1" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-12 animate-in fade-in slide-in-from-bottom-3 duration-500">
      
      {toast && (
        <div className="fixed top-20 right-8 z-50 bg-[#0E1015] border border-primary/50 text-white px-5 py-3 rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.8)] flex items-center gap-3 animate-in slide-in-from-right">
          <div className="w-7 h-7 rounded-lg bg-primary/20 flex items-center justify-center text-primary shrink-0">
            <Sparkles className="w-4 h-4" />
          </div>
          <span className="text-xs font-bold">{toast}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold mb-3">
            <FileText className="w-3.5 h-3.5" /> RESUME STUDIO & ATS OPTIMIZER
          </div>
          <h1 className="text-3xl md:text-4xl font-black text-white tracking-tight">
            Build Your Job-Ready Resume
          </h1>
          <p className="text-zinc-400 text-sm md:text-base mt-1">
            Turn verified proof into high-scoring technical resumes that clear ATS filters.
          </p>
        </div>

        <button 
          onClick={() => setIsCreating(true)} 
          className="btn-primary py-3 px-5 text-xs font-bold cursor-pointer self-start md:self-auto"
        >
          <Plus className="w-4 h-4" /> CREATE NEW RESUME
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left 8 Columns: Main Resume Cards & AI Rewriter */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Active Resume Card */}
          {defaultResume && (
            <div className="glass-card p-6 md:p-7 border-white/10 relative overflow-hidden group">
              <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded bg-primary/15 text-primary border border-primary/30">
                      Active Version
                    </span>
                    <span className="text-xs text-zinc-400">Template: <strong className="text-white">{defaultResume.template}</strong></span>
                  </div>
                  <h3 className="text-2xl font-black text-white tracking-tight">{defaultResume.title}</h3>
                  <p className="text-xs text-zinc-400 mt-1">
                    Tailored for Full-Stack Developer roles • Linked to verified skills & challenges
                  </p>
                </div>

                {/* ATS Score Dial */}
                <div className="flex items-center gap-3 bg-black/40 border border-white/10 p-3 rounded-2xl shrink-0">
                  <div className="relative w-14 h-14 flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle cx="28" cy="28" r="24" className="text-zinc-800" strokeWidth="5" fill="none" />
                      <circle 
                        cx="28" cy="28" r="24" 
                        className={currentAtsScore >= 80 ? "text-emerald-400" : "text-amber-400"} 
                        strokeWidth="5" 
                        fill="none" 
                        strokeDasharray="151" 
                        strokeDashoffset={`${151 - (151 * currentAtsScore) / 100}`} 
                        strokeLinecap="round" 
                      />
                    </svg>
                    <span className={cn(
                      "absolute font-black text-sm",
                      currentAtsScore >= 80 ? "text-emerald-400" : "text-amber-400"
                    )}>
                      {currentAtsScore}%
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-zinc-400 block">ATS SCORE</span>
                    <span className={cn(
                      "text-xs font-extrabold",
                      currentAtsScore >= 80 ? "text-emerald-400" : "text-amber-400"
                    )}>
                      {currentAtsScore >= 80 ? "High Pass Rate ✓" : "Needs Optimization ⚠"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap gap-2.5">
                <button 
                  onClick={() => navigate('/resume/edit')} 
                  className="btn-primary text-xs py-2 px-4 font-bold cursor-pointer"
                >
                  <Edit2 className="w-3.5 h-3.5" /> Edit in Resume Editor
                </button>
                <button 
                  onClick={() => navigate('/resume/edit')} 
                  className="btn-secondary text-xs py-2 px-4 font-semibold cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" /> Live Preview
                </button>
                <button 
                  onClick={() => window.print()}
                  className="btn-secondary text-xs py-2 px-3 text-zinc-400 hover:text-white cursor-pointer"
                  title="Download / Print"
                >
                  <Printer className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* SIMULATED AI BULLET POINT REWRITER (Interactive Demonstration) */}
          <div className="card-base p-6 border-white/10 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Wand2 className="w-4 h-4 text-primary" />
                <h3 className="text-base font-black text-white tracking-tight">AI Bullet Point Optimization Simulation</h3>
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-primary bg-primary/10 border border-primary/25 px-2 py-0.5 rounded">
                STAR Method
              </span>
            </div>
            <p className="text-xs text-zinc-400">
              NextStep transforms weak, generic bullet points into compelling engineering proof with quantifiable metrics.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
              {/* Before */}
              <div className="p-4 rounded-2xl bg-danger/[0.04] border border-danger/20">
                <span className="text-[10px] font-black uppercase tracking-wider text-danger block mb-1.5">
                  BEFORE (WEAK / LOW ATS)
                </span>
                <p className="text-xs text-zinc-300 font-mono bg-black/40 p-3 rounded-xl border border-white/5">
                  "Made a website using React."
                </p>
                <ul className="text-[11px] text-zinc-500 mt-2 space-y-1">
                  <li>✕ No measurable impact or metrics</li>
                  <li>✕ Passive phrasing without action verbs</li>
                </ul>
              </div>

              {/* After */}
              <div className="p-4 rounded-2xl bg-emerald-500/[0.05] border border-emerald-500/25">
                <span className="text-[10px] font-black uppercase tracking-wider text-emerald-400 block mb-1.5">
                  AFTER (OPTIMIZED FOR RECRUITERS)
                </span>
                <p className="text-xs text-zinc-200 font-mono bg-black/40 p-3 rounded-xl border border-emerald-500/20">
                  "Developed a responsive React-based web application with reusable components and optimized user interactions, reducing page load latency by 35%."
                </p>
                <ul className="text-[11px] text-emerald-400/90 mt-2 space-y-1">
                  <li>✓ Strong action verb ("Developed", "Architected")</li>
                  <li>✓ Quantifiable result ("reducing latency by 35%")</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Career Challenge Proof Projects for Resume */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-black text-white flex items-center gap-2">
                  <Flame className="w-4 h-4 text-primary" /> Verified Challenge Proof Ready for Resume
                </h3>
                <p className="text-xs text-zinc-400">
                  Add completed challenges with quantifiable metrics directly to your resume projects.
                </p>
              </div>
            </div>

            {challenges.slice(0, 2).map((challenge) => {
              const currentText = improvedDescriptions[challenge.id] || challenge.proofDescription;
              const isAlreadyOnResume = defaultResume?.projects?.some((p: any) => p.name.toLowerCase() === challenge.title.toLowerCase());

              return (
                <div key={challenge.id} className="card-base p-5 border-white/10 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20">
                          {challenge.category} Challenge
                        </span>
                        {isAlreadyOnResume && (
                          <span className="text-[10px] font-bold text-success flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" /> Added to Resume
                          </span>
                        )}
                      </div>
                      <h4 className="text-base font-bold text-white">{challenge.title}</h4>
                      <p className="text-xs text-zinc-400">{challenge.skills.join(' · ')}</p>
                    </div>

                    <span className="text-xs font-bold text-primary bg-primary/10 px-2.5 py-1 rounded-md">
                      +{challenge.rewardXP} XP
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-black/40 border border-white/5 text-xs text-zinc-300 leading-relaxed font-sans">
                    "{currentText}"
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-1">
                    <button
                      onClick={() => handleImproveDescription(challenge.id, challenge.proofDescription)}
                      className="btn-secondary text-xs py-2 px-3 font-semibold cursor-pointer"
                    >
                      <Wand2 className="w-3.5 h-3.5 text-primary" /> Rewrite with Metrics
                    </button>

                    <button
                      onClick={() => handleAddChallengeProject(challenge)}
                      disabled={isAlreadyOnResume}
                      className={cn(
                        "text-xs py-2 px-4 rounded-xl font-bold transition-all cursor-pointer",
                        isAlreadyOnResume
                          ? "bg-white/5 text-zinc-500 border border-white/10 cursor-not-allowed"
                          : "btn-primary shadow-none"
                      )}
                    >
                      {isAlreadyOnResume ? "Added ✓" : "Add to Resume"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

        {/* Right 4 Columns: ATS Score Optimizer & Red Flag Detector */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* ATS SCORE OPTIMIZATION CARD */}
          <div className="glass-card-highlight p-6 space-y-5">
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-primary block mb-1">
                ATS SCORE AUDIT
              </span>
              <div className="flex items-baseline gap-3">
                <span className="text-4xl font-black text-white">{currentAtsScore}%</span>
                {atsOptimized ? (
                  <span className="text-xs font-bold text-emerald-400 bg-emerald-500/20 border border-emerald-500/30 px-2.5 py-1 rounded-md">
                    +19% Optimized ✓
                  </span>
                ) : (
                  <span className="text-xs font-bold text-amber-400 bg-amber-500/20 border border-amber-500/30 px-2 py-0.5 rounded-md">
                    Initial Score
                  </span>
                )}
              </div>
            </div>

            <p className="text-xs text-zinc-300 leading-relaxed">
              {atsOptimized 
                ? "Your resume has been optimized with top keywords and structured STAR bullet points for Full-Stack roles."
                : "Simulate ATS optimization to align keywords, metrics, and formatting with target recruiters."
              }
            </p>

            {/* Checklist of improvements */}
            <div className="space-y-2 pt-2 border-t border-white/10 text-xs">
              <div className="flex items-center gap-2">
                <CheckCircle2 className={cn("w-4 h-4", atsOptimized ? "text-emerald-400" : "text-zinc-500")} />
                <span className={atsOptimized ? "text-zinc-200 font-medium" : "text-zinc-400"}>
                  Better keywords (REST API, JWT, Express)
                </span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className={cn("w-4 h-4", atsOptimized ? "text-emerald-400" : "text-zinc-500")} />
                <span className={atsOptimized ? "text-zinc-200 font-medium" : "text-zinc-400"}>
                  Stronger project descriptions
                </span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className={cn("w-4 h-4", atsOptimized ? "text-emerald-400" : "text-zinc-500")} />
                <span className={atsOptimized ? "text-zinc-200 font-medium" : "text-zinc-400"}>
                  Improved measurable achievements
                </span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className={cn("w-4 h-4", atsOptimized ? "text-emerald-400" : "text-zinc-500")} />
                <span className={atsOptimized ? "text-zinc-200 font-medium" : "text-zinc-400"}>
                  Skill alignment for TechNova roles
                </span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className={cn("w-4 h-4", atsOptimized ? "text-emerald-400" : "text-zinc-500")} />
                <span className={atsOptimized ? "text-zinc-200 font-medium" : "text-zinc-400"}>
                  Single-column ATS parseable formatting
                </span>
              </div>
            </div>

            <button 
              onClick={handleOptimizeAts}
              disabled={isOptimizingAts || atsOptimized}
              className="w-full btn-primary text-xs py-3 font-bold shadow-[0_0_20px_rgba(249,115,22,0.3)] disabled:opacity-50 cursor-pointer"
            >
              {isOptimizingAts ? (
                <span className="flex items-center justify-center gap-2">
                  <RefreshCw className="w-4 h-4 animate-spin" /> Optimizing Keywords...
                </span>
              ) : atsOptimized ? (
                <span className="flex items-center justify-center gap-1.5">
                  <Check className="w-4 h-4" /> Optimized to 87% ATS Score
                </span>
              ) : (
                <span className="flex items-center justify-center gap-1.5">
                  <Zap className="w-4 h-4" /> OPTIMIZE RESUME (68% ➔ 87%)
                </span>
              )}
            </button>
          </div>

          {/* RESUME RED FLAG DETECTOR */}
          <div className="card-base p-6 border-white/10 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-warning" /> RED FLAG DETECTOR
              </h3>
              <span className={cn(
                "text-[10px] font-black uppercase px-2 py-0.5 rounded-full border",
                redFlagsFixed 
                  ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                  : "bg-warning/10 text-warning border-warning/20"
              )}>
                {redFlagsFixed ? "0 Flags Remaining" : "4 Issues Detected"}
              </span>
            </div>

            <p className="text-xs text-zinc-400 leading-relaxed">
              {redFlagsFixed 
                ? "All critical flags have been resolved! Your resume is ready for recruiter submissions."
                : "4 improvements recommended before applying to internships."
              }
            </p>

            <div className="space-y-2 text-xs">
              {[
                { title: 'Generic bullet points', fix: 'Rewritten with action verbs' },
                { title: 'No measurable achievements', fix: 'Added throughput metrics' },
                { title: 'Missing GitHub link', fix: 'Added github.com/mohith profile' },
                { title: 'Weak project descriptions', fix: 'Enhanced with full-stack stack' },
              ].map((issue, idx) => (
                <div key={idx} className="p-2.5 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between">
                  <span className={redFlagsFixed ? "line-through text-zinc-500" : "text-zinc-300 font-medium"}>
                    {issue.title}
                  </span>
                  {redFlagsFixed ? (
                    <span className="text-[10px] text-emerald-400 font-bold">Fixed ✓</span>
                  ) : (
                    <span className="text-[10px] text-warning font-bold">Fixable</span>
                  )}
                </div>
              ))}
            </div>

            {!redFlagsFixed && (
              <button 
                onClick={handleOptimizeAts}
                className="w-full btn-secondary text-xs py-2.5 font-bold cursor-pointer"
              >
                Auto-Fix All 4 Flags
              </button>
            )}
          </div>

        </div>

      </div>

    </div>
  );
}
