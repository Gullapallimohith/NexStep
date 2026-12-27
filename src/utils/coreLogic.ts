import type { StudentProfile, Job, ResumeData } from '../types';

export const calculateSkillMatch = (studentSkills: string[], requiredSkills: string[]) => {
  if (requiredSkills.length === 0) return 100;
  
  const studentSkillSet = new Set(studentSkills.map(s => s.toLowerCase()));
  const matched = requiredSkills.filter(skill => studentSkillSet.has(skill.toLowerCase()));
  
  return Math.round((matched.length / requiredSkills.length) * 100);
};

export const calculateJobMatch = (student: StudentProfile, job: Job) => {
  const studentSkillNames = student.skills.filter(s => s.isVerified).map(s => s.name);
  const skillMatch = calculateSkillMatch(studentSkillNames, job.requiredSkills);
  
  // Mock calculations for other factors
  const experienceMatch = 70; // Mocked
  const educationMatch = 92; // Mocked
  const resumeMatch = 78; // Mocked

  // Weighted average
  const overall = Math.round((skillMatch * 0.5) + (resumeMatch * 0.2) + (experienceMatch * 0.15) + (educationMatch * 0.15));
  
  return {
    overall,
    breakdown: {
      skills: skillMatch,
      resume: resumeMatch,
      experience: experienceMatch,
      education: educationMatch
    }
  };
};

export const calculateATSScore = (resume: ResumeData, targetJob?: Job) => {
  // Simplified local ATS scoring logic
  let score = 0;
  let breakdown = {
    keywords: 0,
    skills: 0,
    formatting: 0,
    projects: 0,
    experience: 0
  };
  let improvements: string[] = [];

  // 1. Formatting Completeness (max 20)
  if (resume.contact.email && resume.contact.phone && resume.contact.location) breakdown.formatting += 10;
  if (resume.summary.length > 50) breakdown.formatting += 10;

  // 2. Skills (max 25)
  if (resume.skills.length >= 5) breakdown.skills += 25;
  else if (resume.skills.length > 0) breakdown.skills += 15;
  else improvements.push("Add more skills to your resume.");

  // 3. Projects (max 25)
  if (resume.projects.length >= 2) breakdown.projects += 25;
  else if (resume.projects.length === 1) breakdown.projects += 15;
  else improvements.push("Add at least 2 projects with measurable impact.");

  // 4. Experience (max 10)
  if (resume.experience.length >= 1) breakdown.experience += 10;
  else improvements.push("Consider adding internship or practical experience.");

  // 5. Keywords (max 20) - Match against target job if provided
  if (targetJob) {
    const jobKeywords = targetJob.requiredSkills.map(s => s.toLowerCase());
    const resumeText = JSON.stringify(resume).toLowerCase();
    
    let matchedKeywords = 0;
    jobKeywords.forEach(kw => {
      if (resumeText.includes(kw)) {
        matchedKeywords++;
      } else {
        improvements.push(`Mention '${kw}' in your experience or skills.`);
      }
    });
    
    breakdown.keywords = Math.round((matchedKeywords / jobKeywords.length) * 20) || 0;
  } else {
    breakdown.keywords = 15; // default if no job targeted
  }

  score = breakdown.formatting + breakdown.skills + breakdown.projects + breakdown.experience + breakdown.keywords;
  
  // Normalize breakdown to percentages for display
  breakdown = {
    formatting: Math.min(100, Math.round((breakdown.formatting / 20) * 100)),
    skills: Math.min(100, Math.round((breakdown.skills / 25) * 100)),
    projects: Math.min(100, Math.round((breakdown.projects / 25) * 100)),
    experience: Math.min(100, Math.round((breakdown.experience / 10) * 100)),
    keywords: Math.min(100, Math.round((breakdown.keywords / 20) * 100)),
  };

  return { score, breakdown, improvements };
};

// AI Mock Responses
export const getAISuggestion = (input: string) => {
  const lowerInput = input.toLowerCase();
  if (lowerInput.includes('website') && lowerInput.includes('react')) {
    return "Developed a responsive web application using React, implementing reusable components and interactive user workflows to improve engagement.";
  }
  if (lowerInput.includes('expense')) {
    return "Developed a full-stack expense management application using React, Node.js and PostgreSQL, enabling users to track and categorize financial data efficiently.";
  }
  if (lowerInput.includes('api')) {
    return "Designed and implemented a scalable RESTful API using Node.js and Express, ensuring secure data transmission and high performance.";
  }
  
  // Fallback generic enhancement
  return `Successfully implemented and deployed features related to "${input}", adhering to industry best practices and improving overall system reliability.`;
};
