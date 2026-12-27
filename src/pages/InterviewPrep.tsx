import { useState } from 'react';
import { 
  MonitorPlay, 
  CheckCircle2, 
  AlertCircle, 
  Video, 
  Settings, 
  User, 
  X, 
  Loader2, 
  Building2
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { mockInterviewQuestions } from '../data/mockData';

export default function InterviewPrep() {
  const navigate = useNavigate();
  const [isStarted, setIsStarted] = useState(false);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [answer, setAnswer] = useState('');
  const [isFinished, setIsFinished] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [interviewType, setInterviewType] = useState('Technical');

  // Company Preparation state
  const [selectedCompany, setSelectedCompany] = useState<'TechNova' | 'PixelWorks' | 'CodeLabs'>('TechNova');

  const questions = mockInterviewQuestions.slice(0, 3);

  const handleStart = (type: string) => {
    setInterviewType(type);
    setIsStarted(true);
    setCurrentQIndex(0);
    setAnswer('');
    setIsFinished(false);
  };

  const handleSubmit = () => {
    if (!answer.trim()) return;
    
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      if (currentQIndex < questions.length - 1) {
        setCurrentQIndex(prev => prev + 1);
        setAnswer('');
      } else {
        setIsFinished(true);
        setIsStarted(false);
      }
    }, 1200);
  };

  // Company target specs
  const companyData = {
    TechNova: {
      role: 'Full-Stack Developer Intern',
      match: 82,
      requiredSkills: ['React', 'Node.js', 'SQL', 'REST API', 'Git'],
      missingSkills: ['REST API Design (20%)', 'Docker (45%)'],
      topics: [
        'React Virtual DOM & State reconciliation',
        'RESTful API status codes & idempotency',
        'SQL indexes and query execution planning',
        'JWT token authentication and security practices'
      ],
      keywords: ['RESTful architecture', 'JWT authentication', 'Mongoose schema', 'Microservices', 'State management']
    },
    PixelWorks: {
      role: 'Frontend Intern',
      match: 88,
      requiredSkills: ['React', 'JavaScript', 'Tailwind', 'HTML/CSS'],
      missingSkills: ['Automated Testing (30%)'],
      topics: [
        'Component lifecycle and useEffect cleanup',
        'Responsive layout techniques & CSS Grid',
        'Lighthouse performance optimization',
        'Accessibility & semantic HTML'
      ],
      keywords: ['Component modularity', 'Tailwind CSS', 'Responsive UI', 'State optimization']
    },
    CodeLabs: {
      role: 'Backend Developer Intern',
      match: 76,
      requiredSkills: ['Node.js', 'SQL', 'REST API', 'Docker'],
      missingSkills: ['REST API Design', 'Docker containerization'],
      topics: [
        'Node.js Event Loop & Non-blocking I/O',
        'Database transactions and ACID properties',
        'Middleware routing and error interception',
        'Docker Compose and container isolation'
      ],
      keywords: ['Express middleware', 'PostgreSQL CTEs', 'Docker compose', 'Unit testing']
    }
  }[selectedCompany];

  if (isFinished) {
    return (
      <div className="max-w-4xl mx-auto space-y-8 py-8 animate-in fade-in zoom-in-95 duration-300">
        <div className="text-center space-y-3 mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-emerald-500/20 text-emerald-400 mb-2 relative">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">Interview Completed!</h1>
          <p className="text-zinc-400 text-sm sm:text-base">
            AI evaluated your responses for the <strong className="text-white">{interviewType}</strong> round.
          </p>
        </div>

        <div className="card-base p-6 md:p-8 space-y-8 border-white/10 relative overflow-hidden">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center">
            <div className="bg-black/40 p-4 rounded-2xl border border-white/5">
              <span className="text-[10px] font-bold text-zinc-500 uppercase block mb-1">Technical</span>
              <span className="text-2xl font-black text-emerald-400">82%</span>
            </div>
            <div className="bg-black/40 p-4 rounded-2xl border border-white/5">
              <span className="text-[10px] font-bold text-zinc-500 uppercase block mb-1">Communication</span>
              <span className="text-2xl font-black text-amber-400">76%</span>
            </div>
            <div className="bg-black/40 p-4 rounded-2xl border border-white/5">
              <span className="text-[10px] font-bold text-zinc-500 uppercase block mb-1">Problem Solving</span>
              <span className="text-2xl font-black text-amber-400">71%</span>
            </div>
            <div className="bg-black/40 p-4 rounded-2xl border border-white/5">
              <span className="text-[10px] font-bold text-zinc-500 uppercase block mb-1">Confidence</span>
              <span className="text-2xl font-black text-emerald-400">65%</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-emerald-500/[0.05] border border-emerald-500/20 p-5 rounded-2xl">
              <h3 className="font-bold text-emerald-400 mb-2 flex items-center gap-1.5 uppercase tracking-wider text-xs">
                <CheckCircle2 className="w-4 h-4" /> Strongest Area
              </h3>
              <p className="text-xs text-zinc-300 leading-relaxed">
                Clear conceptual explanations of React state management and SQL query structuring. Accurate vocabulary with natural delivery.
              </p>
            </div>
            <div className="bg-amber-500/[0.05] border border-amber-500/20 p-5 rounded-2xl">
              <h3 className="font-bold text-amber-400 mb-2 flex items-center gap-1.5 uppercase tracking-wider text-xs">
                <AlertCircle className="w-4 h-4" /> Area to Improve
              </h3>
              <p className="text-xs text-zinc-300 leading-relaxed">
                Structure project anecdotes using the STAR method (Situation, Task, Action, Result) to highlight tangible performance numbers.
              </p>
            </div>
          </div>

          <div className="flex justify-center gap-3 pt-4 border-t border-white/10">
            <button onClick={() => navigate('/dashboard')} className="btn-secondary text-xs py-2.5 px-6 font-bold cursor-pointer">
              BACK TO DASHBOARD
            </button>
            <button onClick={() => setIsFinished(false)} className="btn-primary text-xs py-2.5 px-6 font-bold cursor-pointer">
              PRACTICE ANOTHER ROUND
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-12 animate-in fade-in slide-in-from-bottom-3 duration-500">
      
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold mb-3">
            <Video className="w-3.5 h-3.5" /> AI INTERVIEW PREP & COACH
          </div>
          <h1 className="text-3xl md:text-4xl font-black text-white tracking-tight">
            Master Technical Interviews
          </h1>
          <p className="text-zinc-400 text-sm md:text-base mt-1">
            Simulate realistic technical screens and pinpoint weaknesses before real employer calls.
          </p>
        </div>

        <button 
          onClick={() => handleStart('Technical')} 
          className="btn-primary py-3 px-5 text-xs font-bold cursor-pointer self-start md:self-auto"
        >
          <MonitorPlay className="w-4 h-4" /> START QUICK MOCK
        </button>
      </div>

      {/* 1. INTERVIEW WEAKNESS TRACKER */}
      <div className="glass-card p-6 md:p-8 space-y-6 border-white/10 relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-white/10">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-primary block mb-0.5">
              REAL-TIME PERFORMANCE AUDIT
            </span>
            <h2 className="text-xl font-black text-white">Interview Weakness Tracker</h2>
          </div>
          <span className="text-xs font-bold text-emerald-400 bg-emerald-500/15 border border-emerald-500/30 px-3 py-1 rounded-full">
            Overall Score: 78% • Ready for Screening
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Technical Knowledge', score: 82, status: 'Strong', stroke: '#10B981', note: 'Strong in React & SQL basics' },
            { label: 'Communication', score: 76, status: 'Good', stroke: '#F59E0B', note: 'Clear phrasing; practice STAR' },
            { label: 'Problem Solving', score: 71, status: 'Improving', stroke: '#F59E0B', note: 'Explain architectural trade-offs' },
            { label: 'Confidence', score: 65, status: 'Needs Polish', stroke: '#F97316', note: 'Reduce hesitation in system design' }
          ].map(metric => (
            <div key={metric.label} className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-bold text-zinc-300">{metric.label}</span>
                  <span className="text-xs font-black" style={{ color: metric.stroke }}>{metric.score}%</span>
                </div>
                <div className="w-full bg-zinc-900 rounded-full h-2 overflow-hidden border border-white/5 mb-3">
                  <div 
                    className="h-full rounded-full transition-all duration-700"
                    style={{ width: `${metric.score}%`, backgroundColor: metric.stroke }}
                  />
                </div>
              </div>
              <p className="text-[11px] text-zinc-400">{metric.note}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 2. COMPANY PREPARATION MODULE */}
      <div className="card-base p-6 md:p-8 space-y-6 border-white/10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-primary block mb-0.5">
              TARGET COMPANY ALIGNMENT
            </span>
            <h2 className="text-xl font-black text-white flex items-center gap-2">
              <Building2 className="w-5 h-5 text-primary" /> Company Preparation: {selectedCompany}
            </h2>
          </div>

          <div className="flex items-center gap-2 bg-black/40 p-1 rounded-xl border border-white/10">
            {(['TechNova', 'PixelWorks', 'CodeLabs'] as const).map(comp => (
              <button
                key={comp}
                onClick={() => setSelectedCompany(comp)}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                  selectedCompany === comp
                    ? 'bg-primary text-white shadow-md'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {comp}
              </button>
            ))}
          </div>
        </div>

        {/* Company specs breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Match & Target Role */}
          <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase text-zinc-500">Target Role</span>
              <span className="text-xs font-black text-emerald-400">{companyData.match}% Match</span>
            </div>
            <h3 className="text-base font-black text-white">{companyData.role}</h3>
            
            <div className="space-y-1.5 pt-2 border-t border-white/10">
              <span className="text-[11px] font-bold text-zinc-400 uppercase block">Required Skills</span>
              <div className="flex flex-wrap gap-1">
                {companyData.requiredSkills.map(sk => (
                  <span key={sk} className="text-[11px] font-semibold px-2 py-0.5 rounded bg-white/[0.05] text-zinc-300">
                    {sk}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-1 pt-1">
              <span className="text-[11px] font-bold text-amber-400 uppercase block">Missing Skills</span>
              <p className="text-xs text-zinc-400">{companyData.missingSkills.join(', ')}</p>
            </div>
          </div>

          {/* Core Interview Topics */}
          <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2">
            <span className="text-[10px] font-bold uppercase text-zinc-400 block mb-1">
              High-Frequency Interview Topics
            </span>
            <ul className="space-y-2 text-xs text-zinc-300">
              {companyData.topics.map((top, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                  <span>{top}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Resume Keywords & Action */}
          <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 flex flex-col justify-between space-y-3">
            <div>
              <span className="text-[10px] font-bold uppercase text-zinc-400 block mb-2">
                Resume Keywords to Include
              </span>
              <div className="flex flex-wrap gap-1.5">
                {companyData.keywords.map(kw => (
                  <span key={kw} className="text-xs font-medium px-2.5 py-1 rounded-lg bg-primary/10 text-primary border border-primary/20">
                    {kw}
                  </span>
                ))}
              </div>
            </div>

            <button
              onClick={() => handleStart('Technical')}
              className="w-full btn-primary text-xs py-2.5 font-bold cursor-pointer"
            >
              Start {selectedCompany} Mock Screen →
            </button>
          </div>
        </div>
      </div>

      {/* 3. SIMULATION ROUND CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Technical Screen */}
        <div className="card-base p-6 flex flex-col justify-between group hover:border-primary/50 transition-colors">
          <div>
            <div className="w-11 h-11 bg-primary/15 border border-primary/30 rounded-xl flex items-center justify-center text-primary mb-4 group-hover:scale-105 transition-transform">
              <MonitorPlay className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white mb-1">Technical Screen</h3>
            <p className="text-xs text-zinc-400 mb-5 leading-relaxed">
              Live algorithmic challenges, REST API architectural questions, and React state mechanics.
            </p>
            <div className="text-xs text-zinc-400 space-y-1.5 py-3 border-t border-white/10">
              <div className="flex justify-between"><span>Duration:</span><span className="text-white font-bold">30 Min</span></div>
              <div className="flex justify-between"><span>Questions:</span><span className="text-white font-bold">5 Technical</span></div>
            </div>
          </div>
          <button onClick={() => handleStart('Technical')} className="w-full btn-primary text-xs py-2.5 font-bold mt-4 cursor-pointer">
            START SESSION →
          </button>
        </div>

        {/* Behavioral */}
        <div className="card-base p-6 flex flex-col justify-between group hover:border-primary/50 transition-colors">
          <div>
            <div className="w-11 h-11 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-white mb-4 group-hover:scale-105 transition-transform">
              <User className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white mb-1">Behavioral STAR</h3>
            <p className="text-xs text-zinc-400 mb-5 leading-relaxed">
              Master the STAR method for teamwork conflicts, debugging challenges, and leadership situations.
            </p>
            <div className="text-xs text-zinc-400 space-y-1.5 py-3 border-t border-white/10">
              <div className="flex justify-between"><span>Duration:</span><span className="text-white font-bold">45 Min</span></div>
              <div className="flex justify-between"><span>Questions:</span><span className="text-white font-bold">6 Situational</span></div>
            </div>
          </div>
          <button onClick={() => handleStart('Behavioral')} className="w-full btn-secondary text-xs py-2.5 font-bold mt-4 cursor-pointer">
            START SESSION →
          </button>
        </div>

        {/* System Design */}
        <div className="card-base p-6 flex flex-col justify-between group hover:border-primary/50 transition-colors">
          <div>
            <div className="w-11 h-11 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-white mb-4 group-hover:scale-105 transition-transform">
              <Settings className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white mb-1">System Design</h3>
            <p className="text-xs text-zinc-400 mb-5 leading-relaxed">
              High-level architecture, database indexing, caching strategies, and REST API endpoints.
            </p>
            <div className="text-xs text-zinc-400 space-y-1.5 py-3 border-t border-white/10">
              <div className="flex justify-between"><span>Duration:</span><span className="text-white font-bold">60 Min</span></div>
              <div className="flex justify-between"><span>Questions:</span><span className="text-white font-bold">1 Architecture</span></div>
            </div>
          </div>
          <button onClick={() => handleStart('System Design')} className="w-full btn-secondary text-xs py-2.5 font-bold mt-4 cursor-pointer">
            START SESSION →
          </button>
        </div>

      </div>

      {/* FULL SCREEN INTERACTIVE INTERVIEW MODAL */}
      {isStarted && (
        <div className="fixed inset-0 z-50 bg-[#08090B]/98 backdrop-blur-2xl flex flex-col animate-in zoom-in-95 duration-200">
          {/* Header */}
          <div className="p-4 sm:p-5 border-b border-white/10 flex items-center justify-between bg-black/40">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-danger animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-wider text-white">
                Live {interviewType} Screen • Question {currentQIndex + 1} of {questions.length}
              </span>
            </div>

            <button 
              onClick={() => setIsStarted(false)}
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-zinc-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Main Question & Answer Frame */}
          <div className="flex-1 max-w-4xl w-full mx-auto p-4 sm:p-8 flex flex-col justify-between overflow-y-auto">
            <div className="space-y-6">
              <div className="p-6 rounded-3xl bg-white/[0.04] border border-white/10 shadow-2xl">
                <span className="text-[10px] font-black uppercase tracking-widest text-primary block mb-2">
                  QUESTION {currentQIndex + 1}
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-white leading-relaxed">
                  "{questions[currentQIndex]}"
                </h2>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-zinc-400 flex items-center justify-between">
                  <span>Your Answer</span>
                  <span className="text-[11px] text-zinc-500">Be concise and provide technical rationale</span>
                </label>
                <textarea
                  rows={7}
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  placeholder="Type your response here or speak clearly..."
                  className="w-full bg-[#0E1016] border border-white/15 rounded-2xl p-4 text-sm text-white focus:outline-none focus:border-primary/60 transition-all resize-none"
                />
              </div>
            </div>

            <div className="pt-6 border-t border-white/10 flex items-center justify-between">
              <span className="text-xs text-zinc-500">
                Evaluation criteria: Accuracy, Depth, STAR Clarity
              </span>

              <button
                onClick={handleSubmit}
                disabled={isProcessing || !answer.trim()}
                className="btn-primary py-3 px-8 text-xs font-bold disabled:opacity-40 cursor-pointer shadow-lg"
              >
                {isProcessing ? (
                  <span className="flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" /> Evaluating Answer...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    {currentQIndex < questions.length - 1 ? 'SUBMIT & NEXT QUESTION →' : 'FINISH INTERVIEW →'}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
