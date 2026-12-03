import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: '2mb' }));

const PORT = Number(process.env.PORT) || 3000;
const MODEL_NAME = 'gemini-4-hydrogen';

function getAIClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured in environment secrets.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function handleApiError(res: express.Response, error: unknown, fallbackMessage: string) {
  console.error('[Career OS AI Error]:', error);
  const message =
    error instanceof Error
      ? error.message
      : fallbackMessage;

  if (message.includes('API_KEY_INVALID') || message.includes('PERMISSION_DENIED')) {
    return res.status(403).json({
      error: 'Gemini API key is missing or invalid. Please check Settings > Secrets.',
    });
  }
  if (message.includes('RESOURCE_EXHAUSTED') || message.includes('429')) {
    return res.status(429).json({
      error: 'AI quota limit reached temporarily. Please wait a moment and try again.',
    });
  }
  return res.status(500).json({ error: message || fallbackMessage });
}

app.post('/api/career/discover', async (req, res) => {
  try {
    const { stageLabel, confusionStatement, interests, strengths, constraints } = req.body;
    const ai = getAIClient();

    const prompt = `
You are an empathetic, deeply practical personal career mentor for students.
Analyze this specific student's situation and recommend 3 genuinely distinct, actionable career paths tailored to them (NOT generic tips).

Student Stage: ${stageLabel}
What the student says: "${confusionStatement}"
Interests: ${(interests || []).join(', ') || 'Still exploring'}
Strengths: ${(strengths || []).join(', ') || 'Curious and willing to learn'}
Time & Constraints: ${constraints || 'Limited time alongside classes'}

Requirements:
- If the student is in Class 10 or Class 12, specify the exact academic stream/subjects (e.g. Science PCM + Computer Science, Commerce + Applied Math, Design/B.Des, Humanities + Economics) and why.
- Make "whyItFits" directly reference their own interests, strengths, and constraints.
- Make "firstMilestone" a concrete 7-day action they can start tonight.
- Include realistic Indian & global context where relevant (streams, entrance paths, hackathons, internships, emerging roles).
`;

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        systemInstruction:
          'You are Meridian, a personal AI career mentor. Return clear, jargon-free, deeply personalized guidance in valid JSON matching the schema.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            recommendations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  recommendedStream: { type: Type.STRING },
                  whyItFits: { type: Type.STRING },
                  firstMilestone: { type: Type.STRING },
                  growthOutlook: { type: Type.STRING },
                  keySkills: { type: Type.ARRAY, items: { type: Type.STRING } },
                  alternativePath: { type: Type.STRING },
                },
                required: [
                  'title',
                  'recommendedStream',
                  'whyItFits',
                  'firstMilestone',
                  'growthOutlook',
                  'keySkills',
                  'alternativePath',
                ],
              },
            },
          },
          required: ['recommendations'],
        },
      },
    });

    const parsed = JSON.parse((response.text ?? '{"recommendations":[]}').trim());
    return res.json(parsed);
  } catch (error) {
    return handleApiError(res, error, 'Failed to generate career discovery matches.');
  }
});

app.post('/api/career/roadmap', async (req, res) => {
  try {
    const { profile, targetCareer, recommendedStream } = req.body;
    const ai = getAIClient();

    const prompt = `
Build a connected Career OS plan for this student who just committed to a target career direction.

Student Name: ${profile.name}
Education Stage: ${profile.stageLabel}
Target Career: ${targetCareer}
Recommended Stream / Degree: ${recommendedStream || profile.recommendedStreamOrDegree}
Interests: ${(profile.interests || []).join(', ')}
Constraints: ${profile.constraints}
Weekly Hours Available: ${profile.weeklyHoursAvailable || 8} hrs/week

Generate:
1. A 3-phase step-by-step roadmap tailored to their stage (${profile.stageLabel}), each phase having 3 concrete milestones with categories from: "Stream & Academics", "Skill", "Project", "Opportunity", "Identity".
2. 4 priority skills with exact gap reasons, daily 25-min micro-tasks, and a practical challenge prompt.
3. 2 tailored build-and-showcase project blueprints matching their level (Starter and Intermediate) with 4 concrete implementation steps and an open-source contribution angle.
4. A 4-item Weekly Action Plan fitted inside ${profile.weeklyHoursAvailable || 8} hours/week.
`;

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        systemInstruction:
          'You design connected, stage-appropriate student roadmaps. Every milestone, skill, project, and weekly task must fit the student education stage realistically.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            roadmap: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  horizon: { type: Type.STRING },
                  title: { type: Type.STRING },
                  summary: { type: Type.STRING },
                  milestones: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        id: { type: Type.STRING },
                        title: { type: Type.STRING },
                        category: { type: Type.STRING },
                        estimatedTime: { type: Type.STRING },
                        actionDetail: { type: Type.STRING },
                      },
                      required: ['id', 'title', 'category', 'estimatedTime', 'actionDetail'],
                    },
                  },
                },
                required: ['id', 'horizon', 'title', 'summary', 'milestones'],
              },
            },
            skills: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  name: { type: Type.STRING },
                  category: { type: Type.STRING },
                  targetLevel: { type: Type.STRING },
                  gapReason: { type: Type.STRING },
                  dailyPlanTask: { type: Type.STRING },
                  resourceTitle: { type: Type.STRING },
                  resourceType: { type: Type.STRING },
                  practicePrompt: { type: Type.STRING },
                },
                required: [
                  'id',
                  'name',
                  'category',
                  'targetLevel',
                  'gapReason',
                  'dailyPlanTask',
                  'resourceTitle',
                  'resourceType',
                  'practicePrompt',
                ],
              },
            },
            projects: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  title: { type: Type.STRING },
                  difficulty: { type: Type.STRING },
                  problemStatement: { type: Type.STRING },
                  skillsUsed: { type: Type.ARRAY, items: { type: Type.STRING } },
                  architectureSteps: { type: Type.ARRAY, items: { type: Type.STRING } },
                  openSourceSuggestion: { type: Type.STRING },
                },
                required: [
                  'id',
                  'title',
                  'difficulty',
                  'problemStatement',
                  'skillsUsed',
                  'architectureSteps',
                  'openSourceSuggestion',
                ],
              },
            },
            weeklyPlan: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  dayWindow: { type: Type.STRING },
                  module: { type: Type.STRING },
                  task: { type: Type.STRING },
                  duration: { type: Type.STRING },
                },
                required: ['id', 'dayWindow', 'module', 'task', 'duration'],
              },
            },
          },
          required: ['roadmap', 'skills', 'projects', 'weeklyPlan'],
        },
      },
    });

    const parsed = JSON.parse((response.text ?? '{}').trim());
    return res.json(parsed);
  } catch (error) {
    return handleApiError(res, error, 'Failed to build personalized career roadmap.');
  }
});

app.post('/api/career/skill-check', async (req, res) => {
  try {
    const { stageLabel, targetCareer, skillName, practicePrompt, studentAnswer } = req.body;
    const ai = getAIClient();

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: `
Student Stage: ${stageLabel}
Target Career: ${targetCareer}
Skill Being Practiced: ${skillName}
Prompt Given: ${practicePrompt}
Student's Answer: "${studentAnswer}"

Evaluate their reasoning warmly and specifically. Point out what they got right, clarify any gap, and give one immediate 10-minute follow-up exercise.
`,
      config: {
        systemInstruction:
          'You are an encouraging, rigorous mentor evaluating a student practice submission. Keep feedback concise, specific, and practical.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            verdict: { type: Type.STRING },
            whatWorked: { type: Type.STRING },
            gapToClose: { type: Type.STRING },
            nextExercise: { type: Type.STRING },
            recommendedLevel: { type: Type.STRING },
          },
          required: ['verdict', 'whatWorked', 'gapToClose', 'nextExercise', 'recommendedLevel'],
        },
      },
    });

    return res.json(JSON.parse((response.text ?? '{}').trim()));
  } catch (error) {
    return handleApiError(res, error, 'Failed to evaluate skill exercise.');
  }
});

app.post('/api/career/project-guide', async (req, res) => {
  try {
    const { profile, projectTitle, projectGoal } = req.body;
    const ai = getAIClient();

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: `
Create a complete beginner-to-portfolio project blueprint for this student:
Student Stage: ${profile.stageLabel}
Target Career: ${profile.targetCareer}
Project Idea / Title: ${projectTitle}
Goal: ${projectGoal || 'Build a real working project to showcase on GitHub and hackathons'}

Include 5 concrete build steps, a clean GitHub README.md draft, and one relevant open-source issue or community repo idea they can inspect.
`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            difficulty: { type: Type.STRING },
            problemStatement: { type: Type.STRING },
            skillsUsed: { type: Type.ARRAY, items: { type: Type.STRING } },
            architectureSteps: { type: Type.ARRAY, items: { type: Type.STRING } },
            githubReadmeDraft: { type: Type.STRING },
            openSourceSuggestion: { type: Type.STRING },
          },
          required: [
            'title',
            'difficulty',
            'problemStatement',
            'skillsUsed',
            'architectureSteps',
            'githubReadmeDraft',
            'openSourceSuggestion',
          ],
        },
      },
    });

    return res.json(JSON.parse((response.text ?? '{}').trim()));
  } catch (error) {
    return handleApiError(res, error, 'Failed to generate project blueprint.');
  }
});

app.post('/api/career/optimize-identity', async (req, res) => {
  try {
    const { profile, skills, projects, targetOpportunity } = req.body;
    const ai = getAIClient();

    const skillsSummary = (skills || [])
      .map((s: { name: string; currentLevel: string }) => `${s.name} (${s.currentLevel})`)
      .join(', ');
    const projectsSummary = (projects || [])
      .map((p: { title: string; status: string; problemStatement: string }) => `${p.title} [${p.status}]: ${p.problemStatement}`)
      .join('\n');

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: `
Tailor this student's professional identity (Resume bullets, LinkedIn headline, Portfolio tagline, and readiness gaps) for:
Target Opportunity / Role: ${targetOpportunity || profile.targetCareer}

Student: ${profile.name} (${profile.stageLabel})
Target Career: ${profile.targetCareer}
Skills: ${skillsSummary}
Projects:
${projectsSummary}

Make sure the tone fits their real education stage (no fake senior experience; highlight genuine curiosity, projects, hackathons, and learning velocity).
`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            headline: { type: Type.STRING },
            bioSummary: { type: Type.STRING },
            portfolioTagline: { type: Type.STRING },
            resumeBullets: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  context: { type: Type.STRING },
                  bullet: { type: Type.STRING },
                },
                required: ['context', 'bullet'],
              },
            },
            readinessNotes: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
          required: ['headline', 'bioSummary', 'portfolioTagline', 'resumeBullets', 'readinessNotes'],
        },
      },
    });

    return res.json(JSON.parse((response.text ?? '{}').trim()));
  } catch (error) {
    return handleApiError(res, error, 'Failed to optimize professional identity.');
  }
});

app.post('/api/career/mock-interview', async (req, res) => {
  try {
    const { profile, targetRole, history, latestAnswer } = req.body;
    const ai = getAIClient();

    const transcript = (history || [])
      .map((m: { role: string; text: string }) => `${m.role.toUpperCase()}: ${m.text}`)
      .join('\n');

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: `
You are conducting a supportive, realistic mock interview / readiness conversation for:
Student: ${profile.name} (${profile.stageLabel})
Target Role / Program: ${targetRole || profile.targetCareer}

Conversation so far:
${transcript || 'Just starting the interview.'}

Student's latest response: "${latestAnswer || 'Start the interview with a warm opening question tailored to my stage.'}"

Provide:
1. Brief, honest coaching feedback on their latest response (or opening tip if starting).
2. One focused next interview question appropriate to their stage (conceptual/curiosity-based for Class 10/12; project/problem-solving for college).
`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            coachingFeedback: { type: Type.STRING },
            nextQuestion: { type: Type.STRING },
            focusSkill: { type: Type.STRING },
          },
          required: ['coachingFeedback', 'nextQuestion', 'focusSkill'],
        },
      },
    });

    return res.json(JSON.parse((response.text ?? '{}').trim()));
  } catch (error) {
    return handleApiError(res, error, 'Failed to run mock interview turn.');
  }
});

app.post('/api/career/agent', async (req, res) => {
  try {
    const { state, userMessage, mode } = req.body;
    const ai = getAIClient();

    const completedMilestones = (state.roadmap || [])
      .flatMap((p: { milestones: { title: string; completed: boolean }[] }) => p.milestones)
      .filter((m: { completed: boolean }) => m.completed)
      .map((m: { title: string }) => m.title);

    const pendingMilestones = (state.roadmap || [])
      .flatMap((p: { milestones: { title: string; completed: boolean }[] }) => p.milestones)
      .filter((m: { completed: boolean }) => !m.completed)
      .slice(0, 5)
      .map((m: { title: string }) => m.title);

    const savedOpps = (state.opportunities || [])
      .filter((o: { saved: boolean }) => o.saved)
      .map((o: { title: string; deadline: string; applicationStatus: string }) => `${o.title} (${o.deadline}, status: ${o.applicationStatus})`);

    const contextDigest = `
LIVE STUDENT OS SNAPSHOT:
- Name: ${state.profile.name}
- Stage: ${state.profile.stageLabel}
- Target Career: ${state.profile.targetCareer}
- Stream / Degree Direction: ${state.profile.recommendedStreamOrDegree}
- Time Budget: ${state.profile.weeklyHoursAvailable} hrs/week | Constraints: ${state.profile.constraints}
- Completed Milestones (${completedMilestones.length}): ${completedMilestones.join('; ') || 'None yet'}
- Next Pending Milestones: ${pendingMilestones.join('; ') || 'None'}
- Skills: ${(state.skills || []).map((s: { name: string; currentLevel: string }) => `${s.name}=${s.currentLevel}`).join(', ')}
- Projects: ${(state.projects || []).map((p: { title: string; status: string }) => `${p.title} [${p.status}]`).join(', ')}
- Tracked Opportunities: ${savedOpps.join('; ') || 'None tracked yet'}
`;

    if (mode === 'weekly_plan') {
      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: `
${contextDigest}

Generate an updated, realistic 4-block Weekly Career Action Plan for this coming week that connects their current pending milestones, skill gaps, active projects, and upcoming tracked opportunities within ${state.profile.weeklyHoursAvailable} hours/week.
`,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              agentSummary: { type: Type.STRING },
              weeklyPlan: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    dayWindow: { type: Type.STRING },
                    module: { type: Type.STRING },
                    task: { type: Type.STRING },
                    duration: { type: Type.STRING },
                  },
                  required: ['id', 'dayWindow', 'module', 'task', 'duration'],
                },
              },
            },
            required: ['agentSummary', 'weeklyPlan'],
          },
        },
      });
      return res.json(JSON.parse((response.text ?? '{}').trim()));
    }

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: `
${contextDigest}

Student's question or update: "${userMessage}"

Respond as their personal AI Career Companion who actually remembers their stage, skills, projects, and deadlines. Give direct, step-by-step advice grounded in their live snapshot above (keep it clear, structured, under 180 words), and pick the single best module tab for their immediate next action from: overview, discover, roadmap, learn, build, opportunities, identity, applications.
`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            reply: { type: Type.STRING },
            nextActionLabel: { type: Type.STRING },
            nextActionTab: { type: Type.STRING },
          },
          required: ['reply', 'nextActionLabel', 'nextActionTab'],
        },
      },
    });

    return res.json(JSON.parse((response.text ?? '{}').trim()));
  } catch (error) {
    return handleApiError(res, error, 'Personal AI Career Agent could not respond.');
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      const indexHtml = path.join(distPath, 'index.html');
      if (fs.existsSync(indexHtml)) {
        return res.sendFile(indexHtml);
      }
      return res.status(404).send('Build output not found.');
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Meridian Career OS running on http://localhost:${PORT}`);
  });
}

startServer();
