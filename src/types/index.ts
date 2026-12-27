export type Skill = {
  id: string;
  name: string;
  category: 'Frontend' | 'Backend' | 'Database' | 'Cloud' | 'DevOps' | 'Testing' | 'Soft Skills';
  progress: number;
  impact: 'HIGH IMPACT' | 'MEDIUM IMPACT' | 'LOW IMPACT';
  estimatedTime: number; // in minutes
  isVerified?: boolean;
};

export type Job = {
  id: string;
  title: string;
  company: string;
  location: string;
  type: 'Internship' | 'Full-time' | 'Part-time' | 'Contract';
  description: string;
  requiredSkills: string[];
  matchPercentage?: number;
};

export type Project = {
  id: string;
  title: string;
  technologies: string[];
  status: 'Completed' | 'In Progress';
  description: string;
  source?: 'challenge' | 'user' | 'course';
  challengeId?: string;
};

export type StudentProfile = {
  name: string;
  email: string;
  education: string;
  targetCareer: string;
  readinessScore: number;
  skills: Skill[];
  projects: Project[];
  certifications: string[];
  atsScore: number;
  careerXP: number;
  challengesCompleted: number;
  streakWeeks: number;
  campusRank: number;
  skillEvidence?: Record<string, string[]>;
};

export type ResumeData = {
  id: string;
  title: string;
  contact: {
    name: string;
    email: string;
    phone: string;
    location: string;
    linkedin: string;
    github: string;
  };
  summary: string;
  education: { institution: string; degree: string; year: string }[];
  skills: string[];
  experience: { role: string; company: string; duration: string; description: string[] }[];
  projects: { name: string; technologies: string; description: string[] }[];
  template: 'Modern' | 'Minimal' | 'Professional' | 'Tech';
  atsScore: number;
};

export type ChallengeStep = {
  id: number;
  day: number;
  title: string;
  description: string;
  completed: boolean;
};

export type CareerChallenge = {
  id: string;
  title: string;
  category: 'Technical' | 'Resume' | 'Interview' | 'Career';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string; // e.g. "7 Days", "3 Days"
  durationDays: number;
  skills: string[];
  rewardXP: number;
  readinessBoost: number; // e.g. 4 (means +4%)
  whyItMatters: string;
  careerImpact: string;
  status: 'not_started' | 'in_progress' | 'completed';
  progress: number; // 0 to 100
  deadline: string; // e.g. "2 days remaining", "6 days left"
  steps: ChallengeStep[];
  skillsImproved: { name: string; boost: number }[];
  proofDescription: string;
  isWeeklyFeatured?: boolean;
};

export type CampusChallenge = {
  id: string;
  title: string;
  category: 'Coding' | 'Resume' | 'Interview' | 'Projects' | 'Skills' | 'Career Preparation';
  description: string;
  participantsCount: number;
  daysRemaining: number;
  rewardXP: number;
  skills: string[];
  joined: boolean;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  isCurrentFeatured?: boolean;
};

export type LeaderboardStudent = {
  id: string;
  rank: number;
  name: string;
  xp: number;
  challenges: number;
  skills: number;
  isCurrentUser?: boolean;
  avatarText: string;
  streak: number;
  weeklyXp: number;
  monthlyXp: number;
  allTimeXp: number;
};

export type Achievement = {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  progressText: string;
  xpReward: number;
};

