import { useState, useRef, useEffect } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Map, 
  BrainCircuit, 
  Briefcase, 
  FileText, 
  FolderGit2, 
  User,
  Bell,
  Search,
  BookOpen,
  Code2,
  Flame,
  Trophy,
  Play,
  Video,
  MoreVertical,
  MoreHorizontal,
  Settings,
  X
} from 'lucide-react';
import { cn } from '../../lib/utils';
import type { StudentProfile } from '../../types';
import AiCareerCoach from '../AiCareerCoach';
import DemoTourModal from '../DemoTourModal';

interface GlobalLayoutProps {
  student: StudentProfile;
}

// All 10 navigation items
const desktopNavItems = [
  { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { name: 'Career', path: '/career-gps', icon: Map },
  { name: 'Skills', path: '/skills', icon: BrainCircuit },
  { name: 'Learn', path: '/learn', icon: BookOpen },
  { name: 'Practice', path: '/practice', icon: Code2 },
  { name: 'Jobs', path: '/opportunities', icon: Briefcase },
  { name: 'Challenges', path: '/career-challenges', icon: Flame },
  { name: 'Resume', path: '/resume', icon: FileText },
  { name: 'Interview', path: '/interview', icon: Video },
  { name: 'Portfolio', path: '/portfolio', icon: FolderGit2 },
];

// Tablet (1024px - 1279px) primary items
const tabletNavItems = [
  { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { name: 'Career', path: '/career-gps', icon: Map },
  { name: 'Skills', path: '/skills', icon: BrainCircuit },
  { name: 'Jobs', path: '/opportunities', icon: Briefcase },
  { name: 'Challenges', path: '/career-challenges', icon: Flame },
  { name: 'Resume', path: '/resume', icon: FileText },
];

// Tablet (1024px - 1279px) overflow items in More menu
const tabletMoreItems = [
  { name: 'Learn', path: '/learn', icon: BookOpen },
  { name: 'Practice', path: '/practice', icon: Code2 },
  { name: 'Interview', path: '/interview', icon: Video },
  { name: 'Portfolio', path: '/portfolio', icon: FolderGit2 },
];

const mobilePrimaryNav = [
  { name: 'Home', path: '/dashboard', icon: LayoutDashboard },
  { name: 'Challenges', path: '/career-challenges', icon: Flame },
  { name: 'Skills', path: '/skills', icon: BrainCircuit },
  { name: 'Jobs', path: '/opportunities', icon: Briefcase },
];

const mobileMoreNav = [
  { name: 'Career GPS', path: '/career-gps', icon: Map },
  { name: 'Campus Challenges', path: '/campus-challenges', icon: Trophy },
  { name: 'Resume Studio', path: '/resume', icon: FileText },
  { name: 'Interview Prep', path: '/interview', icon: Video },
  { name: 'Your Proof', path: '/portfolio', icon: FolderGit2 },
  { name: 'Learn', path: '/learn', icon: BookOpen },
  { name: 'Practice', path: '/practice', icon: Code2 },
  { name: 'Profile', path: '/profile', icon: User },
];

const mockNotifications = [
  { id: 1, title: '🔥 Your weekly Career Challenge is waiting.', icon: '⚡', time: '10m ago', unread: true },
  { id: 2, title: "🎯 You're only 2 steps away from completing REST API challenge.", icon: '🚀', time: '1h ago', unread: true },
  { id: 3, title: '🏆 You moved up to #3 on the campus leaderboard.', icon: '🎖️', time: '3h ago', unread: false },
  { id: 4, title: '📈 Challenge completed! Career Readiness increased to 52%.', icon: '📊', time: '1d ago', unread: false },
  { id: 5, title: '📄 Resume ATS score optimized to 87% in Resume Studio.', icon: '✨', time: '2d ago', unread: false },
];

export default function GlobalLayout({ student }: GlobalLayoutProps) {
  const location = useLocation();
  const [threeDotOpen, setThreeDotOpen] = useState(false);
  const [mobileMoreOpen, setMobileMoreOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [notificationsModalOpen, setNotificationsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [demoTourOpen, setDemoTourOpen] = useState(false);

  const threeDotRef = useRef<HTMLDivElement>(null);
  const moreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (threeDotRef.current && !threeDotRef.current.contains(event.target as Node)) {
        setThreeDotOpen(false);
      }
      if (moreRef.current && !moreRef.current.contains(event.target as Node)) {
        setMobileMoreOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setThreeDotOpen(false);
        setSearchModalOpen(false);
        setNotificationsModalOpen(false);
        setMobileMoreOpen(false);
      }
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setThreeDotOpen(false);
        setSearchModalOpen(prev => !prev);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const searchResults = [
    { title: 'Full-Stack Developer Roadmap', category: 'Career', path: '/career-gps' },
    { title: 'Career GPS Planner', category: 'Career', path: '/career-gps' },
    { title: 'REST API Design Skill', category: 'Skills', path: '/skills' },
    { title: 'Student Management REST API', category: 'Challenge', path: '/career-challenges' },
    { title: 'TechNova Full-Stack Intern', category: 'Jobs', path: '/opportunities' },
    { title: 'Resume Studio & ATS Optimizer', category: 'Resume', path: '/resume' },
    { title: 'AI Technical Interview Prep', category: 'Interview', path: '/interview' },
    { title: 'Campus Challenges Leaderboard', category: 'Campus', path: '/campus-challenges' },
  ].filter(item => 
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#08090B] text-foreground flex flex-col antialiased selection:bg-primary/30 selection:text-white">
      
      {/* Compact Header (Height: 68px, target 64px–72px, padding: 24px–32px) */}
      <header className="sticky top-0 z-40 h-[68px] border-b border-white/[0.08] bg-[#08090B]/92 backdrop-blur-2xl flex items-center px-6 lg:px-8 shrink-0 transition-colors">
        
        {/* LEFT: NEXTSTEP Branding (Target: 44px x 44px logo, 20-22px text, 24px badge) */}
        <Link to="/dashboard" className="flex items-center gap-2.5 sm:gap-3 shrink-0 group select-none">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-primary to-amber-500 flex items-center justify-center font-black text-white text-lg shadow-[0_0_18px_rgba(249,115,22,0.4)] group-hover:scale-105 transition-transform border border-white/20 shrink-0">
            N
          </div>
          <div className="flex flex-col justify-center">
            <div className="flex items-center gap-2">
              <span className="text-[21px] font-bold tracking-tight text-white group-hover:text-primary transition-colors leading-none">
                NEXTSTEP
              </span>
              <span className="h-[24px] px-2.5 rounded-full bg-primary/20 text-primary border border-primary/30 text-[11px] font-bold uppercase tracking-wider flex items-center shrink-0 leading-none">
                CAREER OS
              </span>
            </div>
            <span className="text-[11px] text-zinc-400 font-medium tracking-wide mt-0.5 hidden sm:block leading-none">
              Discover. Build. Prove. Get Hired.
            </span>
          </div>
        </Link>

        {/* CENTER: DESKTOP NAVIGATION (>= 1380px): Shows all 10 items spaced & highlighted without overlap */}
        <nav className="hidden min-[1380px]:flex items-center gap-3.5 min-[1440px]:gap-4 min-[1600px]:gap-[18px] 2xl:gap-5 min-[1900px]:gap-6 ml-6 xl:ml-8 2xl:ml-10 min-w-0">
          {desktopNavItems.map((item) => {
            const isActive = location.pathname === item.path || (item.path !== '/dashboard' && location.pathname.startsWith(item.path));
            const Icon = item.icon;
            
            return (
              <Link
                key={item.name}
                to={item.path}
                className={cn(
                  "flex items-center gap-1.5 h-10 rounded-full text-[14px] transition-all duration-200 cursor-pointer shrink-0 select-none",
                  isActive 
                    ? "px-4 bg-primary/20 text-white border border-primary/40 shadow-[0_0_15px_rgba(249,115,22,0.25)] font-semibold" 
                    : "px-3 text-zinc-400 hover:text-white hover:bg-white/[0.05] border border-transparent font-medium"
                )}
              >
                <Icon className={cn("w-[17px] h-[17px] shrink-0", isActive ? "text-primary" : "text-zinc-400")} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* CENTER: COMPACT DESKTOP & TABLET (1024px - 1379px, including 1280px): Shows 6 primary items cleanly */}
        <nav className="hidden lg:flex min-[1380px]:hidden items-center gap-2.5 xl:gap-3.5 ml-6 min-w-0">
          {tabletNavItems.map((item) => {
            const isActive = location.pathname === item.path || (item.path !== '/dashboard' && location.pathname.startsWith(item.path));
            const Icon = item.icon;
            
            return (
              <Link
                key={item.name}
                to={item.path}
                className={cn(
                  "flex items-center gap-1.5 h-10 rounded-full text-[14px] transition-all duration-200 cursor-pointer shrink-0 select-none",
                  isActive 
                    ? "px-4 bg-primary/20 text-white border border-primary/40 shadow-[0_0_15px_rgba(249,115,22,0.25)] font-semibold" 
                    : "px-3 text-zinc-400 hover:text-white hover:bg-white/[0.05] border border-transparent font-medium"
                )}
              >
                <Icon className={cn("w-[17px] h-[17px] shrink-0", isActive ? "text-primary" : "text-zinc-400")} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* RIGHT: Three-Dot Button ONLY (Pinned to far right, 40px x 40px, 18px icon) */}
        <div className="ml-auto relative shrink-0 flex items-center" ref={threeDotRef}>
          <button
            onClick={() => setThreeDotOpen(!threeDotOpen)}
            aria-label="Open menu"
            className={cn(
              "w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 cursor-pointer border shrink-0",
              "bg-white/[0.05] hover:bg-white/[0.10] hover:scale-[1.03] active:scale-95",
              threeDotOpen
                ? "border-primary/50 text-primary shadow-[0_0_20px_rgba(249,115,22,0.25)]"
                : "border-white/10 hover:border-primary/40 text-zinc-300 hover:text-white hover:shadow-[0_0_20px_rgba(249,115,22,0.20)]"
            )}
          >
            <MoreVertical className="w-[18px] h-[18px]" />
          </button>

          {/* 3-DOT DROPDOWN (Glassmorphism, 280px width, top-right below button) */}
          {threeDotOpen && (
            <div 
              className="absolute right-0 top-[calc(100%+8px)] z-[9999] w-[280px] bg-[#121418]/96 backdrop-blur-[20px] border border-white/10 rounded-[18px] shadow-[0_20px_60px_rgba(0,0,0,0.45)] overflow-hidden p-2 animate-in fade-in slide-in-from-top-2 duration-200"
            >
              {/* Secondary Navigation items for screens < 1380px (1280px, etc. where items move here to prevent any clipping) */}
              <div className="min-[1380px]:hidden pb-1.5 mb-1.5 border-b border-white/[0.08] space-y-0.5">
                <div className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-zinc-400">Navigation</div>
                {tabletMoreItems.map((item) => {
                  const isActive = location.pathname.startsWith(item.path);
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.name}
                      to={item.path}
                      onClick={() => setThreeDotOpen(false)}
                      className={cn(
                        "flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold transition-colors",
                        isActive 
                          ? "bg-primary/20 text-white font-bold" 
                          : "text-zinc-300 hover:text-white hover:bg-white/[0.06]"
                      )}
                    >
                      <Icon className={cn("w-4 h-4 shrink-0", isActive ? "text-primary" : "text-zinc-400")} />
                      <span>{item.name}</span>
                    </Link>
                  );
                })}
              </div>

              {/* Item 1: Demo Tour */}
              <button
                onClick={() => {
                  setThreeDotOpen(false);
                  setDemoTourOpen(true);
                }}
                className="flex items-center gap-3 w-full p-2.5 rounded-xl hover:bg-white/[0.06] transition-colors text-left group cursor-pointer"
              >
                <div className="w-9 h-9 rounded-xl bg-primary/15 border border-primary/25 flex items-center justify-center text-primary group-hover:scale-105 transition-transform shrink-0">
                  <Play className="w-4 h-4 fill-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-xs text-white group-hover:text-primary transition-colors">Demo Tour</div>
                  <div className="text-[10px] text-zinc-400 truncate">Explore the NextStep journey</div>
                </div>
              </button>

              {/* Item 2: Search */}
              <button
                onClick={() => {
                  setThreeDotOpen(false);
                  setSearchModalOpen(true);
                }}
                className="flex items-center justify-between w-full p-2.5 rounded-xl hover:bg-white/[0.06] transition-colors text-left group cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center text-zinc-300 group-hover:text-white group-hover:scale-105 transition-all shrink-0">
                    <Search className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-bold text-xs text-white group-hover:text-primary transition-colors">Search</div>
                    <div className="text-[10px] text-zinc-400 truncate">Search skills, jobs and resources</div>
                  </div>
                </div>
                <kbd className="text-[9px] font-mono text-zinc-400 bg-white/[0.06] border border-white/10 px-1.5 py-0.5 rounded shrink-0">
                  Ctrl K
                </kbd>
              </button>

              {/* Item 3: Notifications */}
              <button
                onClick={() => {
                  setThreeDotOpen(false);
                  setNotificationsModalOpen(true);
                }}
                className="flex items-center justify-between w-full p-2.5 rounded-xl hover:bg-white/[0.06] transition-colors text-left group cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="relative w-9 h-9 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center text-zinc-300 group-hover:text-white group-hover:scale-105 transition-all shrink-0">
                    <Bell className="w-4 h-4" />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full ring-2 ring-[#121418] animate-pulse" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-bold text-xs text-white group-hover:text-primary transition-colors flex items-center gap-1.5">
                      <span>Notifications</span>
                      <span className="text-primary text-[9px]">●</span>
                    </div>
                    <div className="text-[10px] text-zinc-400 truncate">2 unread career updates</div>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-primary bg-primary/10 border border-primary/25 px-1.5 py-0.5 rounded-full shrink-0">
                  2 new
                </span>
              </button>

              {/* Divider */}
              <div className="my-1.5 border-t border-white/[0.08]" />

              {/* Item 4: Profile Section */}
              <Link
                to="/profile"
                onClick={() => setThreeDotOpen(false)}
                className="flex items-center gap-3 w-full p-2.5 rounded-xl hover:bg-white/[0.06] transition-colors text-left group cursor-pointer bg-white/[0.02]"
              >
                <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-primary to-amber-500 flex items-center justify-center text-xs font-black text-white shadow-md border border-white/20 group-hover:scale-105 transition-transform shrink-0">
                  {student.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-xs text-white group-hover:text-primary transition-colors">{student.name}</div>
                  <div className="text-[10px] font-semibold text-primary">{student.careerXP} XP • #{student.campusRank}</div>
                </div>
              </Link>

              {/* Profile Link */}
              <Link
                to="/profile"
                onClick={() => setThreeDotOpen(false)}
                className="flex items-center gap-2.5 w-full px-3 py-2 rounded-xl text-xs text-zinc-300 hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer"
              >
                <User className="w-4 h-4 text-zinc-400" />
                <span>Profile</span>
              </Link>

              {/* Item 5: Settings Link */}
              <Link
                to="/profile"
                onClick={() => setThreeDotOpen(false)}
                className="flex items-center gap-2.5 w-full px-3 py-2 rounded-xl text-xs text-zinc-300 hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer"
              >
                <Settings className="w-4 h-4 text-zinc-400" />
                <span>Settings</span>
              </Link>

              {/* Campus Challenges shortcut */}
              <Link
                to="/campus-challenges"
                onClick={() => setThreeDotOpen(false)}
                className="flex items-center gap-2.5 w-full px-3 py-2 rounded-xl text-xs text-zinc-300 hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer"
              >
                <Trophy className="w-4 h-4 text-zinc-400" />
                <span>Campus Leaderboard</span>
              </Link>
            </div>
          )}
        </div>

      </header>

      {/* Global Search Modal Overlay (Ctrl + K or from 3-dot menu) */}
      {searchModalOpen && (
        <div 
          className="fixed inset-0 z-[10000] bg-black/75 backdrop-blur-md flex items-start justify-center pt-20 px-4 animate-in fade-in duration-150"
          onClick={() => setSearchModalOpen(false)}
        >
          <div 
            className="w-full max-w-xl bg-[#0E1015] border border-white/15 rounded-2xl shadow-[0_25px_70px_rgba(0,0,0,0.85)] overflow-hidden animate-in slide-in-from-top-4 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 border-b border-white/10 flex items-center gap-3 bg-white/[0.02]">
              <Search className="w-5 h-5 text-primary shrink-0" />
              <input
                autoFocus
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search skills, jobs, challenges, resources..."
                className="w-full bg-transparent border-none text-sm text-white placeholder:text-zinc-500 focus:outline-none"
              />
              <kbd className="hidden sm:inline-block text-[10px] font-mono text-zinc-400 bg-white/5 border border-white/10 px-2 py-0.5 rounded">
                ESC
              </kbd>
              <button
                onClick={() => setSearchModalOpen(false)}
                className="p-1 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3 max-h-80 overflow-y-auto space-y-1">
              {searchResults.length > 0 ? (
                searchResults.map((res, i) => (
                  <Link
                    key={i}
                    to={res.path}
                    onClick={() => setSearchModalOpen(false)}
                    className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs text-zinc-300 hover:text-white hover:bg-white/[0.06] transition-colors group"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary/60 group-hover:bg-primary transition-colors" />
                      <span className="font-medium text-zinc-200 group-hover:text-white">{res.title}</span>
                    </div>
                    <span className="text-[10px] uppercase font-bold text-zinc-400 bg-white/[0.05] border border-white/10 px-2 py-0.5 rounded-md">
                      {res.category}
                    </span>
                  </Link>
                ))
              ) : (
                <div className="p-8 text-center text-xs text-zinc-500">
                  No results found for "{searchQuery}". Try searching "REST", "Full-Stack", "Resume", or "Jobs".
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Global Notifications Drawer Overlay (from 3-dot menu) */}
      {notificationsModalOpen && (
        <div 
          className="fixed inset-0 z-[10000] bg-black/65 backdrop-blur-sm flex justify-end animate-in fade-in duration-150"
          onClick={() => setNotificationsModalOpen(false)}
        >
          <div 
            className="w-full max-w-md h-full bg-[#0E1015] border-l border-white/15 shadow-[0_0_80px_rgba(0,0,0,0.9)] flex flex-col animate-in slide-in-from-right duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-5 border-b border-white/10 flex items-center justify-between bg-white/[0.02]">
              <div className="flex items-center gap-2.5">
                <Bell className="w-5 h-5 text-primary" />
                <h2 className="text-sm font-bold text-white tracking-wide">Notifications</h2>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-primary/20 text-primary border border-primary/30">
                  2 Unread
                </span>
              </div>
              <button 
                onClick={() => setNotificationsModalOpen(false)}
                className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto divide-y divide-white/5 p-3 space-y-1">
              {mockNotifications.map(notif => (
                <div 
                  key={notif.id}
                  onClick={() => setNotificationsModalOpen(false)}
                  className="p-4 hover:bg-white/[0.04] transition-colors rounded-xl flex gap-3.5 items-start cursor-pointer group"
                >
                  <div className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center shrink-0 text-base group-hover:scale-105 transition-transform">
                    {notif.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-zinc-200 font-medium leading-relaxed group-hover:text-white transition-colors">{notif.title}</p>
                    <p className="text-[11px] text-zinc-500 mt-1">{notif.time}</p>
                  </div>
                  {notif.unread && (
                    <span className="w-2 h-2 rounded-full bg-primary shrink-0 mt-1.5 shadow-[0_0_8px_rgba(249,115,22,0.8)]" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area - Natural Document Scrolling & Compact Max-Width */}
      <main className="flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-6 pt-3 sm:pt-4 pb-16 lg:pb-8">
        <Outlet />
      </main>

      {/* Floating AI Career Coach */}
      <AiCareerCoach student={student} />

      {/* Interactive Guided Demo Tour Modal */}
      <DemoTourModal isOpen={demoTourOpen} onClose={() => setDemoTourOpen(false)} />

      {/* Mobile Bottom Navigation */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-[#08090B]/95 backdrop-blur-2xl border-t border-white/10 z-30">
        <nav className="flex justify-around items-center h-16 px-2">
          {mobilePrimaryNav.map((item) => {
            const isActive = location.pathname.startsWith(item.path);
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={cn(
                  "flex flex-col items-center justify-center w-14 h-full gap-1 transition-colors",
                  isActive ? "text-primary" : "text-zinc-500 hover:text-zinc-300"
                )}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[10px] font-medium">{item.name}</span>
              </Link>
            );
          })}
          
          {/* Mobile More Drawer Toggle */}
          <div className="relative flex flex-col items-center justify-center w-14 h-full" ref={moreRef}>
            <button
              onClick={() => setMobileMoreOpen(!mobileMoreOpen)}
              className={cn(
                "flex flex-col items-center justify-center w-full h-full gap-1 transition-colors outline-none cursor-pointer",
                mobileMoreOpen ? "text-primary" : "text-zinc-500"
              )}
            >
              <MoreHorizontal className="w-5 h-5" />
              <span className="text-[10px] font-medium">More</span>
            </button>
            
            {mobileMoreOpen && (
              <div className="absolute bottom-full right-2 mb-2 w-56 bg-[#0E1015] border border-white/15 rounded-2xl shadow-2xl overflow-hidden animate-in slide-in-from-bottom-2">
                <div className="p-2 space-y-0.5 max-h-80 overflow-y-auto">
                  {mobileMoreNav.map(item => {
                    const isActive = location.pathname.startsWith(item.path);
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.name}
                        to={item.path}
                        onClick={() => setMobileMoreOpen(false)}
                        className={cn(
                          "flex items-center gap-2.5 px-3 py-2 text-xs rounded-xl transition-colors",
                          isActive ? "text-primary bg-primary/10 font-bold" : "text-zinc-300 hover:bg-white/5 hover:text-white"
                        )}
                      >
                        <Icon className="w-4 h-4 text-zinc-400" />
                        {item.name}
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </nav>
      </div>

    </div>
  );
}
