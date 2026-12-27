import { useState } from 'react';
import { 
  FolderGit2, 
  CheckCircle2, 
  FileCode, 
  Check, 
  Copy, 
  Flame, 
  Sparkles,
  Wand2
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { StudentProfile } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';
import ProjectGeneratorModal from '../components/ProjectGeneratorModal';

export default function Portfolio({ student }: { student: StudentProfile }) {
  const [resumes, setResumes] = useLocalStorage<any[]>('nextstep_resumes', []);
  const [toast, setToast] = useState<string | null>(null);
  const [showReadme, setShowReadme] = useState<string | null>(null);
  const [generatorOpen, setGeneratorOpen] = useState(false);
  const [improvedDescs, setImprovedDescs] = useState<Record<string, string>>({});
  const navigate = useNavigate();

  const showNotification = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const handleImproveDescription = (projId: string, currentDesc: string) => {
    const improved = `Architected and deployed full-stack ${currentDesc.toLowerCase()} featuring role-based authentication, modular component hierarchy, and database query optimization, reducing latency by 35%.`;
    setImprovedDescs(prev => ({ ...prev, [projId]: improved }));
    showNotification("Project description upgraded with quantifiable metrics!");
  };

  const handleAddToResume = (project: any) => {
    if (resumes.length === 0) {
      showNotification("Please create a resume first in Resume Studio.");
      return;
    }
    
    const updatedResumes = [...resumes];
    const resume = updatedResumes[0];
    
    if (!resume.projects.some((p: any) => p.name.toLowerCase() === project.title.toLowerCase())) {
      resume.projects.push({
        name: project.title,
        technologies: project.technologies.join(', '),
        description: [
          improvedDescs[project.id] || project.description,
          'Architected RESTful endpoints, state management, and optimized database indexing.'
        ]
      });
      setResumes(updatedResumes);
      showNotification(`Added "${project.title}" to your resume!`);
    } else {
      showNotification("Project is already on your resume.");
    }
  };

  const generateReadme = (project: any) => {
    return `# ${project.title}

## Overview
${improvedDescs[project.id] || project.description}

## Technologies Used
${project.technologies.map((t: string) => `- ${t}`).join('\n')}

## Setup Instructions
1. Clone the repository: \`git clone https://github.com/mohith/${project.title.toLowerCase().replace(/ /g, '-')}.git\`
2. Install dependencies: \`npm install\`
3. Configure environment: \`cp .env.example .env\`
4. Start local development: \`npm run dev\`

## Key Features & Architecture
- RESTful endpoints with input validation & JWT authentication
- Responsive interface built with React and Tailwind CSS
- Production build optimization with 98+ Lighthouse score
`;
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    showNotification("README copied to clipboard!");
  };

  return (
    <div className="space-y-8 pb-12 animate-in fade-in slide-in-from-bottom-3 duration-500">
      {toast && (
        <div className="fixed top-20 right-8 z-50 bg-[#0E1015] border border-primary/50 text-white px-5 py-3 rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.8)] flex items-center gap-2 font-bold text-xs animate-in slide-in-from-right">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" /> {toast}
        </div>
      )}

      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold mb-3">
            <FolderGit2 className="w-3.5 h-3.5" /> PROOF OF COMPETENCY
          </div>
          <h1 className="text-3xl md:text-4xl font-black text-white tracking-tight">
            Your Proof & Portfolio
          </h1>
          <p className="text-zinc-400 text-sm md:text-base mt-1">
            Showcase verified projects, completed challenges, and evidence to employers.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={() => setGeneratorOpen(true)}
            className="btn-primary py-2.5 px-4 text-xs font-bold cursor-pointer"
          >
            <Sparkles className="w-4 h-4" /> AI Project Generator
          </button>
          <button 
            onClick={() => navigate('/career-challenges')}
            className="btn-secondary py-2.5 px-4 text-xs font-bold cursor-pointer"
          >
            <Flame className="w-4 h-4 text-primary" /> Browse Challenges
          </button>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {student.projects.map(project => {
          const isAddedToResume = resumes[0]?.projects?.some((p: any) => p.name.toLowerCase() === project.title.toLowerCase());
          const displayDesc = improvedDescs[project.id] || project.description;

          return (
            <div 
              key={project.id} 
              className="card-base flex flex-col justify-between p-6 border-white/10 hover:border-primary/40 transition-all group relative overflow-hidden"
            >
              <div>
                {/* Badges row */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-primary/15 text-primary border border-primary/30 flex items-center gap-1">
                    <Flame className="w-3 h-3" /> Verified Proof
                  </span>
                  
                  {isAddedToResume ? (
                    <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full flex items-center gap-1">
                      <Check className="w-3 h-3" /> On Resume
                    </span>
                  ) : (
                    <span className="text-[10px] text-zinc-500 font-semibold">
                      Not on Resume
                    </span>
                  )}
                </div>

                <h3 className="text-xl font-black text-white group-hover:text-primary transition-colors tracking-tight mb-2">
                  {project.title}
                </h3>

                <p className="text-xs text-zinc-300 leading-relaxed mb-4">
                  {displayDesc}
                </p>

                {/* Tech chips */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.technologies.map(t => (
                    <span key={t} className="text-[11px] font-semibold px-2.5 py-0.5 rounded-md bg-white/[0.05] text-zinc-300 border border-white/10">
                      {t}
                    </span>
                  ))}
                </div>

                {/* Evidence & GitHub Proof */}
                <div className="p-3 bg-black/40 border border-white/5 rounded-xl space-y-1.5 mb-5 text-[11px]">
                  <div className="flex items-center justify-between text-zinc-400">
                    <span className="flex items-center gap-1">
                      <FolderGit2 className="w-3.5 h-3.5 text-primary" /> Repository:
                    </span>
                    <span className="text-white font-mono">github.com/mohith/{project.title.toLowerCase().split(' ')[0]}</span>
                  </div>
                  <div className="flex items-center justify-between text-zinc-400">
                    <span>Evidence Status:</span>
                    <span className="text-emerald-400 font-bold">Verified by NextStep ✓</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-white/10 space-y-2">
                <div className="grid grid-cols-2 gap-2">
                  <button 
                    onClick={() => handleImproveDescription(project.id, project.description)}
                    className="btn-secondary text-[11px] py-2 px-2.5 font-bold flex items-center justify-center gap-1 cursor-pointer"
                    title="Rewrite using quantifiable metrics"
                  >
                    <Wand2 className="w-3 h-3 text-primary" /> Polish Bio
                  </button>

                  <button 
                    onClick={() => setShowReadme(showReadme === project.id ? null : project.id)}
                    className="btn-secondary text-[11px] py-2 px-2.5 font-bold flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <FileCode className="w-3 h-3" /> README
                  </button>
                </div>

                <button 
                  onClick={() => handleAddToResume(project)}
                  disabled={isAddedToResume}
                  className={`w-full text-xs py-2 px-4 rounded-xl font-bold transition-all cursor-pointer ${
                    isAddedToResume
                      ? 'bg-white/5 text-zinc-500 border border-white/10 cursor-not-allowed'
                      : 'btn-primary shadow-none'
                  }`}
                >
                  {isAddedToResume ? 'Added to Resume Studio ✓' : '+ Add to Resume'}
                </button>
              </div>

              {/* Readme Drawer */}
              {showReadme === project.id && (
                <div className="mt-4 p-4 rounded-2xl bg-[#08090B] border border-white/15 text-xs font-mono text-zinc-300 space-y-3 animate-in fade-in">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-primary uppercase">README.md Preview</span>
                    <button 
                      onClick={() => copyToClipboard(generateReadme(project))}
                      className="text-[11px] text-zinc-400 hover:text-white flex items-center gap-1 cursor-pointer"
                    >
                      <Copy className="w-3 h-3" /> Copy
                    </button>
                  </div>
                  <pre className="whitespace-pre-wrap text-[10px] leading-relaxed max-h-48 overflow-y-auto">
                    {generateReadme(project)}
                  </pre>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Project Generator Modal */}
      <ProjectGeneratorModal
        isOpen={generatorOpen}
        onClose={() => setGeneratorOpen(false)}
        student={student}
        onAddProject={(newProj) => {
          student.projects.push(newProj);
          showNotification(`"${newProj.title}" added to Your Proof!`);
          setGeneratorOpen(false);
        }}
        onAddToResume={(newProj) => {
          if (resumes.length > 0) {
            resumes[0].projects.push({
              name: newProj.title,
              technologies: newProj.technologies.join(', '),
              description: [newProj.description]
            });
            setResumes([...resumes]);
            showNotification(`"${newProj.title}" added to Resume Studio!`);
          }
          setGeneratorOpen(false);
        }}
      />
    </div>
  );
}
