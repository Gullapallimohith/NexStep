import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, ChevronLeft, Sparkles, X, CheckCircle2 } from 'lucide-react';

interface DemoStep {
  step: number;
  title: string;
  route: string;
  stage: string;
  description: string;
  keyMetric: string;
}

const DEMO_STEPS: DemoStep[] = [
  {
    step: 1,
    title: "1. Student Dashboard",
    route: "/dashboard",
    stage: "OVERVIEW",
    description: "Mohith starts with 48% Career Readiness for Full-Stack Developer roles. The dashboard immediately answers 'What should I do next?': complete REST API Design.",
    keyMetric: "Initial Readiness: 48% • Top Gap: REST API (20%)"
  },
  {
    step: 2,
    title: "2. Career Discovery",
    route: "/career-discovery",
    stage: "DISCOVER",
    description: "Students explore their interests, technical strengths, and project preferences through interactive questions to discover optimal tech careers.",
    keyMetric: "4 Questions • AI Career Fit Analysis"
  },
  {
    step: 3,
    title: "3. Career Recommendation",
    route: "/career-discovery",
    stage: "DISCOVER",
    description: "NextStep calculates a 91% match for Full-Stack Developer based on Mohith's React and SQL skills, with an explicit breakdown of missing gaps.",
    keyMetric: "Full-Stack Developer: 91% Match"
  },
  {
    step: 4,
    title: "4. Career GPS Roadmap",
    route: "/career-gps",
    stage: "PLAN",
    description: "The personalized Career GPS outlines a 5-phase pathway from Foundation to Application, showing exact milestones required to reach hiring readiness.",
    keyMetric: "Estimated: 24 days to 70%+ Readiness"
  },
  {
    step: 5,
    title: "5. Skill Mastery & Evidence",
    route: "/skills",
    stage: "LEARN",
    description: "Every skill tracks progress, impact level, and verified evidence (assessments, projects, challenges) so students build concrete proof.",
    keyMetric: "React 82% (Verified) • REST API 20% (High Gap)"
  },
  {
    step: 6,
    title: "6. Career Challenge",
    route: "/career-challenges",
    stage: "PRACTICE & BUILD",
    description: "Students execute structured real-world challenges like 'Build a Student Management REST API' with a 7-day roadmap, XP rewards, and automatic skill proof.",
    keyMetric: "+150 XP • +8% REST API Boost • +4% Readiness"
  },
  {
    step: 7,
    title: "7. Project Generator",
    route: "/portfolio",
    stage: "BUILD",
    description: "Students choose their stack, difficulty, and timeframe to generate production-ready projects with day-by-day roadmaps and portfolio export.",
    keyMetric: "Student Management REST API & Expense Tracker"
  },
  {
    step: 8,
    title: "8. Your Proof (Portfolio)",
    route: "/portfolio",
    stage: "PROVE",
    description: "Verified projects and completed career challenges are showcased here with auto-generated READMEs, GitHub links, and 1-click 'Add to Resume'.",
    keyMetric: "3 Verified Projects • Concrete Skill Evidence"
  },
  {
    step: 9,
    title: "9. Resume Studio",
    route: "/resume",
    stage: "OPTIMIZE",
    description: "Students build role-targeted tech resumes with 4 modern templates, profile auto-fill, and live ATS preview.",
    keyMetric: "Initial ATS Score: 68%"
  },
  {
    step: 10,
    title: "10. ATS Optimization & AI Rewriter",
    route: "/resume",
    stage: "OPTIMIZE",
    description: "Simulated ATS optimization boosts the resume score from 68% to 87%, fixing 4 red flags and rewriting bullet points with quantifiable STAR metrics.",
    keyMetric: "ATS Score: 68% ➔ 87% (+19% Boost)"
  },
  {
    step: 11,
    title: "11. Job Match & Opportunities",
    route: "/opportunities",
    stage: "APPLY",
    description: "NextStep matches Mohith with TechNova's Full-Stack Intern role with an 82% match breakdown across Skills, Projects, Resume, and Interview.",
    keyMetric: "TechNova Full-Stack Intern: 82% Match"
  },
  {
    step: 12,
    title: "12. Application Readiness",
    route: "/opportunities",
    stage: "APPLY",
    description: "Prominent 'Am I Ready to Apply?' audit provides actionable green checks for Resume (91%) and Skills (82%), with 3 remaining actions.",
    keyMetric: "Application Readiness: 74% (3 Days to Apply)"
  },
  {
    step: 13,
    title: "13. Interview Prep & Weakness Tracker",
    route: "/interview",
    stage: "PRACTICE",
    description: "Simulate AI technical interviews and track performance across Technical (82%), Communication (76%), Problem Solving (71%), and Confidence (65%).",
    keyMetric: "Interview Score: 78% • TechNova Specific Prep"
  },
  {
    step: 14,
    title: "14. Final Career Readiness",
    route: "/dashboard",
    stage: "GET HIRED",
    description: "With challenges completed, verified proof built, optimized resume, and interview prep, Mohith's overall Career Readiness reaches 78%!",
    keyMetric: "Final Readiness: 78% • Ready for TechNova Application"
  }
];

interface DemoTourModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function DemoTourModal({ isOpen, onClose }: DemoTourModalProps) {
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const navigate = useNavigate();

  if (!isOpen) return null;

  const currentStep = DEMO_STEPS[currentStepIdx];
  const progressPercent = Math.round(((currentStepIdx + 1) / DEMO_STEPS.length) * 100);

  const goToStep = (newIdx: number) => {
    if (newIdx >= 0 && newIdx < DEMO_STEPS.length) {
      setCurrentStepIdx(newIdx);
      navigate(DEMO_STEPS[newIdx].route);
    }
  };

  return (
    <div className="fixed top-20 right-4 sm:right-8 z-50 w-[calc(100vw-2rem)] sm:w-[460px] bg-[#0E1016]/95 backdrop-blur-2xl border border-primary/40 rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.8),0_0_30px_rgba(249,115,22,0.15)] overflow-hidden animate-in fade-in slide-in-from-top-4 duration-300">
      
      {/* Progress Bar Header */}
      <div className="w-full bg-white/5 h-1.5">
        <div 
          className="bg-gradient-to-r from-primary to-amber-400 h-1.5 transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <div className="p-5">
        {/* Top Control Bar */}
        <div className="flex items-center justify-between gap-3 mb-3">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-widest text-primary bg-primary/10 border border-primary/25 px-2 py-0.5 rounded-md">
              STAGE: {currentStep.stage}
            </span>
            <span className="text-xs font-bold text-zinc-400">
              {currentStepIdx + 1} / {DEMO_STEPS.length}
            </span>
          </div>

          <button
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close Demo Walkthrough"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Title & Description */}
        <div className="mb-4">
          <h3 className="text-lg font-black text-white tracking-tight mb-1.5 flex items-center gap-2">
            {currentStep.title}
          </h3>
          <p className="text-xs text-zinc-300 leading-relaxed">
            {currentStep.description}
          </p>
        </div>

        {/* Key Metric Pill */}
        <div className="bg-primary/10 border border-primary/25 rounded-xl p-2.5 mb-4 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-primary shrink-0" />
          <span className="text-xs font-bold text-white tracking-wide">
            {currentStep.keyMetric}
          </span>
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between gap-3 pt-2 border-t border-white/10">
          <button
            onClick={() => goToStep(currentStepIdx - 1)}
            disabled={currentStepIdx === 0}
            className="btn-secondary py-2 px-3.5 text-xs font-semibold disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" /> BACK
          </button>

          <div className="flex items-center gap-1.5 overflow-x-auto max-w-[160px] py-1">
            {DEMO_STEPS.map((s, i) => (
              <button
                key={s.step}
                onClick={() => goToStep(i)}
                className={`w-2 h-2 rounded-full transition-all cursor-pointer ${
                  i === currentStepIdx ? 'w-5 bg-primary' : 'bg-white/20 hover:bg-white/40'
                }`}
                aria-label={`Go to step ${s.step}`}
              />
            ))}
          </div>

          <button
            onClick={() => {
              if (currentStepIdx < DEMO_STEPS.length - 1) {
                goToStep(currentStepIdx + 1);
              } else {
                onClose();
              }
            }}
            className="btn-primary py-2 px-4 text-xs font-bold cursor-pointer"
          >
            {currentStepIdx < DEMO_STEPS.length - 1 ? (
              <>NEXT <ChevronRight className="w-3.5 h-3.5 ml-0.5" /></>
            ) : (
              <>FINISH DEMO <CheckCircle2 className="w-3.5 h-3.5 ml-0.5" /></>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
