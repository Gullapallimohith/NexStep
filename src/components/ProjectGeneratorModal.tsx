import { useState } from 'react';
import { X, Sparkles, Calendar, Code2, Plus, Check } from 'lucide-react';
import type { StudentProfile, Project } from '../types';

interface ProjectGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
  student: StudentProfile;
  onAddProject?: (project: Project) => void;
  onAddToResume?: (project: Project) => void;
}

const AVAILABLE_SKILLS = [
  'React', 'Node.js', 'SQL', 'TypeScript', 'Express', 'Docker', 'REST API', 'PostgreSQL', 'MongoDB', 'Tailwind CSS'
];

const PRESET_BLUEPRINTS: Record<string, {
  title: string;
  description: string;
  skills: string[];
  impact: string;
  readinessBoost: number;
  roadmap: { day: string; task: string }[];
}> = {
  default: {
    title: 'Student Expense & Budget Tracker',
    description: 'A full-stack financial management platform designed for college students to track living expenses, split group project costs, and visualize monthly expenditure trends with dynamic charts.',
    skills: ['React', 'Node.js', 'SQL', 'REST API'],
    impact: 'Closes key Full-Stack Developer skill gaps in relational database querying, RESTful endpoints, and responsive state architecture.',
    readinessBoost: 8,
    roadmap: [
      { day: 'Day 1', task: 'Schema Architecture & PostgreSQL table relationships (Users, Categories, Expenses)' },
      { day: 'Day 2', task: 'Express CRUD routes for expense logging and category filtering' },
      { day: 'Day 3', task: 'JWT authentication and secure password hashing middleware' },
      { day: 'Day 4', task: 'React UI scaffolding with transaction table and budget cards' },
      { day: 'Day 5', task: 'Interactive charting with monthly aggregate spend analytics' },
      { day: 'Day 6', task: 'Integration testing for API routes and form validation' },
      { day: 'Day 7', task: 'Docker containerization and production build deployment' }
    ]
  },
  api: {
    title: 'Student Management REST API',
    description: 'A secure backend service featuring role-based access control, academic performance tracking, and automated student enrollment reports with complete OpenAPI/Swagger specifications.',
    skills: ['Node.js', 'Express', 'MongoDB', 'REST API'],
    impact: 'Provides verified backend engineering proof for technical screening rounds.',
    readinessBoost: 8,
    roadmap: [
      { day: 'Day 1', task: 'Boilerplate setup with TypeScript, Express, and ESLint' },
      { day: 'Day 2', task: 'RESTful API routing for students, grades, and faculty' },
      { day: 'Day 3', task: 'Mongoose schema design with indexed query optimization' },
      { day: 'Day 4', task: 'Request payload validation with Zod middleware' },
      { day: 'Day 5', task: 'JWT auth, bearer token verification, and rate limiting' },
      { day: 'Day 6', task: 'Supertest automated test suites for all endpoints' },
      { day: 'Day 7', task: 'Postman collection and live documentation publish' }
    ]
  }
};

export default function ProjectGeneratorModal({
  isOpen,
  onClose,
  student,
  onAddProject,
  onAddToResume
}: ProjectGeneratorModalProps) {
  const [selectedSkills, setSelectedSkills] = useState<string[]>(['React', 'Node.js', 'SQL']);
  const [difficulty, setDifficulty] = useState<'Beginner' | 'Intermediate' | 'Advanced'>('Intermediate');
  const [timeframe, setTimeframe] = useState<'3 Days' | '7 Days' | '14 Days'>('7 Days');
  const [generatedProject, setGeneratedProject] = useState<typeof PRESET_BLUEPRINTS['default'] | null>(null);
  const [addedToPortfolio, setAddedToPortfolio] = useState(false);
  const [addedToResume, setAddedToResume] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  if (!isOpen) return null;

  const toggleSkill = (skill: string) => {
    setSelectedSkills(prev =>
      prev.includes(skill)
        ? prev.filter(s => s !== skill)
        : prev.length < 5 ? [...prev, skill] : prev
    );
  };

  const handleGenerate = () => {
    setIsGenerating(true);
    setAddedToPortfolio(false);
    setAddedToResume(false);

    setTimeout(() => {
      const isBackendFocus = selectedSkills.includes('REST API') || selectedSkills.includes('Express');
      const base = isBackendFocus ? PRESET_BLUEPRINTS.api : PRESET_BLUEPRINTS.default;
      setGeneratedProject({
        ...base,
        skills: selectedSkills.length > 0 ? selectedSkills : base.skills
      });
      setIsGenerating(false);
    }, 450);
  };

  const handleAddToPortfolio = () => {
    if (!generatedProject) return;
    const newProj: Project = {
      id: `gen-${Date.now()}`,
      title: generatedProject.title,
      technologies: generatedProject.skills,
      status: 'In Progress',
      description: generatedProject.description,
      source: 'challenge'
    };
    if (onAddProject) onAddProject(newProj);
    setAddedToPortfolio(true);
  };

  const handleAddToResumeAction = () => {
    if (!generatedProject) return;
    const newProj: Project = {
      id: `gen-${Date.now()}`,
      title: generatedProject.title,
      technologies: generatedProject.skills,
      status: 'In Progress',
      description: generatedProject.description,
      source: 'challenge'
    };
    if (onAddToResume) onAddToResume(newProj);
    setAddedToResume(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-[#0F1117] border border-white/15 rounded-3xl shadow-[0_25px_80px_rgba(0,0,0,0.85)] overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Modal Header */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between bg-white/[0.02]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-primary to-amber-500 flex items-center justify-center text-white shadow-[0_0_20px_rgba(249,115,22,0.35)]">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-black text-white tracking-tight">AI Project Generator</h2>
              <p className="text-xs text-zinc-400">Generate portfolio-grade projects calibrated to {student.targetCareer}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          
          {/* Step 1: Select Skills */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-zinc-400 flex items-center justify-between">
              <span>1. Choose Tech Stack (Pick up to 5)</span>
              <span className="text-primary text-[11px] font-semibold">{selectedSkills.length}/5 selected</span>
            </label>
            <div className="flex flex-wrap gap-2">
              {AVAILABLE_SKILLS.map(skill => {
                const isSelected = selectedSkills.includes(skill);
                return (
                  <button
                    key={skill}
                    onClick={() => toggleSkill(skill)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
                      isSelected
                        ? 'bg-primary/20 text-white border-primary/60 shadow-[0_0_15px_rgba(249,115,22,0.2)]'
                        : 'bg-white/[0.04] text-zinc-400 border-white/10 hover:border-white/20 hover:text-zinc-200'
                    }`}
                  >
                    {isSelected ? '✓ ' : '+ '} {skill}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Difficulty & Time */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                2. Difficulty Level
              </label>
              <div className="grid grid-cols-3 gap-1.5 bg-black/40 p-1 rounded-xl border border-white/10">
                {(['Beginner', 'Intermediate', 'Advanced'] as const).map(diff => (
                  <button
                    key={diff}
                    onClick={() => setDifficulty(diff)}
                    className={`py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                      difficulty === diff
                        ? 'bg-primary text-white font-bold shadow-md'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    {diff}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                3. Time Available
              </label>
              <div className="grid grid-cols-3 gap-1.5 bg-black/40 p-1 rounded-xl border border-white/10">
                {(['3 Days', '7 Days', '14 Days'] as const).map(time => (
                  <button
                    key={time}
                    onClick={() => setTimeframe(time)}
                    className={`py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                      timeframe === time
                        ? 'bg-primary text-white font-bold shadow-md'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Generate Button */}
          <button
            onClick={handleGenerate}
            disabled={isGenerating || selectedSkills.length === 0}
            className="w-full btn-primary py-3 text-sm font-bold shadow-[0_0_25px_rgba(249,115,22,0.3)] disabled:opacity-50 cursor-pointer"
          >
            {isGenerating ? (
              <span className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 animate-spin" /> Generating Blueprint...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <Sparkles className="w-4 h-4" /> GENERATE PROJECT BLUEPRINT →
              </span>
            )}
          </button>

          {/* Generated Result */}
          {generatedProject && (
            <div className="card-base p-5 border-primary/30 bg-white/[0.03] space-y-4 animate-in fade-in slide-in-from-bottom-3 duration-300">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-primary bg-primary/10 border border-primary/25 px-2 py-0.5 rounded">
                    PROPOSED PROJECT
                  </span>
                  <h3 className="text-xl font-black text-white mt-1.5">{generatedProject.title}</h3>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-xs font-bold text-success bg-success/10 border border-success/20 px-2.5 py-1 rounded-md inline-block">
                    +{generatedProject.readinessBoost}% Readiness
                  </span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                {generatedProject.description}
              </p>

              {/* Skills badges */}
              <div className="flex flex-wrap gap-1.5 items-center pt-1">
                <span className="text-[11px] font-bold text-zinc-500 uppercase">Stack:</span>
                {generatedProject.skills.map(s => (
                  <span key={s} className="text-xs font-semibold px-2 py-0.5 rounded-md bg-white/[0.06] text-zinc-200 border border-white/10">
                    {s}
                  </span>
                ))}
              </div>

              {/* Expected Career Impact */}
              <div className="p-3 bg-primary/10 border border-primary/20 rounded-xl">
                <p className="text-xs text-zinc-200">
                  <strong className="text-primary font-bold">Career Impact: </strong>
                  {generatedProject.impact}
                </p>
              </div>

              {/* 7-Day Roadmap */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-primary" /> {timeframe} Execution Roadmap
                </h4>
                <div className="space-y-1.5 bg-black/40 p-3 rounded-xl border border-white/10">
                  {generatedProject.roadmap.map((step, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs">
                      <span className="font-black text-primary shrink-0 w-12">{step.day}:</span>
                      <span className="text-zinc-300">{step.task}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-white/10">
                <button
                  onClick={handleAddToPortfolio}
                  disabled={addedToPortfolio}
                  className={`btn-secondary text-xs py-2.5 font-bold flex items-center justify-center gap-1.5 cursor-pointer ${
                    addedToPortfolio ? 'border-success/40 text-success' : ''
                  }`}
                >
                  {addedToPortfolio ? (
                    <><Check className="w-3.5 h-3.5" /> Added to Your Proof</>
                  ) : (
                    <><Plus className="w-3.5 h-3.5" /> Add to Your Proof</>
                  )}
                </button>

                <button
                  onClick={handleAddToResumeAction}
                  disabled={addedToResume}
                  className={`btn-primary text-xs py-2.5 font-bold flex items-center justify-center gap-1.5 cursor-pointer ${
                    addedToResume ? 'bg-success hover:bg-success text-white' : ''
                  }`}
                >
                  {addedToResume ? (
                    <><Check className="w-3.5 h-3.5" /> Added to Resume</>
                  ) : (
                    <><Code2 className="w-3.5 h-3.5" /> Add to Resume Studio</>
                  )}
                </button>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
