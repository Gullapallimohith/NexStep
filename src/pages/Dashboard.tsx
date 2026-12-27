import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Target, 
  Clock, 
  CheckCircle2, 
  Map as MapIcon, 
  Sparkles,
  Flame,
  Trophy,
  Video,
  Lightbulb,
  CheckSquare,
  Award,
  TrendingUp,
  Briefcase,
  FileText,
  Star,
  BrainCircuit
} from 'lucide-react';
import type { StudentProfile } from '../types';
import { cn } from '../lib/utils';
import { useLocalStorage } from '../hooks/useLocalStorage';
import ProjectGeneratorModal from '../components/ProjectGeneratorModal';

interface DashboardProps {
  student: StudentProfile;
}

interface TaskItem {
  id: number;
  title: string;
  time: string;
  completed: boolean;
}

export default function Dashboard({ student }: DashboardProps) {
  const navigate = useNavigate();
  const [generatorOpen, setGeneratorOpen] = useState(false);

  // What-If Skills state (default all 4 selected for the canonical 48% -> 68% projection)
  const [selectedWhatIf, setSelectedWhatIf] = useState<string[]>(['rest', 'testing', 'docker', 'project']);

  // Today's Plan Tasks state persisted in localStorage
  const [tasks, setTasks] = useLocalStorage<TaskItem[]>('nextstep_today_tasks', [
    { id: 1, title: 'Learn REST API concepts', time: '30 min', completed: true },
    { id: 2, title: 'Practice API challenge', time: '45 min', completed: true },
    { id: 3, title: 'Update resume', time: '20 min', completed: true },
    { id: 4, title: 'Mock interview', time: '30 min', completed: false },
    { id: 5, title: 'Explore new opportunities', time: '20 min', completed: false },
  ]);

  const toggleTask = (id: number) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const completedCount = tasks.filter(t => t.completed).length;

  // What-If calculation (Canonical target: 48% -> 68%)
  const getWhatIfScore = () => {
    if (selectedWhatIf.length === 4) return 68;
    let projected = 48; // Base student readiness
    if (selectedWhatIf.includes('rest')) projected += 4;
    if (selectedWhatIf.includes('testing')) projected += 4;
    if (selectedWhatIf.includes('docker')) projected += 3;
    if (selectedWhatIf.includes('project')) projected += 8;
    return Math.min(100, projected);
  };

  const toggleWhatIfSkill = (id: string) => {
    setSelectedWhatIf(prev => 
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  const whatIfScore = getWhatIfScore();
  const whatIfBoost = whatIfScore - 48;

  // Compact skill indicators (Card 7)
  const compactSkills = [
    { name: 'React', progress: 62, color: '#06B6D4' },
    { name: 'Python', progress: 68, color: '#F59E0B' },
    { name: 'SQL', progress: 71, color: '#10B981' },
    { name: 'Docker', progress: 45, color: '#3B82F6' },
    { name: 'Node.js', progress: 60, color: '#22C55E' },
    { name: 'REST API', progress: 20, color: '#F97316' },
  ];

  return (
    <div className="space-y-3 sm:space-y-3.5 pb-8 animate-in fade-in duration-300">
      
      {/* ============================================================ */}
      {/* 1. HERO SECTION & SLIM STATS STRIP                           */}
      {/* ============================================================ */}
      <section className="space-y-2">
        {/* Main Wide Hero Card (Compact ~160-180px height) */}
        <div className="relative overflow-hidden rounded-xl p-3.5 sm:p-4.5 lg:py-3.5 lg:px-5 border border-white/[0.08] bg-gradient-to-br from-[#121418]/90 via-[#0E1014]/90 to-[#08090B]/95 shadow-[0_10px_30px_rgba(0,0,0,0.3)]">
          {/* Ambient atmospheric glows */}
          <div className="absolute top-0 right-1/3 w-48 h-48 bg-primary/10 rounded-full blur-[80px] pointer-events-none" />
          <div className="absolute bottom-0 right-10 w-48 h-48 bg-cyan/10 rounded-full blur-[90px] pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center relative z-10">
            
            {/* Left Column: Greeting, Headings & CTAs */}
            <div className="lg:col-span-8 space-y-1.5">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/[0.05] border border-white/10 text-zinc-300 text-[11px] font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                GOOD EVENING, {student.name.toUpperCase()} 👋
              </div>

              <h1 className="text-xl sm:text-2xl lg:text-[28px] xl:text-[32px] font-black text-white tracking-tight leading-tight">
                Let's take your{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-amber-400 to-primary font-black">
                  next step.
                </span>
              </h1>

              <p className="text-zinc-300 text-xs sm:text-[13px] leading-snug max-w-lg">
                Your career plan is moving forward. Here's what you should focus on today to accelerate your progress toward <strong className="text-white font-semibold">{student.targetCareer}</strong>.
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-0.5">
                <button
                  onClick={() => navigate('/skills/s5')}
                  className="btn-primary py-1.5 px-3.5 text-xs font-bold shadow-[0_0_15px_rgba(249,115,22,0.30)] cursor-pointer hover:scale-105 active:scale-95 transition-transform"
                >
                  Continue Your Journey →
                </button>
                <button
                  onClick={() => navigate('/career-gps')}
                  className="btn-secondary py-1.5 px-3 text-xs font-semibold cursor-pointer"
                >
                  <MapIcon className="w-3.5 h-3.5 text-primary" /> View Career GPS
                </button>
              </div>
            </div>

            {/* Right Column: Scaled Compact Career Visual */}
            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[190px] aspect-[16/10] rounded-lg overflow-hidden bg-gradient-to-b from-white/[0.03] to-transparent border border-white/10 p-1 flex items-center justify-center group">
                <svg viewBox="0 0 320 240" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <linearGradient id="doorwayGlow" x1="160" y1="20" x2="160" y2="120" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#F97316" stopOpacity="0.8" />
                      <stop offset="0.6" stopColor="#06B6D4" stopOpacity="0.5" />
                      <stop offset="1" stopColor="#08090B" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="stepGlow" x1="100" y1="180" x2="220" y2="100" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#F97316" />
                      <stop offset="1" stopColor="#06B6D4" />
                    </linearGradient>
                    <radialGradient id="portalBeam" cx="160" cy="70" r="80" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#FFFFFF" stopOpacity="0.9" />
                      <stop offset="0.4" stopColor="#F97316" stopOpacity="0.5" />
                      <stop offset="1" stopColor="#08090B" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  <circle cx="160" cy="70" r="70" fill="url(#portalBeam)" />
                  <rect x="135" y="30" width="50" height="90" rx="25" fill="#FFFFFF" fillOpacity="0.1" stroke="#F97316" strokeWidth="2" />
                  <rect x="142" y="38" width="36" height="82" rx="18" fill="#FFFFFF" fillOpacity="0.9" />
                  <path d="M125 125 L195 125 L210 135 L110 135 Z" fill="#06B6D4" fillOpacity="0.4" stroke="#06B6D4" strokeWidth="1.5" />
                  <path d="M105 142 L215 142 L230 154 L90 154 Z" fill="#A855F7" fillOpacity="0.35" stroke="#A855F7" strokeWidth="1.5" />
                  <path d="M85 162 L235 162 L250 176 L70 176 Z" fill="#F97316" fillOpacity="0.4" stroke="#F97316" strokeWidth="1.5" />
                  <path d="M60 186 L260 186 L280 204 L40 204 Z" fill="url(#stepGlow)" fillOpacity="0.3" stroke="#F97316" strokeWidth="2" />
                  <circle cx="160" cy="152" r="6" fill="#FFFFFF" />
                  <path d="M156 160 C156 158, 164 158, 164 160 L165 174 L155 174 Z" fill="#E2E8F0" />
                  <rect x="151" y="162" width="4" height="8" rx="1" fill="#F97316" />
                  <line x1="157" y1="174" x2="153" y2="188" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
                  <line x1="163" y1="174" x2="167" y2="186" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
                <div className="absolute bottom-1 right-1 px-1 rounded bg-black/60 border border-white/10 text-[7.5px] font-bold text-zinc-400">
                  Vision
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Ultra-Compact Stats & Motivation Strip */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-2">
          {/* Motivation Quote (Col 5) */}
          <div className="md:col-span-5 hero-floating-widget py-1.5 px-3 rounded-lg border-primary/30 bg-gradient-to-r from-primary/[0.08] to-transparent flex items-center gap-2">
            <div className="w-5 h-5 rounded bg-primary/20 border border-primary/35 text-primary flex items-center justify-center shrink-0">
              <Sparkles className="w-3 h-3" />
            </div>
            <div className="min-w-0 flex-1 flex items-center gap-1.5">
              <span className="text-xs font-bold text-white truncate">"A better you creates a brighter future."</span>
              <span className="text-[10px] text-primary font-bold shrink-0">Keep going.</span>
            </div>
          </div>

          {/* 3 Compact Stat Badges (Col 7) */}
          <div className="md:col-span-7 grid grid-cols-3 gap-2">
            <div className="hero-floating-widget py-1.5 px-2.5 rounded-lg flex items-center justify-between border-white/[0.08]">
              <span className="text-[10px] font-bold text-zinc-400">Streak</span>
              <div className="flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 text-amber-400" />
                <span className="text-xs sm:text-sm font-black text-white">7 Days</span>
              </div>
            </div>
            <div className="hero-floating-widget py-1.5 px-2.5 rounded-lg flex items-center justify-between border-white/[0.08]">
              <span className="text-[10px] font-bold text-zinc-400">Career XP</span>
              <div className="flex items-center gap-1">
                <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400/20" />
                <span className="text-xs sm:text-sm font-black text-white">{student.careerXP || 780} XP</span>
              </div>
            </div>
            <div className="hero-floating-widget py-1.5 px-2.5 rounded-lg flex items-center justify-between border-white/[0.08]">
              <span className="text-[10px] font-bold text-zinc-400">Rank</span>
              <div className="flex items-center gap-1">
                <Trophy className="w-3.5 h-3.5 text-primary" />
                <span className="text-xs sm:text-sm font-black text-white">#{student.campusRank || 3}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 2. MAIN DASHBOARD GRID: 1fr 1.1fr 1fr BALANCED ROW 1         */}
      {/* ============================================================ */}
      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-[1fr_1.1fr_1fr] gap-3 xl:gap-3.5 items-stretch">
        
        {/* CARD 1 — CAREER READINESS */}
        <div className="card-base p-3.5 sm:p-4 rounded-xl flex flex-col justify-between relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-28 h-28 bg-primary/10 rounded-full blur-2xl pointer-events-none" />

          <div>
            <div className="flex items-center justify-between mb-1">
              <h3 className="text-xs sm:text-sm font-black text-white uppercase tracking-wider">Career Readiness</h3>
              <span className="text-[9.5px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-primary/15 text-primary border border-primary/30">
                Target: 80%
              </span>
            </div>

            {/* Circular Progress (Compact 120px) */}
            <div className="flex flex-col items-center justify-center py-0.5">
              <div className="relative w-[122px] h-[122px] flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
                  <circle cx="60" cy="60" r="48" className="text-zinc-800" strokeWidth="6" fill="none" />
                  <circle 
                    cx="60" cy="60" r="48" 
                    className="text-primary transition-all duration-1000 ease-out" 
                    strokeWidth="6" 
                    fill="none" 
                    strokeDasharray="301" 
                    strokeDashoffset={`${301 - (301 * 48) / 100}`} 
                    strokeLinecap="round" 
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-2xl font-black text-white tracking-tight">48%</span>
                  <span className="text-[8px] uppercase font-extrabold text-primary tracking-widest">READY</span>
                </div>
              </div>

              <div className="text-center mt-0.5">
                <p className="font-bold text-white text-xs sm:text-[13px]">{student.targetCareer}</p>
                <p className="text-[10px] text-zinc-400">Around market average</p>
              </div>
            </div>

            {/* Bottom Metrics: Skills 62%, Projects 54%, Resume 84%, Interview 46% */}
            <div className="grid grid-cols-4 gap-1 pt-2 border-t border-white/[0.08] text-center mt-1.5">
              <div className="bg-white/[0.03] p-1 rounded-md border border-white/5">
                <span className="text-[9px] text-zinc-400 font-bold block">Skills</span>
                <span className="text-xs font-black text-white">62%</span>
              </div>
              <div className="bg-white/[0.03] p-1 rounded-md border border-white/5">
                <span className="text-[9px] text-zinc-400 font-bold block">Projects</span>
                <span className="text-xs font-black text-white">54%</span>
              </div>
              <div className="bg-white/[0.03] p-1 rounded-md border border-white/5">
                <span className="text-[9px] text-zinc-400 font-bold block">Resume</span>
                <span className="text-xs font-black text-white">84%</span>
              </div>
              <div className="bg-white/[0.03] p-1 rounded-md border border-white/5">
                <span className="text-[9px] text-zinc-400 font-bold block">Interview</span>
                <span className="text-xs font-black text-white">46%</span>
              </div>
            </div>
          </div>

          <button 
            onClick={() => navigate('/career-gps')}
            className="w-full btn-secondary text-xs font-bold py-1.5 mt-2 flex items-center justify-center gap-1 cursor-pointer"
          >
            View Details →
          </button>
        </div>

        {/* CARD 2 — YOUR NEXT STEP (Prominent 1.1fr visual anchor with Orange Glow) */}
        <div className="glass-card-highlight p-3.5 sm:p-4 rounded-xl flex flex-col justify-between relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-28 h-28 bg-primary/15 rounded-full blur-2xl pointer-events-none" />

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] font-black uppercase tracking-wider text-primary flex items-center gap-1">
                <Target className="w-3.5 h-3.5" /> YOUR NEXT STEP
              </span>
              <div className="flex items-center gap-1">
                <span className="text-[9px] font-black uppercase tracking-wider bg-primary/20 text-primary border border-primary/30 px-1.5 py-0.5 rounded-full">
                  HIGH IMPACT
                </span>
                <span className="text-[9px] font-bold text-zinc-300 bg-black/40 border border-white/10 px-1.5 py-0.5 rounded-full flex items-center gap-1">
                  <Clock className="w-3 h-3 text-primary" /> 35 MIN
                </span>
              </div>
            </div>

            <h3 className="text-base sm:text-[17px] font-black text-white tracking-tight mb-0.5">
              Complete REST API Design
            </h3>
            <p className="text-xs text-zinc-300 mb-2 leading-snug">
              "REST API Design is currently your biggest skill gap for <strong className="text-white font-semibold">Full-Stack Developer</strong> roles."
            </p>

            {/* Current skill bar 20% */}
            <div className="space-y-1 bg-black/40 p-2 rounded-lg border border-white/10 mb-2">
              <div className="flex justify-between items-center text-xs font-bold">
                <span className="text-[11px] text-zinc-400">Current Skill</span>
                <span className="text-primary font-black">20%</span>
              </div>
              <div className="w-full bg-zinc-900 rounded-full h-1.5 overflow-hidden border border-white/10">
                <div 
                  className="bg-gradient-to-r from-primary to-amber-400 h-full rounded-full transition-all duration-700 shadow-[0_0_10px_rgba(249,115,22,0.4)]"
                  style={{ width: '20%' }}
                />
              </div>
            </div>
          </div>

          <button 
            onClick={() => navigate('/skills/s5')}
            className="w-full btn-primary py-2 text-xs font-black shadow-[0_0_15px_rgba(249,115,22,0.35)] cursor-pointer"
          >
            START NOW →
          </button>
        </div>

        {/* CARD 3 — WHAT IF YOU IMPROVE? (Interactive Projected Readiness) */}
        <div className="card-base md:col-span-2 xl:col-span-1 p-3.5 sm:p-4 rounded-xl flex flex-col justify-between relative overflow-hidden">
          <div>
            <div className="flex items-center gap-1.5 mb-0.5">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              <h3 className="text-xs sm:text-sm font-black text-white uppercase tracking-wider">What if you improve?</h3>
            </div>
            <p className="text-[10.5px] text-zinc-400 mb-1.5">Select skills to see projected readiness.</p>

            <div className="space-y-1 mb-1.5">
              {[
                { id: 'rest', name: 'REST API Design', boost: '+4%' },
                { id: 'testing', name: 'Testing', boost: '+4%' },
                { id: 'docker', name: 'Docker', boost: '+3%' },
                { id: 'project', name: 'Full-Stack Project', boost: '+8%' },
              ].map(item => {
                const isChecked = selectedWhatIf.includes(item.id);
                return (
                  <div
                    key={item.id}
                    onClick={() => toggleWhatIfSkill(item.id)}
                    className={cn(
                      "flex items-center justify-between p-1.5 rounded-md cursor-pointer border transition-all duration-150 text-xs",
                      isChecked 
                        ? "bg-primary/15 border-primary/40 shadow-inner" 
                        : "bg-white/[0.03] border-white/10 hover:border-white/20"
                    )}
                  >
                    <div className="flex items-center gap-1.5">
                      <div className={cn(
                        "w-3 h-3 rounded flex items-center justify-center transition-all",
                        isChecked ? "bg-primary text-white" : "border border-zinc-600 bg-zinc-900"
                      )}>
                        {isChecked && <CheckCircle2 className="w-2 h-2" />}
                      </div>
                      <span className={cn("font-semibold", isChecked ? "text-white" : "text-zinc-300")}>
                        {item.name}
                      </span>
                    </div>
                    <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-1.5 py-0.2 rounded">
                      {item.boost}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-black/40 border border-white/10 p-2 rounded-lg flex items-center justify-between mt-1">
            <div>
              <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-wider block">Current</span>
              <span className="text-sm font-black text-zinc-300">48%</span>
            </div>
            <span className="text-primary font-black text-xs">→</span>
            <div>
              <span className="text-[9px] font-bold text-primary uppercase tracking-wider block">Projected</span>
              <span className="text-base font-black text-white transition-all duration-300">{whatIfScore}%</span>
            </div>
            <span className="text-[10.5px] font-bold text-emerald-400 bg-emerald-500/15 border border-emerald-500/30 px-1.5 py-0.2 rounded">
              +{whatIfBoost}%
            </span>
          </div>
        </div>

      </section>

      {/* ============================================================ */}
      {/* 3. ROW 2: 4-COLUMN COMPACT BALANCED GRID                     */}
      {/* ============================================================ */}
      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3 xl:gap-3.5 items-stretch">
        
        {/* CARD: TODAY'S PLAN */}
        <div className="card-base p-3.5 sm:p-4 rounded-xl flex flex-col justify-between relative overflow-hidden group">
          <div>
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-1.5">
                <CheckSquare className="w-3.5 h-3.5 text-primary" />
                <h3 className="text-xs sm:text-sm font-black text-white uppercase tracking-wider">Today's Plan</h3>
              </div>
              <span className="text-[10px] font-black text-primary bg-primary/10 border border-primary/25 px-2 py-0.5 rounded-full">
                {completedCount}/{tasks.length} completed
              </span>
            </div>
            <p className="text-[10.5px] text-zinc-400 mb-1.5">Actionable tasks for today</p>

            {/* Animated progress bar */}
            <div className="w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden border border-white/10 mb-2">
              <div 
                className="bg-gradient-to-r from-primary to-emerald-400 h-full rounded-full transition-all duration-500"
                style={{ width: `${(completedCount / tasks.length) * 100}%` }}
              />
            </div>

            <div className="space-y-1 max-h-36 overflow-y-auto pr-0.5">
              {tasks.map((task) => (
                <div 
                  key={task.id}
                  onClick={() => toggleTask(task.id)}
                  className={cn(
                    "flex items-center justify-between p-1 rounded-md cursor-pointer border transition-all text-xs",
                    task.completed 
                      ? "bg-white/[0.02] border-white/5 opacity-75" 
                      : "bg-white/[0.04] border-white/10 hover:border-white/20"
                  )}
                >
                  <div className="flex items-center gap-1.5">
                    {task.completed ? (
                      <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                    ) : (
                      <div className="w-3 h-3 rounded border border-zinc-600 bg-zinc-900 shrink-0" />
                    )}
                    <span className={task.completed ? 'line-through text-zinc-500' : 'text-zinc-200 font-medium'}>
                      {task.title}
                    </span>
                  </div>
                  <span className="text-[9px] text-zinc-400 bg-black/40 px-1 py-0.2 rounded shrink-0">
                    {task.time}
                  </span>
                </div>
              ))}
            </div>

            {/* Compact Daily Tip Insight */}
            <div className="mt-2 p-1.5 rounded-lg bg-amber-500/[0.08] border border-amber-500/20 flex items-start gap-1.5">
              <Lightbulb className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
              <p className="text-[11px] text-zinc-300 leading-snug">
                <span className="font-bold text-amber-300">Daily Tip:</span> Spend 30m on REST API concepts.
              </p>
            </div>
          </div>

          <span className="text-[9px] text-zinc-500 pt-1.5 border-t border-white/[0.08] block text-center mt-2">
            Click any task to toggle status
          </span>
        </div>

        {/* CARD: SKILL PROGRESS */}
        <div className="card-base p-3.5 sm:p-4 rounded-xl flex flex-col justify-between relative overflow-hidden group">
          <div>
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-1.5">
                <BrainCircuit className="w-3.5 h-3.5 text-cyan" />
                <h3 className="text-xs sm:text-sm font-black text-white uppercase tracking-wider">Skill Progress</h3>
              </div>
              <button 
                onClick={() => navigate('/skills')}
                className="text-[10px] font-bold text-primary hover:text-primary-hover transition-colors cursor-pointer"
              >
                All Skills →
              </button>
            </div>
            <p className="text-[10.5px] text-zinc-400 mb-1.5">Core stack mastery</p>

            <div className="grid grid-cols-3 gap-1">
              {compactSkills.map((sk) => (
                <div 
                  key={sk.name}
                  onClick={() => navigate('/skills')}
                  className="bg-white/[0.03] border border-white/5 p-1 rounded-lg flex flex-col items-center justify-center text-center cursor-pointer hover:border-white/20 transition-all group/sk"
                >
                  <div className="relative w-8 h-8 mb-0.5">
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 40 40">
                      <circle cx="20" cy="20" r="16" className="text-zinc-800" strokeWidth="3" fill="none" />
                      <circle 
                        cx="20" cy="20" r="16" 
                        stroke={sk.color}
                        strokeWidth="3" 
                        fill="none" 
                        strokeDasharray="100" 
                        strokeDashoffset={`${100 - (100 * sk.progress) / 100}`} 
                        strokeLinecap="round" 
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-[8.5px] font-black text-white">{sk.progress}%</span>
                    </div>
                  </div>
                  <span className="text-[9.5px] font-bold text-zinc-300 truncate w-full group-hover/sk:text-white">{sk.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2 border-t border-white/[0.08] flex items-center justify-between text-[11px] text-zinc-400 mt-2">
            <span>Overall average:</span>
            <span className="text-white font-bold">54% Mastery</span>
          </div>
        </div>

        {/* CARD: PROJECTED READINESS */}
        <div className="card-base p-3.5 sm:p-4 rounded-xl flex flex-col justify-between relative overflow-hidden group">
          <div>
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                <h3 className="text-xs sm:text-sm font-black text-white uppercase tracking-wider">Projected Readiness</h3>
              </div>
              <span className="text-[10px] font-black text-emerald-400 bg-emerald-500/15 border border-emerald-500/30 px-1.5 py-0.5 rounded">
                +20%
              </span>
            </div>
            <div className="flex items-baseline gap-2 mb-1.5">
              <span className="text-xl font-black text-white">68%</span>
              <span className="text-[10.5px] text-zinc-400">target in 4 weeks</span>
            </div>

            {/* Line chart */}
            <div className="bg-black/40 border border-white/10 rounded-lg p-1.5">
              <svg className="w-full h-12" viewBox="0 0 280 70" fill="none">
                <defs>
                  <linearGradient id="readinessGrad" x1="0" y1="0" x2="0" y2="70" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#F97316" stopOpacity="0.4" />
                    <stop offset="1" stopColor="#F97316" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                <path d="M10 55 L75 48 L140 38 L205 24 L270 12 L270 70 L10 70 Z" fill="url(#readinessGrad)" />
                <path d="M10 55 L75 48 L140 38 L205 24 L270 12" stroke="#F97316" strokeWidth="2.5" strokeLinecap="round" />
                
                <circle cx="10" cy="55" r="3" fill="#F97316" />
                <circle cx="75" cy="48" r="2.5" fill="#F97316" />
                <circle cx="140" cy="38" r="2.5" fill="#A855F7" />
                <circle cx="205" cy="24" r="2.5" fill="#06B6D4" />
                <circle cx="270" cy="12" r="3.5" fill="#10B981" stroke="#FFFFFF" strokeWidth="1.5" />
              </svg>

              <div className="flex justify-between text-[8px] font-bold text-zinc-500 pt-0.5">
                <span>Now (48%)</span>
                <span>Wk 1</span>
                <span>Wk 2</span>
                <span>Wk 3</span>
                <span className="text-emerald-400">Wk 4 (68%)</span>
              </div>
            </div>
          </div>

          <button 
            onClick={() => navigate('/career-gps')}
            className="w-full btn-secondary text-xs font-bold py-1.5 mt-2 cursor-pointer"
          >
            View Career GPS Roadmap →
          </button>
        </div>

        {/* CARD: UPCOMING INTERVIEW */}
        <div className="glass-card-purple p-3.5 sm:p-4 rounded-xl flex flex-col justify-between relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-28 h-28 bg-purple/15 rounded-full blur-2xl pointer-events-none" />

          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-purple flex items-center gap-1">
                <Video className="w-3.5 h-3.5" /> Upcoming Interview
              </span>
              <span className="text-[9px] font-bold text-purple bg-purple/15 border border-purple/30 px-1.5 py-0.5 rounded-full">
                Confirmed
              </span>
            </div>

            <h3 className="text-xs sm:text-sm font-black text-white leading-snug">Frontend Developer Intern</h3>
            <p className="text-[11px] font-bold text-purple-300 mb-1.5">@ TechNova</p>

            <div className="grid grid-cols-2 gap-1 p-1.5 bg-black/40 border border-white/10 rounded-lg mb-1 text-xs">
              <div>
                <span className="text-[9px] font-bold text-zinc-500 uppercase block">Timeline</span>
                <span className="font-bold text-white text-[11px]">In 3 days</span>
              </div>
              <div>
                <span className="text-[9px] font-bold text-zinc-500 uppercase block">Time</span>
                <span className="font-bold text-white text-[11px]">10:00 AM</span>
              </div>
            </div>
          </div>

          <button 
            onClick={() => navigate('/interview')}
            className="w-full btn-secondary text-xs py-1.5 font-bold flex items-center justify-center gap-1 border-purple/30 text-purple-200 hover:text-white cursor-pointer mt-2"
          >
            View Details →
          </button>
        </div>

      </section>

      {/* ============================================================ */}
      {/* 4. ROW 3: 3-COLUMN COMPACT BALANCED GRID                     */}
      {/* ============================================================ */}
      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3 xl:gap-3.5 items-stretch">
        
        {/* CARD: CAREER CHALLENGES */}
        <div className="card-base p-3.5 sm:p-4 rounded-xl flex flex-col justify-between relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-28 h-28 bg-primary/10 rounded-full blur-2xl pointer-events-none" />

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5 text-primary" />
                <h3 className="text-xs sm:text-sm font-black text-white uppercase tracking-wider">Career Challenges</h3>
              </div>
              <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-primary/15 text-primary border border-primary/30">
                Weekly Active
              </span>
            </div>

            <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/10 space-y-1.5 mb-2">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-black text-white">Build a Student Management REST API</h4>
                <span className="text-[10px] font-bold text-amber-400 bg-amber-500/10 border border-amber-500/20 px-1.5 py-0.2 rounded-full">
                  +150 XP
                </span>
              </div>
              <p className="text-[11px] text-zinc-300 leading-snug">
                Architect and deploy a full RESTful API with Node.js, Express, and MongoDB.
              </p>
              <div className="space-y-1">
                <div className="flex justify-between text-[9px] font-bold">
                  <span className="text-zinc-400">Progress (5 of 7 steps)</span>
                  <span className="text-primary font-black">71%</span>
                </div>
                <div className="w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden border border-white/10">
                  <div className="bg-gradient-to-r from-primary to-amber-400 h-full rounded-full" style={{ width: '71%' }} />
                </div>
              </div>
              <div className="flex items-center justify-between text-[10px] text-zinc-400 pt-0.5">
                <span>⏱ 2 days remaining</span>
                <span className="text-emerald-400 font-bold">+4% Readiness</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => navigate('/career-challenges')}
            className="w-full btn-secondary text-xs font-bold py-1.5 flex items-center justify-center gap-1 cursor-pointer"
          >
            Continue Challenge →
          </button>
        </div>

        {/* CARD: RECENT ACHIEVEMENTS */}
        <div className="card-base p-3.5 sm:p-4 rounded-xl flex flex-col justify-between relative overflow-hidden group">
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-amber-400" />
                <h3 className="text-xs sm:text-sm font-black text-white uppercase tracking-wider">Recent Achievements</h3>
              </div>
              <span className="text-[10px] font-bold text-amber-400 bg-amber-500/15 border border-amber-500/25 px-2 py-0.5 rounded-full">
                3 Unlocked
              </span>
            </div>

            <div className="space-y-1.5 mb-2">
              <div className="p-1.5 rounded-lg bg-white/[0.03] border border-white/5 flex items-center gap-2">
                <div className="w-6 h-6 rounded bg-primary/20 text-primary flex items-center justify-center shrink-0 font-bold text-[11px]">
                  🏆
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Challenge Starter</h4>
                  <p className="text-[10px] text-zinc-400">Completed your first challenge</p>
                </div>
              </div>

              <div className="p-1.5 rounded-lg bg-white/[0.03] border border-white/5 flex items-center gap-2">
                <div className="w-6 h-6 rounded bg-cyan/20 text-cyan flex items-center justify-center shrink-0 font-bold text-[11px]">
                  ⚡
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Skill Explorer</h4>
                  <p className="text-[10px] text-zinc-400">Explored REST API skills</p>
                </div>
              </div>

              <div className="p-1.5 rounded-lg bg-white/[0.03] border border-white/5 flex items-center gap-2">
                <div className="w-6 h-6 rounded bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0 font-bold text-[11px]">
                  🔥
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">7-Day Streak</h4>
                  <p className="text-[10px] text-zinc-400">Keep up the momentum!</p>
                </div>
              </div>
            </div>
          </div>

          <button 
            onClick={() => navigate('/campus-challenges')}
            className="w-full btn-secondary text-xs font-bold py-1.5 cursor-pointer"
          >
            View Campus Leaderboard →
          </button>
        </div>

        {/* CARD: OPPORTUNITIES */}
        <div className="card-base md:col-span-2 xl:col-span-1 p-3.5 sm:p-4 rounded-xl flex flex-col justify-between relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-28 h-28 bg-cyan/10 rounded-full blur-2xl pointer-events-none" />

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-1.5">
                <Briefcase className="w-3.5 h-3.5 text-cyan" />
                <h3 className="text-xs sm:text-sm font-black text-white uppercase tracking-wider">Opportunities</h3>
              </div>
              <span className="text-[10px] font-bold text-cyan bg-cyan/15 border border-cyan/30 px-2 py-0.5 rounded-full">
                2 High Matches
              </span>
            </div>

            <div className="space-y-1.5 mb-2">
              <div 
                onClick={() => navigate('/opportunities/j1')}
                className="p-1.5 rounded-lg bg-white/[0.03] border border-white/5 hover:border-white/15 transition-all cursor-pointer group/job"
              >
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-white group-hover/job:text-primary transition-colors">
                    Full-Stack Developer Intern
                  </h4>
                  <span className="text-[10px] font-extrabold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-1.5 py-0.2 rounded">
                    82% Match
                  </span>
                </div>
                <div className="flex items-center justify-between text-[10px] text-zinc-400 mt-0.5">
                  <span>TechNova</span>
                  <span>Hyderabad / Remote</span>
                </div>
              </div>

              <div 
                onClick={() => navigate('/opportunities/j2')}
                className="p-1.5 rounded-lg bg-white/[0.03] border border-white/5 hover:border-white/15 transition-all cursor-pointer group/job"
              >
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-white group-hover/job:text-primary transition-colors">
                    Frontend Intern
                  </h4>
                  <span className="text-[10px] font-extrabold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-1.5 py-0.2 rounded">
                    88% Match
                  </span>
                </div>
                <div className="flex items-center justify-between text-[10px] text-zinc-400 mt-0.5">
                  <span>PixelWorks</span>
                  <span>Remote</span>
                </div>
              </div>
            </div>
          </div>

          <button 
            onClick={() => navigate('/opportunities')}
            className="w-full btn-secondary text-xs font-bold py-1.5 cursor-pointer"
          >
            Explore All Opportunities →
          </button>
        </div>

      </section>

      {/* ============================================================ */}
      {/* 5. BOTTOM: QUICK ACTIONS & ASK NEXTSTEP                      */}
      {/* ============================================================ */}
      <section className="space-y-2.5">
        {/* Quick Actions Bar */}
        <div className="card-base p-3 sm:p-3.5 border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div>
            <span className="text-[9px] font-extrabold uppercase tracking-widest text-primary block">
              SHORTCUTS
            </span>
            <h3 className="text-xs sm:text-sm font-black text-white">Quick Actions</h3>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              onClick={() => navigate('/opportunities')}
              className="btn-secondary text-xs py-1.5 px-3 rounded-full font-bold cursor-pointer"
            >
              <Briefcase className="w-3.5 h-3.5 text-primary" /> Explore Jobs
            </button>

            <button
              onClick={() => setGeneratorOpen(true)}
              className="btn-primary text-xs py-1.5 px-3 rounded-full font-bold cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" /> Generate Project
            </button>

            <button
              onClick={() => navigate('/resume')}
              className="btn-secondary text-xs py-1.5 px-3 rounded-full font-bold cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 text-emerald-400" /> Create Resume
            </button>

            <button
              onClick={() => navigate('/interview')}
              className="btn-secondary text-xs py-1.5 px-3 rounded-full font-bold cursor-pointer"
            >
              <Video className="w-3.5 h-3.5 text-purple" /> Interview Prep
            </button>

            <button
              onClick={() => navigate('/career-gps')}
              className="btn-secondary text-xs py-1.5 px-3 rounded-full font-bold cursor-pointer"
            >
              <MapIcon className="w-3.5 h-3.5 text-cyan" /> View Career GPS
            </button>
          </div>
        </div>

        {/* Ask NextStep - Compact AI Career Assistant Banner */}
        <div className="card-base p-3 sm:p-3.5 border-primary/20 bg-gradient-to-r from-primary/[0.08] via-transparent to-cyan/[0.04] flex flex-col md:flex-row items-start md:items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-primary to-amber-500 flex items-center justify-center text-white shadow-[0_0_12px_rgba(249,115,22,0.30)] shrink-0">
              <Sparkles className="w-3.5 h-3.5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h4 className="text-xs sm:text-sm font-black text-white">Ask NextStep AI Career Coach</h4>
                <span className="text-[8px] font-black uppercase px-1.5 py-0.2 rounded-full bg-primary/20 text-primary border border-primary/30">
                  Always Available
                </span>
              </div>
              <p className="text-[11px] text-zinc-300 mt-0.2">
                Get real-time guidance on interview questions, resume review, and skill gap roadmaps.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 w-full md:w-auto">
            <button
              onClick={() => {
                const coachBtn = document.querySelector('button[aria-label="Open AI Career Coach"]') as HTMLButtonElement;
                if (coachBtn) {
                  coachBtn.click();
                }
              }}
              className="btn-primary text-xs py-1.5 px-3 rounded-lg font-bold cursor-pointer whitespace-nowrap w-full md:w-auto"
            >
              Ask Career Question →
            </button>
          </div>
        </div>
      </section>

      {/* AI Project Generator Modal */}
      <ProjectGeneratorModal
        isOpen={generatorOpen}
        onClose={() => setGeneratorOpen(false)}
        student={student}
        onAddProject={(newProj) => {
          student.projects.push(newProj);
          setGeneratorOpen(false);
          navigate('/portfolio');
        }}
        onAddToResume={() => {
          setGeneratorOpen(false);
          navigate('/resume');
        }}
      />

    </div>
  );
}
