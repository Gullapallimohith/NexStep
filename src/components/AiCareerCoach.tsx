import { useState, useRef, useEffect } from 'react';
import { Sparkles, X, Send, ArrowRight, Bot, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { StudentProfile } from '../types';

interface AiCareerCoachProps {
  student: StudentProfile;
}

interface Message {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  actionText?: string;
  actionPath?: string;
  timestamp: string;
}

const PRESET_QUESTIONS = [
  "What should I learn today?",
  "Am I ready for an internship?",
  "Why is my readiness low?",
  "How can I improve my resume?",
  "What project should I build?"
];

export default function AiCareerCoach({ student }: AiCareerCoachProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'm1',
      sender: 'ai',
      text: `Hi ${student.name}! I'm your NextStep AI Career Coach. I monitor your skill gaps, challenge completions, and hiring benchmarks for ${student.targetCareer}. What would you like guidance on today?`,
      timestamp: 'Just now'
    }
  ]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const getResponseForQuery = (query: string): { text: string; actionText?: string; actionPath?: string } => {
    const q = query.toLowerCase();

    if (q.includes('learn today') || q.includes('what to learn')) {
      return {
        text: `Based on your Career GPS for Full-Stack Developer roles, **REST API Design** is your #1 high-impact skill gap (currently at 20%). Spend 30–45 minutes today on Day 6 of the Student Management REST API challenge to close this gap by +8%.`,
        actionText: 'Start REST API Module',
        actionPath: '/career-challenges'
      };
    }

    if (q.includes('ready for an internship') || q.includes('internship')) {
      return {
        text: `Your current Application Readiness is **74%**. You are very close! You have 91% Resume Readiness and 82% Skills, but need 1 more verified backend project and 1 mock interview session to safely clear technical screening.`,
        actionText: 'View Readiness Breakdown',
        actionPath: '/opportunities'
      };
    }

    if (q.includes('readiness low') || q.includes('why is my readiness')) {
      return {
        text: `Your readiness is currently **${student.readinessScore}%** because entry-level Full-Stack Developer roles heavily weigh verified backend evidence (REST APIs & testing), where you have unverified gaps. Completing your current weekly challenge will boost you to 78%!`,
        actionText: 'View Career GPS',
        actionPath: '/career-gps'
      };
    }

    if (q.includes('resume') || q.includes('ats')) {
      return {
        text: `Your current ATS score is 68%. Our audit detected 4 quick improvements: lack of quantifiable impact metrics, missing REST API keywords, and generic project descriptions. Optimizing in Resume Studio will raise your score to **87%**!`,
        actionText: 'Optimize in Resume Studio',
        actionPath: '/resume'
      };
    }

    if (q.includes('project') || q.includes('build')) {
      return {
        text: `To maximize recruiter interest for Full-Stack roles, build the **Student Management REST API** or generate a **Student Expense Tracker** with React, Node.js, and PostgreSQL. Both provide tangible proof of API routing, authentication, and database schemas.`,
        actionText: 'Open Project Generator',
        actionPath: '/portfolio'
      };
    }

    return {
      text: `Great question! For your ${student.targetCareer} journey, focusing on closing your REST API gap (+4%) and completing your current Career Challenge will move your readiness score from 48% toward your 80% goal faster than anything else.`,
      actionText: 'View Your Next Step',
      actionPath: '/dashboard'
    };
  };

  const handleSend = (userText: string) => {
    if (!userText.trim()) return;

    const userMessage: Message = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: userText,
      timestamp: 'Just now'
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const response = getResponseForQuery(userText);
      const aiMessage: Message = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: response.text,
        actionText: response.actionText,
        actionPath: response.actionPath,
        timestamp: 'Just now'
      };
      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 600);
  };

  return (
    <>
      {/* Floating Bottom-Right Trigger Button (Scaled down ~10-12%) */}
      <div className="fixed bottom-20 lg:bottom-5 right-4 sm:right-6 z-40">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="group relative flex items-center gap-2.5 bg-gradient-to-r from-primary via-amber-500 to-primary hover:from-primary-hover hover:to-amber-600 text-white font-semibold py-2 px-3.5 sm:px-4 rounded-full shadow-[0_8px_25px_rgba(249,115,22,0.35)] hover:shadow-[0_12px_35px_rgba(249,115,22,0.45)] transition-all duration-300 hover:scale-105 active:scale-95 border border-white/20 cursor-pointer"
          aria-label="Open AI Career Coach"
        >
          <div className="w-7 h-7 rounded-full bg-black/30 border border-white/10 flex items-center justify-center shrink-0 text-white">
            <Bot className="w-3.5 h-3.5 text-amber-300" />
          </div>
          <div className="flex flex-col text-left leading-tight">
            <span className="text-xs font-black tracking-tight flex items-center gap-1.5">
              Ask NextStep
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping inline-block"></span>
            </span>
            <span className="text-[9px] text-white/80 font-medium hidden sm:block">
              Your AI Career Coach
            </span>
          </div>
        </button>
      </div>

      {/* Slide-out Assistant Modal / Drawer (Scaled down ~10%) */}
      {isOpen && (
        <div className="fixed bottom-20 lg:bottom-16 right-4 sm:right-6 w-[calc(100vw-2rem)] sm:w-[380px] max-h-[580px] h-[80vh] bg-[#0E1015]/95 backdrop-blur-2xl border border-white/15 rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.7)] flex flex-col z-50 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-200">
          
          {/* Header */}
          <div className="p-3.5 sm:p-4 border-b border-white/10 flex items-center justify-between bg-white/[0.03]">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary to-amber-500 flex items-center justify-center text-white shadow-[0_0_12px_rgba(249,115,22,0.4)]">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-bold text-white tracking-tight">NextStep AI Coach</h3>
                  <span className="text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                    Online
                  </span>
                </div>
                <p className="text-[11px] text-zinc-400">Personalized for {student.targetCareer}</p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white flex items-center justify-center transition-colors border border-white/5 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'ai' && (
                  <div className="w-6 h-6 rounded-lg bg-primary/20 border border-primary/30 text-primary flex items-center justify-center shrink-0 mt-0.5">
                    <Sparkles className="w-3.5 h-3.5" />
                  </div>
                )}
                
                <div className={`max-w-[85%] rounded-2xl p-3.5 text-xs sm:text-sm leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-primary text-white font-medium rounded-tr-none shadow-[0_4px_15px_rgba(249,115,22,0.25)]'
                    : 'bg-white/[0.05] text-zinc-200 border border-white/10 rounded-tl-none shadow-inner'
                }`}>
                  <div className="space-y-2">
                    <p className="whitespace-pre-line">{msg.text}</p>
                    
                    {msg.actionText && msg.actionPath && (
                      <button
                        onClick={() => {
                          setIsOpen(false);
                          navigate(msg.actionPath!);
                        }}
                        className="mt-2 w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-primary/20 hover:bg-primary/30 border border-primary/30 text-primary text-xs font-bold transition-all cursor-pointer"
                      >
                        {msg.actionText} <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                  <span className="block text-[10px] text-zinc-500 mt-1 text-right">
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-2 items-center text-zinc-500 text-xs py-1">
                <div className="w-6 h-6 rounded-lg bg-primary/20 text-primary flex items-center justify-center">
                  <Sparkles className="w-3 h-3 animate-spin" />
                </div>
                <span>NextStep is analyzing your profile...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts */}
          <div className="p-3 border-t border-white/10 bg-white/[0.02]">
            <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-2 flex items-center gap-1">
              <Zap className="w-3 h-3 text-primary" /> Suggested Questions:
            </p>
            <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              {PRESET_QUESTIONS.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(q)}
                  className="whitespace-nowrap text-[11px] font-medium bg-white/[0.06] hover:bg-white/[0.12] text-zinc-300 hover:text-white px-2.5 py-1.5 rounded-lg border border-white/10 transition-colors shrink-0 cursor-pointer"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* Input Box */}
          <div className="p-3 border-t border-white/10 bg-[#0B0D11] flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend(input)}
              placeholder="Ask about skills, jobs, readiness..."
              className="flex-1 bg-white/[0.05] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-primary/50"
            />
            <button
              onClick={() => handleSend(input)}
              disabled={!input.trim()}
              className="w-10 h-10 rounded-xl bg-primary hover:bg-primary-hover disabled:opacity-40 disabled:hover:bg-primary text-white flex items-center justify-center transition-all shrink-0 cursor-pointer shadow-md"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
