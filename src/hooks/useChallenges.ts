import { useLocalStorage } from './useLocalStorage';
import { 
  initialCareerChallenges, 
  initialCampusChallenges, 
  mockLeaderboardStudents, 
  initialAchievements 
} from '../data/mockData';
import type { 
  CareerChallenge, 
  CampusChallenge, 
  LeaderboardStudent, 
  Achievement, 
  StudentProfile,
  ResumeData
} from '../types';

export function useChallenges() {
  const [challenges, setChallenges] = useLocalStorage<CareerChallenge[]>(
    'nextstep_career_challenges', 
    initialCareerChallenges
  );

  const [campusChallenges, setCampusChallenges] = useLocalStorage<CampusChallenge[]>(
    'nextstep_campus_challenges', 
    initialCampusChallenges
  );

  const [leaderboard, setLeaderboard] = useLocalStorage<LeaderboardStudent[]>(
    'nextstep_leaderboard', 
    mockLeaderboardStudents
  );

  const [achievements, setAchievements] = useLocalStorage<Achievement[]>(
    'nextstep_achievements', 
    initialAchievements
  );

  // Weekly active challenge for dashboard
  const weeklyChallenge = challenges.find(c => c.isWeeklyFeatured) || challenges[0];

  // Start a challenge
  const startChallenge = (challengeId: string) => {
    setChallenges(prev => prev.map(c => {
      if (c.id === challengeId && c.status === 'not_started') {
        return { ...c, status: 'in_progress' };
      }
      return c;
    }));
  };

  // Toggle step completion
  const toggleStep = (challengeId: string, stepId: number) => {
    setChallenges(prev => prev.map(c => {
      if (c.id !== challengeId) return c;

      const updatedSteps = c.steps.map(step => 
        step.id === stepId ? { ...step, completed: !step.completed } : step
      );

      const completedCount = updatedSteps.filter(s => s.completed).length;
      const progress = Math.round((completedCount / updatedSteps.length) * 100);
      const isNowCompleted = completedCount === updatedSteps.length;

      return {
        ...c,
        steps: updatedSteps,
        progress,
        status: isNowCompleted ? 'completed' : 'in_progress'
      };
    }));
  };

  // Complete and submit challenge, updating student profile, proof, skills, and leaderboard
  const submitChallenge = (
    challengeId: string, 
    student: StudentProfile, 
    setStudent: (s: StudentProfile | ((val: StudentProfile) => StudentProfile)) => void
  ) => {
    const challenge = challenges.find(c => c.id === challengeId);
    if (!challenge) return null;

    // 1. Mark challenge complete
    const updatedChallenges = challenges.map(c => {
      if (c.id === challengeId) {
        return {
          ...c,
          status: 'completed' as const,
          progress: 100,
          deadline: 'Completed',
          steps: c.steps.map(s => ({ ...s, completed: true }))
        };
      }
      return c;
    });
    setChallenges(updatedChallenges);

    // 2. Compute boosted skills
    const updatedSkills = student.skills.map(skill => {
      const matched = challenge.skillsImproved.find(si => si.name.toLowerCase() === skill.name.toLowerCase()) ||
                      challenge.skills.some(s => s.toLowerCase() === skill.name.toLowerCase()) 
                        ? { boost: 6 } 
                        : null;

      if (matched) {
        const newProg = Math.min(100, skill.progress + (matched.boost || 5));
        return {
          ...skill,
          progress: newProg,
          isVerified: newProg >= 70 ? true : skill.isVerified
        };
      }
      return skill;
    });

    // 3. Add to Proof (student.projects) if not already there
    const projectExists = student.projects.some(p => p.title.toLowerCase() === challenge.title.toLowerCase());
    const updatedProjects = projectExists 
      ? student.projects 
      : [
          ...student.projects,
          {
            id: `proj-${Date.now()}`,
            title: challenge.title,
            technologies: challenge.skills,
            status: 'Completed' as const,
            description: challenge.proofDescription,
            source: 'challenge' as const,
            challengeId: challenge.id
          }
        ];

    // 4. Update Skill Evidence map
    const newEvidence: Record<string, string[]> = { ...(student.skillEvidence || {}) };
    challenge.skills.forEach(skillName => {
      const existing = newEvidence[skillName] || [];
      if (!existing.includes('Career Challenge')) {
        newEvidence[skillName] = [...existing, 'Career Challenge'];
      }
    });

    // 5. Update Student profile
    const newCareerXP = student.careerXP + challenge.rewardXP;
    const newReadiness = Math.min(100, student.readinessScore + challenge.readinessBoost);
    const newChallengesCompleted = student.challengesCompleted + 1;

    setStudent(prev => ({
      ...prev,
      careerXP: newCareerXP,
      readinessScore: newReadiness,
      challengesCompleted: newChallengesCompleted,
      skills: updatedSkills,
      projects: updatedProjects,
      skillEvidence: newEvidence
    }));

    // 6. Update Leaderboard user XP
    setLeaderboard(prev => {
      const updated = prev.map(stud => {
        if (stud.isCurrentUser) {
          return {
            ...stud,
            xp: newCareerXP,
            challenges: newChallengesCompleted,
            weeklyXp: stud.weeklyXp + challenge.rewardXP,
            allTimeXp: newCareerXP
          };
        }
        return stud;
      });
      // Sort and recalculate ranks
      updated.sort((a, b) => b.xp - a.xp);
      return updated.map((s, idx) => ({ ...s, rank: idx + 1 }));
    });

    // 7. Update Achievements
    setAchievements(prev => prev.map(ach => {
      if (ach.id === 'ach-3' && newChallengesCompleted >= 10) {
        return { ...ach, unlocked: true, progressText: '10/10 completed' };
      }
      if (ach.id === 'ach-3') {
        return { ...ach, progressText: `${newChallengesCompleted}/10 completed` };
      }
      return ach;
    }));

    return {
      challenge,
      xpGained: challenge.rewardXP,
      readinessGained: challenge.readinessBoost,
      skillsImproved: challenge.skillsImproved
    };
  };

  // Join Campus Challenge
  const joinCampusChallenge = (id: string) => {
    setCampusChallenges(prev => prev.map(c => {
      if (c.id === id) {
        const willJoin = !c.joined;
        return {
          ...c,
          joined: willJoin,
          participantsCount: willJoin ? c.participantsCount + 1 : Math.max(0, c.participantsCount - 1)
        };
      }
      return c;
    }));
  };

  // Add challenge to Resume Studio
  const addChallengeToResume = (
    challenge: CareerChallenge, 
    resumes: ResumeData[], 
    setResumes: (r: ResumeData[] | ((val: ResumeData[]) => ResumeData[])) => void
  ) => {
    if (resumes.length === 0) {
      return { success: false, message: 'Please create a resume first in Resume Studio.' };
    }

    const updated = [...resumes];
    const resume = updated[0];

    const alreadyAdded = resume.projects.some(p => p.name.toLowerCase() === challenge.title.toLowerCase());
    if (alreadyAdded) {
      return { success: false, message: 'This project is already on your resume.' };
    }

    const challengeBullet = `Architected ${challenge.title} using ${challenge.skills.slice(0, 3).join(', ')}, optimizing performance and implementing robust business logic.`;
    const featureBullet = `Completed rigorous multi-stage requirements including database modeling, API endpoints, and validation pipelines.`;

    resume.projects.unshift({
      name: challenge.title,
      technologies: challenge.skills.join(', '),
      description: [challenge.proofDescription, challengeBullet, featureBullet]
    });

    // Also add skills to resume if missing
    challenge.skills.forEach(s => {
      if (!resume.skills.includes(s)) {
        resume.skills.push(s);
      }
    });

    setResumes(updated);
    return { success: true, message: `"${challenge.title}" added to your resume!` };
  };

  return {
    challenges,
    campusChallenges,
    leaderboard,
    achievements,
    weeklyChallenge,
    startChallenge,
    toggleStep,
    submitChallenge,
    joinCampusChallenge,
    addChallengeToResume,
    setChallenges
  };
}
