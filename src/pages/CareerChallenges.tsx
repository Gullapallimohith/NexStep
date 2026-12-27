import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Target, 
  Clock, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  Calendar, 
  Award, 
  X, 
  ChevronRight, 
  FileText, 
  FolderGit2, 
  Flame, 
  TrendingUp,
  Check
} from 'lucide-react';
import type { StudentProfile, CareerChallenge, ResumeData } from '../types';
import { useChallenges } from '../hooks/useChallenges';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { cn } from '../lib/utils';

interface CareerChallengesProps {
  student: StudentProfile;
  setStudent: (s: StudentProfile | ((val: StudentProfile) => StudentProfile)) => void;
}

export default function CareerChallenges({ student, setStudent }: CareerChallengesProps) {
  const navigate = useNavigate();
  const { 
    challenges, 
    startChallenge, 
    toggleStep, 
    submitChallenge, 
    addChallengeToResume 
  } = useChallenges();

  const [resumes, setResumes] = useLocalStorage<ResumeData[]>('nextstep_resumes', []);
  const [activeTab, setActiveTab] = useState<'Recommended' | 'Technical' | 'Resume' | 'Interview' | 'Career' | 'Completed'>('Recommended');
  const [selectedChallenge, setSelectedChallenge] = useState<CareerChallenge | null>(null);
  const [completionResult, setCompletionResult] = useState<{
    challenge: CareerChallenge;
    xpGained: number;
    readinessGained: number;
    skillsImproved: { name: string; boost: number }[];
  } | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Filter challenges according to tab
  const filteredChallenges = challenges.filter(c => {
    if (activeTab === 'Completed') return c.status === 'completed';
    if (activeTab === 'Recommended') return c.status !== 'completed' || c.isWeeklyFeatured;
    return c.category.toLowerCase() === activeTab.toLowerCase();
  });

  // Current active challenge being viewed in detail modal
  const activeDetailChallenge = selectedChallenge 
    ? challenges.find(c => c.id === selectedChallenge.id) || selectedChallenge 
    : null;

  const handleOpenDetail = (challenge: CareerChallenge) => {
    setSelectedChallenge(challenge);
  };

  const handleToggleStep = (stepId: number) => {
    if (!activeDetailChallenge) return;
    toggleStep(activeDetailChallenge.id, stepId);
    showToast(`Roadmap step updated`);
  };

  const handleSubmit = (challenge: CareerChallenge) => {
    const result = submitChallenge(challenge.id, student, setStudent);
    if (result) {
      setCompletionResult(result);
      setSelectedChallenge(null);
      showToast(`🎉 Challenge completed! +${result.xpGained} XP earned.`);
    }
  };

  const handleAddToResumeAction = (challenge: CareerChallenge) => {
    const res = addChallengeToResume(challenge, resumes, setResumes);
    showToast(res.message);
    if (res.success) {
      setTimeout(() => navigate('/resume'), 1000);
    }
  };

  const handleAddToProofAction = (challenge: CareerChallenge) => {
    // Project is already added in submitChallenge, show toast and navigate
    showToast(`"${challenge.title}" is saved in Your Proof portfolio!`);
    setTimeout(() => navigate('/portfolio'), 800);
  };

  const tabs: Array<'Recommended' | 'Technical' | 'Resume' | 'Interview' | 'Career' | 'Completed'> = [
    'Recommended',
    'Technical',
    'Resume',
    'Interview',
    'Career',
    'Completed'
  ];

  return (
    <div className="space-y-8 pb-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-20 right-6 z-50 bg-zinc-900 border border-primary/40 text-white px-5 py-3 rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.8)] flex items-center gap-3 animate-in slide-in-from-top-3">
          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
            <Sparkles className="w-4 h-4" />
          </div>
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider mb-3">
            <Flame className="w-3.5 h-3.5" /> Practical Career Milestones
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Career Challenges
          </h1>
          <p className="text-zinc-400 text-lg mt-1">
            Turn your skills into real career proof. Complete structured, real-world tasks with measurable progress.
          </p>
        </div>

        {/* Quick Stats Badges */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="card-base px-4 py-2.5 flex items-center gap-3 bg-zinc-900/80 border-zinc-800">
            <div className="w-9 h-9 rounded-xl bg-primary/20 text-primary flex items-center justify-center font-black">
              ⚡
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">Career XP</p>
              <p className="text-lg font-black text-white">{student.careerXP} XP</p>
            </div>
          </div>

          <div className="card-base px-4 py-2.5 flex items-center gap-3 bg-zinc-900/80 border-zinc-800">
            <div className="w-9 h-9 rounded-xl bg-success/20 text-success flex items-center justify-center font-black">
              ✓
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">Completed</p>
              <p className="text-lg font-black text-white">{student.challengesCompleted} Done</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-card-border pb-3 overflow-x-auto custom-scrollbar">
        {tabs.map(tab => {
          const count = tab === 'Completed'
            ? challenges.filter(c => c.status === 'completed').length
            : tab === 'Recommended'
              ? challenges.filter(c => c.status !== 'completed' || c.isWeeklyFeatured).length
              : challenges.filter(c => c.category.toLowerCase() === tab.toLowerCase()).length;

          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center gap-2 shrink-0",
                activeTab === tab 
                  ? "bg-primary text-white shadow-[0_0_20px_rgba(249,115,22,0.25)]" 
                  : "text-zinc-400 hover:text-white hover:bg-card border border-transparent"
              )}
            >
              {tab}
              <span className={cn(
                "text-xs px-2 py-0.5 rounded-full font-bold",
                activeTab === tab ? "bg-white/20 text-white" : "bg-zinc-800 text-zinc-400"
              )}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Challenge Cards Grid */}
      {filteredChallenges.length === 0 ? (
        <div className="card-base p-12 text-center space-y-4 border-dashed border-zinc-800">
          <div className="w-16 h-16 rounded-2xl bg-zinc-900 border border-zinc-800 text-zinc-500 flex items-center justify-center mx-auto text-2xl">
            🎯
          </div>
          <h3 className="text-xl font-bold text-white">No challenges found</h3>
          <p className="text-zinc-400 text-sm max-w-sm mx-auto">
            You don't have any challenges under this filter yet. Check back soon or switch tabs!
          </p>
          <button onClick={() => setActiveTab('Recommended')} className="btn-primary mx-auto text-xs">
            VIEW RECOMMENDED
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredChallenges.map(challenge => {
            const isCompleted = challenge.status === 'completed';
            const inProgress = challenge.status === 'in_progress';
            const completedStepCount = challenge.steps.filter(s => s.completed).length;

            return (
              <div 
                key={challenge.id}
                className={cn(
                  "card-base p-6 flex flex-col justify-between transition-all duration-300 group hover:border-primary/40 relative overflow-hidden",
                  challenge.isWeeklyFeatured ? "border-primary/30 shadow-[0_0_25px_rgba(249,115,22,0.08)]" : ""
                )}
              >
                {challenge.isWeeklyFeatured && (
                  <div className="absolute top-0 right-0 bg-primary/20 text-primary border-b border-l border-primary/30 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider rounded-bl-xl flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> Weekly Featured
                  </div>
                )}

                <div>
                  {/* Category & Difficulty */}
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-zinc-900 text-zinc-300 border border-zinc-800">
                      {challenge.category}
                    </span>
                    <span className={cn(
                      "text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md border",
                      challenge.difficulty === 'Beginner' ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" :
                      challenge.difficulty === 'Intermediate' ? "bg-amber-500/10 text-amber-400 border-amber-500/20" :
                      "bg-rose-500/10 text-rose-400 border-rose-500/20"
                    )}>
                      {challenge.difficulty}
                    </span>
                    <span className="text-[10px] font-bold text-zinc-500 flex items-center gap-1 ml-auto">
                      <Clock className="w-3 h-3" /> {challenge.duration}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 
                    onClick={() => handleOpenDetail(challenge)}
                    className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors cursor-pointer leading-snug"
                  >
                    {challenge.title}
                  </h3>

                  {/* Impact preview */}
                  <p className="text-zinc-400 text-sm mb-4 line-clamp-2 leading-relaxed">
                    {challenge.whyItMatters}
                  </p>

                  {/* Skills Chips */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {challenge.skills.map(skill => (
                      <span 
                        key={skill}
                        className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-zinc-900/80 text-zinc-300 border border-zinc-800/80"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Progress & Reward Footer */}
                <div className="pt-4 border-t border-zinc-800/60 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-zinc-400 font-medium">
                      {isCompleted ? (
                        <span className="text-success font-bold flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Completed
                        </span>
                      ) : (
                        <span>{completedStepCount}/{challenge.steps.length} days completed</span>
                      )}
                    </span>
                    <span className="font-bold text-primary flex items-center gap-1 bg-primary/10 border border-primary/20 px-2 py-0.5 rounded">
                      +{challenge.rewardXP} XP
                    </span>
                  </div>

                  {/* Progress bar */}
                  <div className="w-full bg-zinc-900 rounded-full h-2 overflow-hidden border border-zinc-800">
                    <div 
                      className={cn(
                        "h-2 rounded-full transition-all duration-500",
                        isCompleted ? "bg-success" : "bg-primary"
                      )}
                      style={{ width: `${challenge.progress}%` }}
                    ></div>
                  </div>

                  {/* Card Action Buttons */}
                  <div className="pt-2">
                    {isCompleted ? (
                      <div className="grid grid-cols-2 gap-2">
                        <button 
                          onClick={() => handleOpenDetail(challenge)}
                          className="btn-secondary text-xs py-2 px-3 font-semibold"
                        >
                          View Details
                        </button>
                        <button 
                          onClick={() => handleAddToResumeAction(challenge)}
                          className="btn-primary text-xs py-2 px-3 font-semibold shadow-none"
                        >
                          Add to Resume
                        </button>
                      </div>
                    ) : inProgress ? (
                      <button 
                        onClick={() => handleOpenDetail(challenge)}
                        className="w-full btn-primary text-xs py-2.5 font-bold flex items-center justify-center gap-2 group-hover:shadow-[0_0_20px_rgba(249,115,22,0.3)] transition-all"
                      >
                        Continue Challenge ({challenge.progress}%) <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    ) : (
                      <button 
                        onClick={() => {
                          startChallenge(challenge.id);
                          handleOpenDetail(challenge);
                        }}
                        className="w-full btn-secondary hover:btn-primary hover:border-transparent text-xs py-2.5 font-bold flex items-center justify-center gap-2 transition-all"
                      >
                        Start Challenge <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Challenge Detail Modal */}
      {activeDetailChallenge && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-card border border-card-border rounded-3xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl animate-in zoom-in-95 duration-200">
            
            {/* Modal Header */}
            <div className="p-6 md:p-8 border-b border-card-border bg-gradient-to-r from-card to-zinc-950 flex justify-between items-start">
              <div className="space-y-2 max-w-xl">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-zinc-900 text-zinc-300 border border-zinc-800">
                    {activeDetailChallenge.category}
                  </span>
                  <span className={cn(
                    "text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-md border",
                    activeDetailChallenge.difficulty === 'Beginner' ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" :
                    activeDetailChallenge.difficulty === 'Intermediate' ? "bg-amber-500/10 text-amber-400 border-amber-500/20" :
                    "bg-rose-500/10 text-rose-400 border-rose-500/20"
                  )}>
                    {activeDetailChallenge.difficulty}
                  </span>
                  <span className="text-xs font-bold text-zinc-400 flex items-center gap-1 ml-2">
                    <Clock className="w-3.5 h-3.5" /> {activeDetailChallenge.duration}
                  </span>
                </div>
                <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
                  {activeDetailChallenge.title}
                </h2>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  {activeDetailChallenge.proofDescription}
                </p>
              </div>

              <button 
                onClick={() => setSelectedChallenge(null)}
                className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white flex items-center justify-center transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Scrollable Body */}
            <div className="p-6 md:p-8 overflow-y-auto space-y-8 custom-scrollbar">
              
              {/* Rewards & Stats Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-zinc-950 p-4 rounded-2xl border border-zinc-800">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">XP Reward</p>
                  <p className="text-xl font-black text-primary">+{activeDetailChallenge.rewardXP} XP</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">Readiness Boost</p>
                  <p className="text-xl font-black text-success">+{activeDetailChallenge.readinessBoost}%</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">Estimated Time</p>
                  <p className="text-xl font-black text-white">{activeDetailChallenge.duration}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">Status</p>
                  <p className="text-xl font-black text-white capitalize">
                    {activeDetailChallenge.status === 'completed' ? 'Completed' : 
                     activeDetailChallenge.status === 'in_progress' ? `${activeDetailChallenge.progress}%` : 'Not Started'}
                  </p>
                </div>
              </div>

              {/* WHY THIS CHALLENGE MATTERS */}
              <div className="bg-primary/5 border border-primary/20 p-5 rounded-2xl space-y-2">
                <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-wider">
                  <Target className="w-4 h-4" /> Why This Challenge Matters
                </div>
                <p className="text-zinc-200 text-sm leading-relaxed font-medium">
                  "{activeDetailChallenge.whyItMatters}"
                </p>
                <p className="text-zinc-400 text-xs mt-1">
                  Career Impact: {activeDetailChallenge.careerImpact}
                </p>
              </div>

              {/* Skills Developed */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-2">
                  <Award className="w-4 h-4 text-primary" /> Skills Developed & Verified
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeDetailChallenge.skills.map(s => (
                    <span key={s} className="px-3 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800 text-sm font-semibold text-zinc-200 flex items-center gap-1.5 shadow-sm">
                      <CheckCircle2 className="w-3.5 h-3.5 text-success" /> {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* Roadmap */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-lg font-bold text-white flex items-center gap-2">
                      <Calendar className="w-5 h-5 text-primary" />
                      {activeDetailChallenge.durationDays}-Day Career Roadmap
                    </h4>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      Check off each day as you finish your work. Progress updates in real-time.
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-xl font-black text-white">{activeDetailChallenge.progress}%</span>
                    <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Completed</p>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="w-full bg-zinc-900 rounded-full h-2.5 overflow-hidden border border-zinc-800">
                  <div 
                    className="bg-gradient-to-r from-primary to-amber-500 h-2.5 rounded-full transition-all duration-300"
                    style={{ width: `${activeDetailChallenge.progress}%` }}
                  ></div>
                </div>

                {/* Step List */}
                <div className="space-y-3 pt-2">
                  {activeDetailChallenge.steps.map(step => (
                    <div 
                      key={step.id}
                      onClick={() => handleToggleStep(step.id)}
                      className={cn(
                        "p-4 rounded-2xl border transition-all duration-200 cursor-pointer flex items-start gap-4 group",
                        step.completed 
                          ? "bg-zinc-900/60 border-zinc-800/80 text-zinc-300" 
                          : "bg-zinc-900/20 border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900/50"
                      )}
                    >
                      {/* Checkbox */}
                      <button 
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleToggleStep(step.id);
                        }}
                        className={cn(
                          "w-6 h-6 rounded-lg flex items-center justify-center transition-all duration-200 shrink-0 mt-0.5 border",
                          step.completed 
                            ? "bg-success border-success text-white" 
                            : "bg-zinc-900 border-zinc-700 group-hover:border-primary text-transparent"
                        )}
                      >
                        <Check className="w-4 h-4 stroke-[3]" />
                      </button>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className={cn(
                            "text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded",
                            step.completed ? "bg-zinc-800 text-zinc-400" : "bg-primary/20 text-primary"
                          )}>
                            Day {step.day}
                          </span>
                          <h5 className={cn(
                            "font-bold text-sm",
                            step.completed ? "line-through text-zinc-400" : "text-white"
                          )}>
                            {step.title}
                          </h5>
                        </div>
                        <p className="text-xs text-zinc-400 leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Modal Footer Actions */}
            <div className="p-6 border-t border-card-border bg-card flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="text-xs text-zinc-400 font-medium text-center sm:text-left">
                {activeDetailChallenge.status === 'completed' ? (
                  <span className="text-success font-bold flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" /> This challenge has been completed and verified!
                  </span>
                ) : (
                  <span>Check all steps to submit and earn +{activeDetailChallenge.rewardXP} XP</span>
                )}
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button 
                  onClick={() => setSelectedChallenge(null)}
                  className="btn-secondary text-xs py-2.5 px-4 flex-1 sm:flex-initial"
                >
                  Close
                </button>

                {activeDetailChallenge.status === 'not_started' ? (
                  <button 
                    onClick={() => startChallenge(activeDetailChallenge.id)}
                    className="btn-primary text-xs py-2.5 px-5 flex-1 sm:flex-initial"
                  >
                    Start Challenge
                  </button>
                ) : activeDetailChallenge.status === 'completed' ? (
                  <button 
                    onClick={() => handleAddToResumeAction(activeDetailChallenge)}
                    className="btn-primary text-xs py-2.5 px-5 flex items-center gap-2 flex-1 sm:flex-initial"
                  >
                    <FileText className="w-4 h-4" /> Add to Resume
                  </button>
                ) : (
                  <button 
                    onClick={() => handleSubmit(activeDetailChallenge)}
                    className={cn(
                      "text-xs py-2.5 px-6 font-bold rounded-xl flex items-center justify-center gap-2 transition-all flex-1 sm:flex-initial",
                      activeDetailChallenge.progress >= 70
                        ? "btn-primary shadow-[0_0_25px_rgba(249,115,22,0.4)]"
                        : "btn-secondary text-zinc-400 hover:text-white"
                    )}
                  >
                    <Sparkles className="w-4 h-4" /> Submit Challenge
                  </button>
                )}
              </div>
            </div>

          </div>
        </div>
      )}

      {/* Completion Celebration Modal */}
      {completionResult && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-lg animate-in fade-in duration-300">
          <div className="bg-card border-2 border-primary/40 rounded-3xl w-full max-w-xl p-8 space-y-6 text-center relative overflow-hidden shadow-[0_0_80px_rgba(249,115,22,0.2)] animate-in zoom-in-95 duration-300">
            <div className="absolute -top-20 -right-20 w-52 h-52 bg-primary/20 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-20 -left-20 w-52 h-52 bg-success/20 rounded-full blur-3xl"></div>

            {/* Icon */}
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-primary to-amber-500 flex items-center justify-center mx-auto text-4xl shadow-[0_0_30px_rgba(249,115,22,0.4)] animate-bounce">
              🏆
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-primary bg-primary/10 border border-primary/20 px-3 py-1 rounded-full">
                Milestone Reached
              </span>
              <h2 className="text-3xl font-black text-white tracking-tight">
                Challenge Completed!
              </h2>
              <p className="text-zinc-300 text-sm max-w-md mx-auto">
                Outstanding work! You finished <span className="text-white font-bold">{completionResult.challenge.title}</span> and created real career proof.
              </p>
            </div>

            {/* Reward Summary Card */}
            <div className="bg-zinc-950 p-5 rounded-2xl border border-zinc-800 space-y-4 text-left">
              <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                <span className="text-sm font-medium text-zinc-400">Career XP Earned</span>
                <span className="text-lg font-black text-primary">+{completionResult.xpGained} XP</span>
              </div>

              <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                <div>
                  <span className="text-sm font-medium text-zinc-400 block">Career Readiness Score</span>
                  <span className="text-[11px] text-zinc-500">Your readiness increased because you added verified practical evidence.</span>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-xs text-zinc-400 line-through mr-1.5">{student.readinessScore - completionResult.readinessGained}%</span>
                  <span className="text-lg font-black text-success">→ {student.readinessScore}%</span>
                </div>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2">Skills Improved:</p>
                <div className="flex flex-wrap gap-2">
                  {completionResult.skillsImproved.map(si => (
                    <span key={si.name} className="px-3 py-1 rounded-lg bg-zinc-900 border border-zinc-800 text-xs font-bold text-white flex items-center gap-1.5">
                      <TrendingUp className="w-3.5 h-3.5 text-success" />
                      {si.name} <span className="text-success">+{si.boost}%</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 pt-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button 
                  onClick={() => {
                    handleAddToProofAction(completionResult.challenge);
                    setCompletionResult(null);
                  }}
                  className="btn-primary text-xs py-3 font-bold flex items-center justify-center gap-2"
                >
                  <FolderGit2 className="w-4 h-4" /> Add to Your Proof
                </button>

                <button 
                  onClick={() => {
                    handleAddToResumeAction(completionResult.challenge);
                    setCompletionResult(null);
                  }}
                  className="btn-secondary hover:bg-zinc-800 text-xs py-3 font-bold flex items-center justify-center gap-2"
                >
                  <FileText className="w-4 h-4" /> Add to Resume
                </button>
              </div>

              <button 
                onClick={() => setCompletionResult(null)}
                className="text-xs font-semibold text-zinc-500 hover:text-white transition-colors"
              >
                Dismiss
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
