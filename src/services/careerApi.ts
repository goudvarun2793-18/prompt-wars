import type {
  CareerMatch,
  CareerOSState,
  IdentityAssets,
  ProjectBlueprint,
  RoadmapPhase,
  SkillItem,
  StudentProfile,
  WeeklyActionItem,
  WorkspaceTab,
} from '../types/career';

async function postJson<T>(url: string, body: unknown): Promise<T> {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data?.error || `Request failed (${response.status})`);
  }
  return data as T;
}

export async function discoverCareers(input: {
  stageLabel: string;
  confusionStatement: string;
  interests: string[];
  strengths: string[];
  constraints: string;
}): Promise<{ recommendations: CareerMatch[] }> {
  return postJson('/api/career/discover', input);
}

export async function generateConnectedRoadmap(input: {
  profile: StudentProfile;
  targetCareer: string;
  recommendedStream: string;
}): Promise<{
  roadmap: RoadmapPhase[];
  skills: Omit<SkillItem, 'currentLevel'>[];
  projects: (Omit<ProjectBlueprint, 'architectureSteps' | 'githubReadmeDraft' | 'status'> & {
    architectureSteps: string[];
  })[];
  weeklyPlan: Omit<WeeklyActionItem, 'completed'>[];
}> {
  return postJson('/api/career/roadmap', input);
}

export async function evaluateSkillPractice(input: {
  stageLabel: string;
  targetCareer: string;
  skillName: string;
  practicePrompt: string;
  studentAnswer: string;
}): Promise<{
  verdict: string;
  whatWorked: string;
  gapToClose: string;
  nextExercise: string;
  recommendedLevel: string;
}> {
  return postJson('/api/career/skill-check', input);
}

export async function generateProjectBlueprint(input: {
  profile: StudentProfile;
  projectTitle: string;
  projectGoal: string;
}): Promise<{
  title: string;
  difficulty: 'Starter' | 'Intermediate' | 'Capstone';
  problemStatement: string;
  skillsUsed: string[];
  architectureSteps: string[];
  githubReadmeDraft: string;
  openSourceSuggestion: string;
}> {
  return postJson('/api/career/project-guide', input);
}

export async function optimizeIdentity(input: {
  profile: StudentProfile;
  skills: SkillItem[];
  projects: ProjectBlueprint[];
  targetOpportunity: string;
}): Promise<IdentityAssets> {
  return postJson('/api/career/optimize-identity', input);
}

export async function runMockInterviewTurn(input: {
  profile: StudentProfile;
  targetRole: string;
  history: { role: 'interviewer' | 'student'; text: string }[];
  latestAnswer: string;
}): Promise<{
  coachingFeedback: string;
  nextQuestion: string;
  focusSkill: string;
}> {
  return postJson('/api/career/mock-interview', input);
}

export async function askCareerAgent(input: {
  state: CareerOSState;
  userMessage?: string;
  mode: 'chat' | 'weekly_plan';
}): Promise<{
  reply?: string;
  nextActionLabel?: string;
  nextActionTab?: WorkspaceTab;
  agentSummary?: string;
  weeklyPlan?: Omit<WeeklyActionItem, 'completed'>[];
}> {
  return postJson('/api/career/agent', input);
}
