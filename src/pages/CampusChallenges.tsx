import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Trophy, 
  Users, 
  Clock, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  Flame, 
  TrendingUp, 
  Medal, 
  Award, 
  Check,
  ChevronRight,
  Code2,
  FileText,
  MessageSquare,
  FolderGit2,
  BrainCircuit,
  Compass
} from 'lucide-react';
import type { StudentProfile, CampusChallenge } from '../types';
import { useChallenges } from '../hooks/useChallenges';
import { cn } from '../lib/utils';

interface CampusChallengesProps {
  student: StudentProfile;
}

export default function CampusChallenges({ student }: CampusChallengesProps) {
  const navigate = useNavigate();
  const { 
    campusChallenges, 
    leaderboard, 
    achievements, 
    joinCampusChallenge 
  } = useChallenges();

  const [leaderboardFilter, setLeaderboardFilter] = useState<'week' | 'month' | 'all'>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const featuredChallenge = campusChallenges.find(c => c.isCurrentFeatured) || campusChallenges[0];

  // Dynamic user ranking calculation from current leaderboard state
  const currentUserEntry = leaderboard.find(s => s.isCurrentUser) || {
    id: 'user',
    rank: 3,
    name: student.name,
    xp: student.careerXP,
    challenges: student.challengesCompleted,
    skills: 9,
    isCurrentUser: true,
    avatarText: student.name.charAt(0),
    streak: 4,
    weeklyXp: 240,
    monthlyXp: 620,
    allTimeXp: student.careerXP
  };

  const nextStudent = leaderboard.find(s => s.rank === currentUserEntry.rank - 1);
  const xpDifference = nextStudent ? Math.max(0, nextStudent.xp - currentUserEntry.xp) : 0;
  const progressToNext = nextStudent 
    ? Math.min(95, Math.round(((currentUserEntry.xp - (nextStudent.xp - 200)) / 200) * 100))
    : 100;

  // Filter campus challenges
  const categoryFilters = ['All', 'Coding', 'Resume', 'Interview', 'Projects', 'Skills', 'Career Preparation'];
  const filteredCampusChallenges = selectedCategory === 'All'
    ? campusChallenges.filter(c => !c.isCurrentFeatured)
    : campusChallenges.filter(c => c.category === selectedCategory && !c.isCurrentFeatured);

  // Sorted leaderboard based on time filter
  const sortedLeaderboard = [...leaderboard].sort((a, b) => {
    if (leaderboardFilter === 'week') return b.weeklyXp - a.weeklyXp;
    if (leaderboardFilter === 'month') return b.monthlyXp - a.monthlyXp;
    return b.allTimeXp - a.allTimeXp;
  }).map((s, idx) => ({ ...s, currentRank: idx + 1 }));

  const handleJoin = (challenge: CampusChallenge) => {
    joinCampusChallenge(challenge.id);
    const willBeJoined = !challenge.joined;
    showToast(
      willBeJoined 
        ? `🎉 You joined "${challenge.title}"! Good luck!` 
        : `Left "${challenge.title}".`
    );
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Coding': return Code2;
      case 'Resume': return FileText;
      case 'Interview': return MessageSquare;
      case 'Projects': return FolderGit2;
      case 'Skills': return BrainCircuit;
      default: return Compass;
    }
  };

  const topSkills = [
    { name: 'React', boost: '+18%' },
    { name: 'JavaScript', boost: '+14%' },
    { name: 'SQL', boost: '+11%' },
    { name: 'Communication', boost: '+9%' },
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

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider mb-3">
            <Trophy className="w-3.5 h-3.5" /> Campus Community & Leaderboard
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Campus Challenges
          </h1>
          <p className="text-zinc-400 text-lg mt-1">
            Build skills. Complete challenges. Stand out together with peers.
          </p>
        </div>

        <button 
          onClick={() => navigate('/career-challenges')}
          className="btn-secondary self-start md:self-auto text-xs py-2.5 px-4 font-bold flex items-center gap-2"
        >
          View My Career Challenges <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Hero Featured Challenge Card */}
      {featuredChallenge && (
        <div className="card-base p-6 md:p-8 bg-gradient-to-br from-card via-zinc-950 to-zinc-950 border-primary/30 relative overflow-hidden shadow-[0_0_40px_rgba(249,115,22,0.1)]">
          <div className="absolute top-0 right-0 w-80 h-80 bg-primary/10 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-4 max-w-2xl">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="bg-primary text-white text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-md shadow-sm">
                  CURRENT FEATURED CHALLENGE
                </span>
                <span className="text-xs font-bold text-zinc-400 bg-zinc-900 border border-zinc-800 px-2.5 py-1 rounded-md flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-primary" /> {featuredChallenge.participantsCount} students participating
                </span>
                <span className="text-xs font-bold text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded-md flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" /> {featuredChallenge.daysRemaining} days remaining
                </span>
              </div>

              <div>
                <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight">
                  {featuredChallenge.title}
                </h2>
                <p className="text-zinc-300 text-sm mt-2 leading-relaxed">
                  {featuredChallenge.description} Collaborate, benchmark your architecture against peers, and earn exclusive proof verification on your profile.
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {featuredChallenge.skills.map(s => (
                  <span key={s} className="text-xs font-medium bg-zinc-900/90 text-zinc-300 border border-zinc-800 px-3 py-1 rounded-lg">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Action Block */}
            <div className="bg-zinc-950/80 border border-zinc-800 p-6 rounded-2xl flex flex-col items-center text-center space-y-4 lg:w-72 shrink-0">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Reward</p>
                <p className="text-3xl font-black text-primary">+{featuredChallenge.rewardXP} XP</p>
                <p className="text-xs text-zinc-400 mt-1">+5% Career Readiness</p>
              </div>

              <button
                onClick={() => handleJoin(featuredChallenge)}
                className={cn(
                  "w-full py-3 px-5 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-2",
                  featuredChallenge.joined 
                    ? "bg-success/20 text-success border border-success/40 hover:bg-success/30" 
                    : "btn-primary shadow-[0_0_25px_rgba(249,115,22,0.3)]"
                )}
              >
                {featuredChallenge.joined ? (
                  <>
                    <Check className="w-4 h-4 stroke-[3]" /> Joined Challenge
                  </>
                ) : (
                  <>
                    <Flame className="w-4 h-4" /> Join Challenge
                  </>
                )}
              </button>

              <p className="text-[11px] text-zinc-500 font-medium">
                {featuredChallenge.joined ? 'You are enrolled in this weekly cohort' : 'Open to all students on campus'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Leaderboard + Category Grid (2 Column) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 Cols: Leaderboard & User Standings */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* User Rank Card */}
          <div className="card-base p-6 bg-gradient-to-r from-card via-zinc-900 to-card border-primary/20 relative overflow-hidden">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-primary to-amber-500 flex items-center justify-center text-2xl font-black text-white shadow-lg">
                  {currentUserEntry.avatarText}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-xl font-bold text-white">Your Campus Standing</h3>
                    <span className="text-xs font-black text-primary bg-primary/10 border border-primary/20 px-2.5 py-0.5 rounded-full">
                      Rank #{currentUserEntry.rank}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    {nextStudent 
                      ? `You're only ${xpDifference} XP away from #${nextStudent.rank} (${nextStudent.name})`
                      : 'You are leading the campus leaderboard!'}
                  </p>
                </div>
              </div>

              <div className="text-left sm:text-right shrink-0">
                <p className="text-2xl font-black text-white">{currentUserEntry.xp} XP</p>
                <p className="text-[10px] uppercase font-bold text-zinc-500">6 Challenges Verified</p>
              </div>
            </div>

            {/* Gap Progress Bar */}
            <div className="mt-5 space-y-2">
              <div className="flex justify-between text-xs font-medium">
                <span className="text-zinc-400">Progress to #{currentUserEntry.rank > 1 ? currentUserEntry.rank - 1 : 1}</span>
                <span className="text-primary font-bold">Complete 2 more challenges to move up</span>
              </div>
              <div className="w-full bg-zinc-950 rounded-full h-2.5 overflow-hidden border border-zinc-800">
                <div 
                  className="bg-gradient-to-r from-primary to-emerald-400 h-2.5 rounded-full transition-all duration-500"
                  style={{ width: `${progressToNext}%` }}
                ></div>
              </div>
            </div>
          </div>

          {/* Main Leaderboard Table Card */}
          <div className="card-base p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Medal className="w-5 h-5 text-primary" /> Campus Leaderboard
                </h3>
                <p className="text-xs text-zinc-400 mt-0.5">
                  Ranked by verified Career XP, completed challenges, and verified skills.
                </p>
              </div>

              {/* Time Filters */}
              <div className="flex items-center gap-1 bg-zinc-950 p-1 rounded-xl border border-zinc-800 self-start sm:self-auto">
                <button
                  onClick={() => setLeaderboardFilter('week')}
                  className={cn(
                    "text-xs font-bold px-3 py-1.5 rounded-lg transition-colors",
                    leaderboardFilter === 'week' ? "bg-primary text-white" : "text-zinc-400 hover:text-white"
                  )}
                >
                  This Week
                </button>
                <button
                  onClick={() => setLeaderboardFilter('month')}
                  className={cn(
                    "text-xs font-bold px-3 py-1.5 rounded-lg transition-colors",
                    leaderboardFilter === 'month' ? "bg-primary text-white" : "text-zinc-400 hover:text-white"
                  )}
                >
                  This Month
                </button>
                <button
                  onClick={() => setLeaderboardFilter('all')}
                  className={cn(
                    "text-xs font-bold px-3 py-1.5 rounded-lg transition-colors",
                    leaderboardFilter === 'all' ? "bg-primary text-white" : "text-zinc-400 hover:text-white"
                  )}
                >
                  All Time
                </button>
              </div>
            </div>

            {/* Students Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-zinc-800 text-[10px] uppercase font-bold text-zinc-500 tracking-wider">
                    <th className="py-3 px-3">Rank</th>
                    <th className="py-3 px-3">Student</th>
                    <th className="py-3 px-3">XP Earned</th>
                    <th className="py-3 px-3">Challenges</th>
                    <th className="py-3 px-3">Skills</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/60">
                  {sortedLeaderboard.map((studentRow) => {
                    const displayXp = leaderboardFilter === 'week' 
                      ? studentRow.weeklyXp 
                      : leaderboardFilter === 'month' 
                        ? studentRow.monthlyXp 
                        : studentRow.allTimeXp;

                    return (
                      <tr 
                        key={studentRow.id}
                        className={cn(
                          "transition-colors duration-200",
                          studentRow.isCurrentUser 
                            ? "bg-primary/10 hover:bg-primary/15 border-l-4 border-l-primary" 
                            : "hover:bg-zinc-900/40"
                        )}
                      >
                        {/* Rank */}
                        <td className="py-3.5 px-3 font-black">
                          {studentRow.currentRank === 1 ? (
                            <span className="w-7 h-7 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center text-xs border border-amber-500/30">
                              🥇 1
                            </span>
                          ) : studentRow.currentRank === 2 ? (
                            <span className="w-7 h-7 rounded-full bg-zinc-400/20 text-zinc-300 flex items-center justify-center text-xs border border-zinc-400/30">
                              🥈 2
                            </span>
                          ) : studentRow.currentRank === 3 ? (
                            <span className="w-7 h-7 rounded-full bg-amber-700/20 text-amber-600 flex items-center justify-center text-xs border border-amber-700/30">
                              🥉 3
                            </span>
                          ) : (
                            <span className="text-zinc-500 pl-2">#{studentRow.currentRank}</span>
                          )}
                        </td>

                        {/* Name + Avatar */}
                        <td className="py-3.5 px-3">
                          <div className="flex items-center gap-3">
                            <div className={cn(
                              "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0",
                              studentRow.isCurrentUser 
                                ? "bg-gradient-to-tr from-primary to-amber-500 ring-2 ring-primary/40" 
                                : "bg-zinc-800 border border-zinc-700"
                            )}>
                              {studentRow.avatarText}
                            </div>
                            <div>
                              <span className={cn(
                                "font-bold",
                                studentRow.isCurrentUser ? "text-white" : "text-zinc-300"
                              )}>
                                {studentRow.name}
                              </span>
                              {studentRow.isCurrentUser && (
                                <span className="ml-2 text-[10px] font-extrabold text-primary uppercase tracking-wider bg-primary/20 px-1.5 py-0.5 rounded">
                                  You
                                </span>
                              )}
                              <p className="text-[10px] text-zinc-500">{studentRow.streak} wk streak 🔥</p>
                            </div>
                          </div>
                        </td>

                        {/* XP */}
                        <td className="py-3.5 px-3 font-extrabold text-white">
                          <span className="text-primary font-black">{displayXp}</span> XP
                        </td>

                        {/* Challenges */}
                        <td className="py-3.5 px-3 text-zinc-300 font-medium">
                          {studentRow.challenges} Challenges
                        </td>

                        {/* Skills */}
                        <td className="py-3.5 px-3 text-zinc-300 font-medium">
                          {studentRow.skills} Skills
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Campus Categories Section */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-xl font-bold text-white">Campus Challenge Categories</h3>
                <p className="text-xs text-zinc-400">Participate in domain-specific tasks curated for students.</p>
              </div>

              {/* Category pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 custom-scrollbar">
                {categoryFilters.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={cn(
                      "text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors shrink-0",
                      selectedCategory === cat 
                        ? "bg-zinc-800 text-white border border-zinc-700" 
                        : "text-zinc-500 hover:text-zinc-300"
                    )}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Category Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredCampusChallenges.map(challenge => {
                const IconComponent = getCategoryIcon(challenge.category);

                return (
                  <div 
                    key={challenge.id}
                    className="card-base p-5 flex flex-col justify-between hover:border-zinc-700 transition-all group"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 text-primary flex items-center justify-center">
                            <IconComponent className="w-4 h-4" />
                          </div>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                            {challenge.category}
                          </span>
                        </div>
                        <span className="text-xs font-black text-primary">+{challenge.rewardXP} XP</span>
                      </div>

                      <h4 className="font-bold text-white mb-1.5 group-hover:text-primary transition-colors">
                        {challenge.title}
                      </h4>
                      <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed mb-4">
                        {challenge.description}
                      </p>

                      <div className="flex flex-wrap gap-1 mb-4">
                        {challenge.skills.map(s => (
                          <span key={s} className="text-[10px] bg-zinc-900 text-zinc-400 border border-zinc-800 px-2 py-0.5 rounded">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-zinc-800/60 flex items-center justify-between">
                      <span className="text-[11px] text-zinc-500 font-medium flex items-center gap-1">
                        <Users className="w-3 h-3 text-zinc-400" /> {challenge.participantsCount} enrolled
                      </span>

                      <button
                        onClick={() => handleJoin(challenge)}
                        className={cn(
                          "text-xs px-3 py-1.5 rounded-lg font-bold transition-all flex items-center gap-1.5",
                          challenge.joined 
                            ? "bg-success/20 text-success border border-success/30" 
                            : "btn-secondary hover:btn-primary text-xs py-1.5"
                        )}
                      >
                        {challenge.joined ? (
                          <>
                            <Check className="w-3 h-3" /> Joined
                          </>
                        ) : (
                          'Join Challenge'
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Right 1 Col: Top Skills & Achievements */}
        <div className="space-y-6">
          
          {/* Top Skills / Most Improved Widget */}
          <div className="card-base p-6 space-y-4 relative overflow-hidden">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-white text-base flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-success" /> Most Improved Skills
              </h3>
              <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">Campus Avg</span>
            </div>
            <p className="text-xs text-zinc-400">
              Students completing challenges saw the highest velocity in these technical domains this month.
            </p>

            <div className="space-y-3 pt-1">
              {topSkills.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-zinc-950 border border-zinc-800">
                  <div className="flex items-center gap-2.5">
                    <span className="w-6 h-6 rounded-md bg-zinc-900 border border-zinc-800 flex items-center justify-center text-xs font-bold text-zinc-400">
                      {idx + 1}
                    </span>
                    <span className="text-sm font-semibold text-white">{item.name}</span>
                  </div>
                  <span className="text-xs font-black text-success bg-success/10 border border-success/20 px-2.5 py-1 rounded-md">
                    {item.boost}
                  </span>
                </div>
              ))}
            </div>

            <button 
              onClick={() => navigate('/skills')}
              className="w-full btn-secondary text-xs py-2.5 mt-2 font-bold flex items-center justify-center gap-1.5"
            >
              Explore All Skills <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Achievements Connection */}
          <div className="card-base p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-white text-base flex items-center gap-2">
                <Award className="w-4 h-4 text-primary" /> Challenge Achievements
              </h3>
              <span className="text-xs font-bold text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded">
                3/4 Unlocked
              </span>
            </div>
            <p className="text-xs text-zinc-400">
              Complete career milestones to unlock verified badges for your professional profile.
            </p>

            <div className="space-y-3 pt-1">
              {achievements.map((ach) => (
                <div 
                  key={ach.id}
                  className={cn(
                    "p-3.5 rounded-2xl border transition-all flex items-start gap-3",
                    ach.unlocked 
                      ? "bg-zinc-950 border-zinc-800" 
                      : "bg-zinc-950/40 border-zinc-800/50 opacity-60"
                  )}
                >
                  <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-xl shrink-0">
                    {ach.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className={cn("text-xs font-bold", ach.unlocked ? "text-white" : "text-zinc-400")}>
                        {ach.title}
                      </h4>
                      {ach.unlocked && (
                        <span className="text-[10px] font-bold text-success flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" /> Unlocked
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-zinc-400 mt-0.5 leading-snug">
                      {ach.description}
                    </p>
                    <p className="text-[10px] text-zinc-500 font-bold mt-1">
                      {ach.progressText} • +{ach.xpReward} XP
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
