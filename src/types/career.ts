export type EducationStage =
  | 'class_10'
  | 'class_12'
  | 'college_early'
  | 'college_final'
  | 'graduate';

export type WorkspaceTab =
  | 'overview'
  | 'discover'
  | 'roadmap'
  | 'learn'
  | 'build'
  | 'opportunities'
  | 'identity'
  | 'applications';

export interface StudentProfile {
  id: string;
  name: string;
  avatarUrl?: string;
  stage: EducationStage;
  stageLabel: string;
  confusionStatement: string;
  interests: string[];
  strengths: string[];
  constraints: string;
  targetCareer: string;
  recommendedStreamOrDegree: string;
  alternativePaths: string[];
  weeklyHoursAvailable: number;
}

export interface CareerMatch {
  title: string;
  recommendedStream: string;
  whyItFits: string;
  firstMilestone: string;
  growthOutlook: string;
  keySkills: string[];
  alternativePath: string;
}

export interface RoadmapMilestone {
  id: string;
  title: string;
  category: 'Stream & Academics' | 'Skill' | 'Project' | 'Opportunity' | 'Identity';
  estimatedTime: string;
  actionDetail: string;
  completed: boolean;
}

export interface RoadmapPhase {
  id: string;
  horizon: string;
  title: string;
  summary: string;
  milestones: RoadmapMilestone[];
}

export type SkillLevel = 'Not Started' | 'Exploring' | 'Practicing' | 'Project-Ready';

export interface SkillItem {
  id: string;
  name: string;
  category: string;
  currentLevel: SkillLevel;
  targetLevel: string;
  gapReason: string;
  dailyPlanTask: string;
  resourceTitle: string;
  resourceType: 'Course' | 'Interactive Lab' | 'Documentation' | 'Challenge';
  practicePrompt: string;
}

export interface ProjectStep {
  id: string;
  title: string;
  done: boolean;
}

export interface ProjectBlueprint {
  id: string;
  title: string;
  difficulty: 'Starter' | 'Intermediate' | 'Capstone';
  problemStatement: string;
  skillsUsed: string[];
  architectureSteps: ProjectStep[];
  githubReadmeDraft: string;
  openSourceSuggestion: string;
  status: 'Planned' | 'Building' | 'Shipped';
}

export type OpportunityType =
  | 'Hackathon'
  | 'Internship'
  | 'Scholarship'
  | 'Workshop'
  | 'Competition';

export type ApplicationStatus =
  | 'Discovered'
  | 'Preparing'
  | 'Applied'
  | 'Interviewing'
  | 'Selected';

export interface OpportunityItem {
  id: string;
  title: string;
  type: OpportunityType;
  organizer: string;
  deadline: string;
  eligibility: string;
  whyRecommended: string;
  urlLabel: string;
  stageFit: EducationStage[];
  saved: boolean;
  applicationStatus: ApplicationStatus;
  nextActionNote: string;
}

export interface IdentityAssets {
  headline: string;
  bioSummary: string;
  resumeBullets: { context: string; bullet: string }[];
  portfolioTagline: string;
  readinessNotes: string[];
}

export interface WeeklyActionItem {
  id: string;
  dayWindow: string;
  module: 'Learn' | 'Build' | 'Opportunity' | 'Identity' | 'Explore';
  task: string;
  duration: string;
  completed: boolean;
}

export interface AgentMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  suggestedNextAction?: {
    label: string;
    targetTab: WorkspaceTab;
  };
  timestamp: string;
}

export interface CareerOSState {
  profile: StudentProfile;
  careerMatches: CareerMatch[];
  roadmap: RoadmapPhase[];
  skills: SkillItem[];
  projects: ProjectBlueprint[];
  opportunities: OpportunityItem[];
  identity: IdentityAssets;
  weeklyPlan: WeeklyActionItem[];
  agentMessages: AgentMessage[];
}
