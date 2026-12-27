import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Save, Printer, Sparkles, Target, Briefcase, Zap, CheckCircle2, ChevronDown, ChevronUp, Edit3, AlertTriangle } from 'lucide-react';
import type { StudentProfile, ResumeData } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { calculateATSScore, getAISuggestion } from '../utils/coreLogic';
import { cn } from '../lib/utils';

export default function ResumeEditor({ student, setStudent }: { student: StudentProfile, setStudent: any }) {
  const navigate = useNavigate();
  const [resumes, setResumes] = useLocalStorage<ResumeData[]>('nextstep_resumes', []);
  const [targetJob] = useLocalStorage<any>('nextstep_target_job', null);
  
  const [resume, setResume] = useState<ResumeData | null>(null);
  const [atsResult, setAtsResult] = useState<any>(null);
  const [toast, setToast] = useState<string | null>(null);
  
  const [activeSection, setActiveSection] = useState<string>('Summary');
  const [aiSuggestions, setAiSuggestions] = useState<Record<string, string>>({});

  useEffect(() => {
    if (resumes.length > 0 && !resume) {
      setResume(resumes[0]);
    }
  }, [resumes, resume]);

  useEffect(() => {
    if (resume) {
      const result = calculateATSScore(resume, targetJob);
      setAtsResult(result);
    }
  }, [resume, targetJob]);

  if (!resume) return <div>Loading...</div>;

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const handleSave = () => {
    const updated = resumes.map(r => r.id === resume.id ? resume : r);
    setResumes(updated);
    showToast("Resume saved successfully");
  };

  const handlePrint = () => {
    window.print();
  };

  const requestAiSuggestion = (input: string, key: string) => {
    const suggestion = getAISuggestion(input);
    setAiSuggestions(prev => ({ ...prev, [key]: suggestion }));
  };

  const acceptAiSuggestion = (key: string, section: 'projects' | 'experience', itemIndex: number, descIndex: number) => {
    const suggestion = aiSuggestions[key];
    if (section === 'projects') {
      const newP = [...resume.projects];
      newP[itemIndex].description[descIndex] = suggestion;
      setResume({...resume, projects: newP});
    } else {
      const newE = [...resume.experience];
      newE[itemIndex].description[descIndex] = suggestion;
      setResume({...resume, experience: newE});
    }
    discardAiSuggestion(key);
    showToast("AI suggestion applied");
  };

  const discardAiSuggestion = (key: string) => {
    const newSuggestions = { ...aiSuggestions };
    delete newSuggestions[key];
    setAiSuggestions(newSuggestions);
  };

  const handleOptimizeForJob = () => {
    if (!targetJob) return;
    let updatedResume = { ...resume };
    let changed = false;
    targetJob.requiredSkills.forEach((skill: string) => {
      if (!updatedResume.skills.includes(skill)) {
        updatedResume.skills.push(skill);
        changed = true;
      }
    });
    if (changed) {
      setResume(updatedResume);
      setStudent({...student, atsScore: 91});
      showToast("Optimized for target job! ATS score increased.");
    }
  };

  const handleFixAll = () => {
    const updated = { ...resume };
    if (updated.skills.length < 5) updated.skills.push("Docker", "CI/CD", "Testing");
    if (updated.experience.length === 0) {
      updated.experience.push({
        role: "Software Engineering Intern",
        company: "Tech StartUp",
        duration: "May 2024 - Aug 2024",
        description: ["Developed features using React and Node.js", "Improved performance by 20%"]
      });
    }
    setResume(updated);
    showToast("Resume improved successfully.");
  };

  const AccordionSection = ({ title, id, children }: { title: string, id: string, children: React.ReactNode }) => {
    const isActive = activeSection === id;
    return (
      <div className="card-base overflow-hidden transition-all duration-300">
        <button 
          onClick={() => setActiveSection(isActive ? '' : id)}
          className="w-full p-4 px-6 flex items-center justify-between hover:bg-zinc-800/30 transition-colors"
        >
          <span className="font-bold text-white tracking-wide">{title}</span>
          {isActive ? <ChevronUp className="w-5 h-5 text-zinc-500" /> : <ChevronDown className="w-5 h-5 text-zinc-500" />}
        </button>
        {isActive && (
          <div className="p-6 pt-2 border-t border-zinc-800/50 bg-zinc-950/20 space-y-4 animate-in slide-in-from-top-2">
            {children}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="h-[calc(100vh-5rem)] flex flex-col -m-4 md:-m-8 bg-background animate-in fade-in">
      {toast && (
        <div className="fixed top-24 right-8 z-50 bg-success text-white px-5 py-3 rounded-xl shadow-[0_10px_40px_rgba(34,197,94,0.3)] animate-in slide-in-from-right flex items-center gap-2 font-bold">
          <CheckCircle2 className="w-5 h-5" /> {toast}
        </div>
      )}

      {/* Topbar */}
      <div className="h-16 border-b border-card-border bg-card px-6 flex items-center justify-between shrink-0 shadow-sm z-10 print:hidden">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/resume')} className="text-zinc-400 hover:text-white transition">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            <Edit3 className="w-4 h-4 text-zinc-500" />
            <input 
              type="text" 
              value={resume.title}
              onChange={e => setResume({...resume, title: e.target.value})}
              className="bg-transparent text-white font-bold text-xl outline-none w-64 border-b border-transparent focus:border-primary/50 px-1 rounded-t transition-all"
            />
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={handleSave} className="btn-secondary text-sm py-2 px-4 flex items-center gap-2">
            <Save className="w-4 h-4" /> SAVE
          </button>
          <button onClick={handlePrint} className="btn-primary text-sm py-2 px-4 flex items-center gap-2">
            <Printer className="w-4 h-4" /> PRINT / DOWNLOAD
          </button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel - Editor */}
        <div className="w-full lg:w-[45%] xl:w-[40%] border-r border-card-border bg-background overflow-y-auto p-6 hidden lg:flex flex-col gap-6 print:hidden custom-scrollbar">
          
          {targetJob && (
            <div className="bg-gradient-to-br from-primary/10 to-transparent border border-primary/20 p-5 rounded-2xl shadow-inner relative overflow-hidden">
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/20 rounded-full blur-3xl"></div>
              <h3 className="font-bold text-white mb-2 flex items-center gap-2 relative z-10">
                <Target className="w-4 h-4 text-primary" /> Job Specific Optimization
              </h3>
              <p className="text-sm text-zinc-300 mb-5 font-medium relative z-10">Targeting: {targetJob.title} at {targetJob.company}</p>
              
              <div className="flex items-center justify-between mb-5 bg-zinc-950/80 p-4 rounded-xl border border-zinc-800/50 relative z-10 shadow-inner">
                <div className="flex flex-col">
                  <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Current Match</span>
                  <span className="text-xl font-bold text-white">68%</span>
                </div>
                <Zap className="w-6 h-6 text-primary animate-pulse" />
                <div className="flex flex-col items-end">
                  <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Projected</span>
                  <span className="text-xl font-bold text-success">87%</span>
                </div>
              </div>
              
              <button onClick={handleOptimizeForJob} className="w-full btn-primary text-sm py-3 flex justify-center items-center gap-2 relative z-10">
                <Sparkles className="w-4 h-4" /> APPLY AI OPTIMIZATIONS
              </button>
            </div>
          )}

          {atsResult && (
            <div className="card-base overflow-hidden">
              <div className="p-5 border-b border-card-border flex justify-between items-center bg-zinc-900/50">
                <span className="font-bold text-white flex items-center gap-2 tracking-widest uppercase text-xs">
                  <Briefcase className="w-4 h-4 text-primary" /> ATS SCORER
                </span>
                <span className={cn(
                  "text-2xl font-black",
                  atsResult.score >= 80 ? "text-success" : "text-warning"
                )}>{atsResult.score} / 100</span>
              </div>
              
              <div className="p-5 space-y-4">
                {Object.entries(atsResult.breakdown).map(([key, val]: [string, any]) => (
                  <div key={key} className="flex items-center gap-4">
                    <span className="text-xs text-zinc-400 w-20 capitalize font-bold tracking-wider">{key}</span>
                    <div className="flex-1 h-2 bg-zinc-800 rounded-full overflow-hidden">
                      <div className={cn(
                        "h-full rounded-full transition-all duration-1000",
                        val >= 80 ? "bg-success" : val >= 50 ? "bg-warning" : "bg-danger"
                      )} style={{width: `${val}%`}}></div>
                    </div>
                    <span className="text-sm font-bold text-white w-8 text-right">{val}%</span>
                  </div>
                ))}
              </div>

              {atsResult.improvements.length > 0 && (
                <div className="p-5 border-t border-card-border bg-warning/5">
                  <p className="text-[10px] text-warning font-bold mb-4 uppercase tracking-widest flex items-center gap-2">
                    <AlertTriangle className="w-3 h-3" /> {atsResult.improvements.length} Suggested Improvements
                  </p>
                  <ul className="space-y-3 mb-5">
                    {atsResult.improvements.slice(0,3).map((imp: string, i: number) => (
                      <li key={i} className="text-xs font-medium text-zinc-300 flex items-start gap-2 leading-relaxed">
                        <div className="w-1.5 h-1.5 rounded-full bg-warning mt-1 shrink-0"></div> {imp}
                      </li>
                    ))}
                  </ul>
                  <button onClick={handleFixAll} className="w-full text-xs font-bold text-warning border border-warning/30 hover:bg-warning/10 py-3 rounded-lg transition shadow-sm">
                    FIX ALL ISSUES
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Form Sections */}
          <div className="space-y-4 pb-8">
            <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-6 flex items-center gap-2">
               Resume Content
            </h3>

            <AccordionSection title="Template Design" id="Template">
              <div className="grid grid-cols-2 gap-3">
                {['Modern', 'Minimal', 'Professional', 'Tech'].map(t => (
                  <button 
                    key={t}
                    onClick={() => setResume({...resume, template: t as any})}
                    className={cn(
                      "py-3 text-sm rounded-xl border-2 transition-all font-bold",
                      resume.template === t ? "bg-primary/10 border-primary text-primary shadow-[0_0_15px_rgba(249,115,22,0.15)]" : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-700"
                    )}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </AccordionSection>
            
            <AccordionSection title="Contact Information" id="Contact">
              <div className="grid grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Full Name</label>
                  <input 
                    type="text" value={resume.contact.name} 
                    onChange={e => setResume({...resume, contact: {...resume.contact, name: e.target.value}})}
                    className="input-base text-sm"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Email</label>
                  <input 
                    type="email" value={resume.contact.email} 
                    onChange={e => setResume({...resume, contact: {...resume.contact, email: e.target.value}})}
                    className="input-base text-sm"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Phone</label>
                  <input 
                    type="text" value={resume.contact.phone} 
                    onChange={e => setResume({...resume, contact: {...resume.contact, phone: e.target.value}})}
                    className="input-base text-sm"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Location</label>
                  <input 
                    type="text" value={resume.contact.location} 
                    onChange={e => setResume({...resume, contact: {...resume.contact, location: e.target.value}})}
                    className="input-base text-sm"
                  />
                </div>
              </div>
            </AccordionSection>

            <AccordionSection title="Professional Summary" id="Summary">
              <textarea 
                value={resume.summary} 
                onChange={e => setResume({...resume, summary: e.target.value})}
                className="input-base text-sm w-full min-h-[140px] resize-y"
              />
            </AccordionSection>

            <AccordionSection title="Projects" id="Projects">
              <div className="space-y-6">
                {resume.projects.map((proj, pIdx) => (
                  <div key={pIdx} className="p-5 bg-zinc-950/50 border border-zinc-800/80 rounded-xl space-y-5">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Project Name</label>
                        <input 
                          type="text" value={proj.name} 
                          onChange={(e) => {
                            const newP = [...resume.projects];
                            newP[pIdx].name = e.target.value;
                            setResume({...resume, projects: newP});
                          }}
                          className="input-base text-sm w-full"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Technologies</label>
                        <input 
                          type="text" value={proj.technologies} 
                          onChange={(e) => {
                            const newP = [...resume.projects];
                            newP[pIdx].technologies = e.target.value;
                            setResume({...resume, projects: newP});
                          }}
                          className="input-base text-sm w-full"
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <label className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Bullet Points</label>
                      {proj.description.map((desc, dIdx) => {
                        const key = `proj-${pIdx}-desc-${dIdx}`;
                        return (
                          <div key={dIdx} className="relative space-y-2">
                            <div className="relative">
                              <textarea 
                                value={desc}
                                onChange={(e) => {
                                  const newP = [...resume.projects];
                                  newP[pIdx].description[dIdx] = e.target.value;
                                  setResume({...resume, projects: newP});
                                }}
                                className="input-base text-sm w-full pr-28 min-h-[90px]"
                              />
                              <button 
                                onClick={() => requestAiSuggestion(desc, key)}
                                className="absolute right-3 top-3 text-[10px] bg-zinc-800/80 hover:bg-zinc-700 text-white font-bold tracking-wider uppercase px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors border border-zinc-700 shadow-sm"
                              >
                                <Sparkles className="w-3 h-3 text-primary" /> Improve
                              </button>
                            </div>
                            
                            {/* Inline AI Suggestion Popover */}
                            {aiSuggestions[key] && (
                              <div className="bg-primary/5 border border-primary/20 rounded-xl p-4 animate-in fade-in slide-in-from-top-2">
                                <div className="flex items-center gap-2 mb-3">
                                  <Sparkles className="w-4 h-4 text-primary" />
                                  <span className="text-[10px] font-bold text-primary uppercase tracking-widest">AI Suggestion</span>
                                </div>
                                <p className="text-sm text-zinc-300 font-medium leading-relaxed mb-4">"{aiSuggestions[key]}"</p>
                                <div className="flex gap-2">
                                  <button onClick={() => acceptAiSuggestion(key, 'projects', pIdx, dIdx)} className="bg-primary text-white hover:bg-primary-hover font-bold rounded-lg px-4 py-2 text-xs transition-colors shadow-sm">ACCEPT</button>
                                  <button onClick={() => discardAiSuggestion(key)} className="bg-zinc-800 hover:bg-zinc-700 text-white font-bold rounded-lg px-4 py-2 text-xs transition-colors">DISCARD</button>
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </AccordionSection>

          </div>
        </div>

        {/* Right Panel - Live Preview */}
        <div className="flex-1 bg-zinc-900 overflow-y-auto flex justify-center items-start p-8 print-area print:p-0 print:bg-white print:block custom-scrollbar">
          
          <div 
            className="bg-white shadow-2xl print:shadow-none relative origin-top mx-auto overflow-hidden transition-all duration-500"
            style={{ width: '210mm', minHeight: '297mm' }}
          >
            <div className={cn(
              "p-[20mm] text-zinc-900 h-full min-h-[297mm]",
              resume.template === 'Modern' ? "font-sans" : 
              resume.template === 'Minimal' ? "font-serif text-zinc-800" :
              resume.template === 'Professional' ? "font-serif text-black" :
              "font-sans"
            )}>
              
              {/* Tech Template */}
              {resume.template === 'Tech' ? (
                <div className="flex gap-[10mm] h-full min-h-[257mm]">
                  <div className="w-[35%] bg-slate-50 p-[8mm] -ml-[20mm] -mt-[20mm] -mb-[20mm] border-r border-slate-200">
                    <h1 className="text-3xl font-black text-slate-900 tracking-tight leading-none mb-8 mt-4">{resume.contact.name}</h1>
                    
                    <div className="space-y-8">
                      <div>
                        <h2 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">Contact</h2>
                        <div className="text-xs text-slate-600 space-y-2 flex flex-col font-medium">
                          <span>{resume.contact.email}</span>
                          <span>{resume.contact.phone}</span>
                          <span>{resume.contact.location}</span>
                          <span className="text-slate-500">{resume.contact.linkedin}</span>
                        </div>
                      </div>
                      
                      <div>
                        <h2 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">Skills</h2>
                        <div className="flex flex-wrap gap-1.5">
                          {resume.skills.map(skill => (
                            <span key={skill} className="bg-slate-200 text-slate-700 text-[9px] px-2 py-1 rounded-sm font-bold uppercase tracking-widest">{skill}</span>
                          ))}
                        </div>
                      </div>

                      {resume.education.length > 0 && (
                        <div>
                          <h2 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">Education</h2>
                          {resume.education.map((edu, idx) => (
                            <div key={idx} className="mb-3">
                              <h3 className="font-bold text-slate-800 text-xs mb-1">{edu.degree}</h3>
                              <p className="text-[11px] text-slate-500 mb-0.5">{edu.institution}</p>
                              <span className="text-[10px] text-slate-400 font-medium">{edu.year}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="w-[65%] pr-[5mm]">
                     {resume.summary && (
                      <div className="mb-8">
                        <p className="text-xs text-slate-700 leading-relaxed font-medium">{resume.summary}</p>
                      </div>
                    )}
                    
                    {resume.experience.length > 0 && (
                      <div className="mb-8">
                        <h2 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-5 border-b-2 border-slate-100 pb-2">Experience</h2>
                        <div className="space-y-6">
                          {resume.experience.map((exp, idx) => (
                            <div key={idx}>
                              <div className="flex justify-between items-baseline mb-1">
                                <h3 className="font-bold text-slate-800 text-sm">{exp.role}</h3>
                                <span className="text-[10px] text-primary font-bold uppercase tracking-wider">{exp.duration}</span>
                              </div>
                              <h4 className="text-xs font-bold text-slate-400 mb-3 uppercase tracking-wider">{exp.company}</h4>
                              <ul className="list-disc list-outside ml-4 text-xs text-slate-600 space-y-1.5 font-medium leading-relaxed">
                                {exp.description.map((desc, dIdx) => (
                                  <li key={dIdx}>{desc}</li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {resume.projects.length > 0 && (
                      <div className="mb-6">
                        <h2 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-5 border-b-2 border-slate-100 pb-2">Projects</h2>
                        <div className="space-y-6">
                          {resume.projects.map((proj, idx) => (
                            <div key={idx}>
                              <div className="flex justify-between items-baseline mb-1">
                                <h3 className="font-bold text-slate-800 text-sm">{proj.name}</h3>
                              </div>
                              <h4 className="text-[10px] font-bold text-slate-400 mb-3 uppercase tracking-widest">{proj.technologies}</h4>
                              <ul className="list-disc list-outside ml-4 text-xs text-slate-600 space-y-1.5 font-medium leading-relaxed">
                                {proj.description.map((desc, dIdx) => (
                                  <li key={dIdx}>{desc}</li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                /* Standard 1-Column Layouts */
                <>
                  <div className={cn(
                    "mb-8 pb-6 text-center",
                    resume.template === 'Modern' ? "border-b-4 border-primary" : 
                    resume.template === 'Professional' ? "border-b-2 border-black" : 
                    "border-b border-zinc-200"
                  )}>
                    <h1 className={cn(
                      "text-4xl font-black tracking-tight uppercase mb-3",
                      resume.template === 'Modern' ? "text-zinc-900" : "text-black tracking-widest"
                    )}>{resume.contact.name}</h1>
                    <div className={cn(
                      "text-xs flex flex-wrap justify-center gap-x-4 gap-y-1.5 font-bold uppercase tracking-wider",
                      resume.template === 'Minimal' ? "text-zinc-500" : "text-zinc-700"
                    )}>
                      <span>{resume.contact.email}</span>
                      <span className="text-zinc-300">•</span>
                      <span>{resume.contact.phone}</span>
                      <span className="text-zinc-300">•</span>
                      <span>{resume.contact.location}</span>
                      <span className="text-zinc-300">•</span>
                      <span className="text-zinc-500">{resume.contact.linkedin}</span>
                    </div>
                  </div>

                  {resume.summary && (
                    <div className="mb-8">
                      <h2 className={cn(
                        "text-sm font-bold uppercase tracking-widest mb-4 border-b pb-2",
                        resume.template === 'Modern' ? "text-primary border-primary/20" : "text-black border-black/10"
                      )}>Professional Summary</h2>
                      <p className={cn(
                        "text-xs leading-relaxed font-medium",
                        resume.template === 'Minimal' ? "text-zinc-600" : "text-zinc-800"
                      )}>{resume.summary}</p>
                    </div>
                  )}

                  {resume.experience.length > 0 && (
                    <div className="mb-8">
                      <h2 className={cn(
                        "text-sm font-bold uppercase tracking-widest mb-4 border-b pb-2",
                        resume.template === 'Modern' ? "text-primary border-primary/20" : "text-black border-black/10"
                      )}>Experience</h2>
                      <div className="space-y-5">
                        {resume.experience.map((exp, idx) => (
                          <div key={idx}>
                            <div className="flex justify-between items-baseline mb-1">
                              <h3 className="font-bold text-sm text-black">{exp.role}</h3>
                              <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">{exp.duration}</span>
                            </div>
                            <h4 className="text-xs font-bold text-zinc-600 uppercase tracking-widest mb-3">{exp.company}</h4>
                            <ul className={cn(
                              "list-disc list-outside ml-4 text-xs space-y-1.5 font-medium leading-relaxed",
                              resume.template === 'Minimal' ? "text-zinc-600" : "text-zinc-800"
                            )}>
                              {exp.description.map((desc, dIdx) => (
                                <li key={dIdx} className="pl-1">{desc}</li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {resume.projects.length > 0 && (
                    <div className="mb-8">
                      <h2 className={cn(
                        "text-sm font-bold uppercase tracking-widest mb-4 border-b pb-2",
                        resume.template === 'Modern' ? "text-primary border-primary/20" : "text-black border-black/10"
                      )}>Projects</h2>
                      <div className="space-y-5">
                        {resume.projects.map((proj, idx) => (
                          <div key={idx}>
                            <div className="flex justify-between items-baseline mb-1">
                              <h3 className="font-bold text-sm text-black">{proj.name}</h3>
                            </div>
                            <h4 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-3">{proj.technologies}</h4>
                            <ul className={cn(
                              "list-disc list-outside ml-4 text-xs space-y-1.5 font-medium leading-relaxed",
                              resume.template === 'Minimal' ? "text-zinc-600" : "text-zinc-800"
                            )}>
                              {proj.description.map((desc, dIdx) => (
                                <li key={dIdx} className="pl-1">{desc}</li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {resume.skills.length > 0 && (
                    <div className="mb-8">
                      <h2 className={cn(
                        "text-sm font-bold uppercase tracking-widest mb-4 border-b pb-2",
                        resume.template === 'Modern' ? "text-primary border-primary/20" : "text-black border-black/10"
                      )}>Skills</h2>
                      <p className={cn(
                        "text-xs leading-relaxed font-medium uppercase tracking-wider",
                        resume.template === 'Minimal' ? "text-zinc-600" : "text-zinc-800"
                      )}>
                        {resume.skills.join(' • ')}
                      </p>
                    </div>
                  )}

                  {resume.education.length > 0 && (
                    <div className="mb-6">
                      <h2 className={cn(
                        "text-sm font-bold uppercase tracking-widest mb-4 border-b pb-2",
                        resume.template === 'Modern' ? "text-primary border-primary/20" : "text-black border-black/10"
                      )}>Education</h2>
                      <div className="space-y-3">
                        {resume.education.map((edu, idx) => (
                          <div key={idx} className="flex justify-between items-baseline mb-1">
                            <div>
                              <h3 className="font-bold text-sm text-black mb-1">{edu.institution}</h3>
                              <p className="text-xs font-medium text-zinc-600">{edu.degree}</p>
                            </div>
                            <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">{edu.year}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
