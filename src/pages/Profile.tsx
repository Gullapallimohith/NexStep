import { useNavigate } from 'react-router-dom';
import { User, Mail, GraduationCap, Target, Settings, LogOut, CheckCircle2, ChevronRight, Edit2, Flame, Trophy } from 'lucide-react';
import type { StudentProfile } from '../types';

export default function Profile({ student }: { student: StudentProfile }) {
  const navigate = useNavigate();

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-10 animate-in fade-in slide-in-from-bottom-4">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <h1 className="text-4xl font-bold text-white tracking-tighter">Your Profile</h1>
          <p className="text-zinc-400 text-lg mt-2">Manage your personal information, career achievements, and campus standing.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column */}
        <div className="lg:col-span-1 space-y-6">
          <div className="card-base p-8 text-center flex flex-col items-center relative overflow-hidden group">
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-all"></div>
            
            <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-primary to-amber-500 flex items-center justify-center text-5xl font-black text-white border-4 border-zinc-950 mb-6 relative z-10 shadow-[0_0_30px_rgba(249,115,22,0.2)]">
              {student.name.charAt(0)}
              <button className="absolute bottom-0 right-0 w-8 h-8 bg-zinc-800 border-2 border-zinc-950 rounded-full flex items-center justify-center hover:bg-zinc-700 transition-colors">
                <Edit2 className="w-3 h-3 text-white" />
              </button>
            </div>
            <h2 className="text-2xl font-bold text-white relative z-10 tracking-tight">{student.name}</h2>
            <p className="text-zinc-400 text-sm relative z-10 font-medium mt-1">{student.email}</p>
            
            <div className="w-full mt-8 pt-8 border-t border-zinc-800/50 relative z-10">
              <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest mb-3">
                <span className="text-zinc-500">Profile Completion</span>
                <span className="text-success">82%</span>
              </div>
              <div className="w-full h-2 bg-zinc-900 rounded-full shadow-inner">
                <div className="h-full bg-success rounded-full shadow-[0_0_10px_rgba(34,197,94,0.3)]" style={{ width: '82%' }}></div>
              </div>
            </div>
          </div>

          {/* CAREER CHALLENGES & CAMPUS STANDING WIDGET */}
          <div className="card-base p-6 border-primary/20 bg-gradient-to-br from-card via-zinc-950 to-card relative overflow-hidden space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-primary flex items-center gap-2">
                <Flame className="w-4 h-4" /> Career Performance
              </h3>
              <span className="text-[10px] font-bold uppercase tracking-wider text-success bg-success/10 border border-success/20 px-2 py-0.5 rounded">
                Active Cohort
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-zinc-900/80 p-3.5 rounded-xl border border-zinc-800">
                <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-1">Career XP</p>
                <p className="text-2xl font-black text-white">{student.careerXP || 780}</p>
                <span className="text-[10px] text-primary font-bold">⚡ Total XP</span>
              </div>

              <div className="bg-zinc-900/80 p-3.5 rounded-xl border border-zinc-800">
                <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-1">Challenges</p>
                <p className="text-2xl font-black text-white">{student.challengesCompleted || 6}</p>
                <span className="text-[10px] text-success font-bold">✓ Verified</span>
              </div>

              <div className="bg-zinc-900/80 p-3.5 rounded-xl border border-zinc-800">
                <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-1">Current Streak</p>
                <p className="text-2xl font-black text-amber-400">{student.streakWeeks || 4} wks</p>
                <span className="text-[10px] text-zinc-400 font-medium">🔥 Unbroken</span>
              </div>

              <div className="bg-zinc-900/80 p-3.5 rounded-xl border border-zinc-800">
                <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-1">Campus Rank</p>
                <p className="text-2xl font-black text-white">#{student.campusRank || 3}</p>
                <span className="text-[10px] text-primary font-bold">Top 5%</span>
              </div>
            </div>

            <div className="space-y-2 pt-1">
              <button 
                onClick={() => navigate('/career-challenges')}
                className="w-full btn-primary text-xs py-2.5 font-bold flex items-center justify-center gap-1.5"
              >
                <Flame className="w-3.5 h-3.5" /> View Challenges
              </button>
              <button 
                onClick={() => navigate('/campus-challenges')}
                className="w-full btn-secondary text-xs py-2.5 font-bold flex items-center justify-center gap-1.5"
              >
                <Trophy className="w-3.5 h-3.5 text-primary" /> View Campus Leaderboard
              </button>
            </div>
          </div>

          <div className="card-base p-3">
            <button className="w-full flex items-center justify-between p-4 text-sm text-zinc-300 hover:text-white hover:bg-zinc-800/50 rounded-xl transition-colors font-medium">
              <div className="flex items-center gap-3">
                <Settings className="w-5 h-5 text-zinc-500" /> Account Settings
              </div>
              <ChevronRight className="w-4 h-4 text-zinc-600" />
            </button>
            <button className="w-full flex items-center justify-between p-4 text-sm text-danger hover:bg-danger/10 rounded-xl transition-colors font-medium mt-1">
               <div className="flex items-center gap-3">
                <LogOut className="w-5 h-5" /> Sign Out
              </div>
            </button>
          </div>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-2 space-y-6">
          <div className="card-base p-8 space-y-8 relative overflow-hidden">
             
            <section>
              <h3 className="font-bold text-white uppercase tracking-widest text-xs flex items-center gap-2 border-b border-zinc-800/80 pb-4 mb-6">
                <User className="w-4 h-4 text-primary" /> Personal Information
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest block mb-2">Full Name</label>
                  <div className="text-white bg-zinc-900/50 p-3.5 rounded-xl border border-zinc-800 font-medium">{student.name}</div>
                </div>
                <div>
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest block mb-2">Email</label>
                  <div className="text-white bg-zinc-900/50 p-3.5 rounded-xl border border-zinc-800 flex items-center gap-3 font-medium">
                    <Mail className="w-4 h-4 text-zinc-500" /> {student.email}
                  </div>
                </div>
              </div>
            </section>

            <section>
              <h3 className="font-bold text-white uppercase tracking-widest text-xs flex items-center gap-2 border-b border-zinc-800/80 pb-4 mb-6">
                <GraduationCap className="w-4 h-4 text-primary" /> Education
              </h3>
              
              <div>
                <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest block mb-2">Degree / Institution</label>
                <div className="text-white bg-zinc-900/50 p-3.5 rounded-xl border border-zinc-800 font-medium">{student.education}</div>
              </div>
            </section>

            <section>
              <h3 className="font-bold text-white uppercase tracking-widest text-xs flex items-center gap-2 border-b border-zinc-800/80 pb-4 mb-6">
                <Target className="w-4 h-4 text-primary" /> Career Goal
              </h3>
              
              <div>
                <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest block mb-2">Target Career</label>
                <div className="text-primary font-bold bg-primary/10 p-3.5 rounded-xl border border-primary/20 inline-block">{student.targetCareer}</div>
              </div>
            </section>

            <section>
              <h3 className="font-bold text-white uppercase tracking-widest text-xs flex items-center gap-2 border-b border-zinc-800/80 pb-4 mb-6">
                <CheckCircle2 className="w-4 h-4 text-primary" /> Certifications
              </h3>
              
              <div className="flex flex-wrap gap-3">
                {student.certifications.map(cert => (
                  <span key={cert} className="text-sm font-medium bg-zinc-900 border border-zinc-800 text-zinc-300 px-4 py-2.5 rounded-xl flex items-center gap-2 shadow-sm">
                    {cert}
                  </span>
                ))}
              </div>
            </section>

          </div>
        </div>
      </div>
    </div>
  );
}
