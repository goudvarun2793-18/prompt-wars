import React, { useState } from 'react';
import { Check, Copy, Loader2, MessageSquare, Send, Sparkles } from 'lucide-react';
import type {
  IdentityAssets,
  ProjectBlueprint,
  SkillItem,
  StudentProfile,
} from '../types/career';
import { optimizeIdentity, runMockInterviewTurn } from '../services/careerApi';

interface IdentityViewProps {
  profile: StudentProfile;
  skills: SkillItem[];
  projects: ProjectBlueprint[];
  identity: IdentityAssets;
  onUpdateIdentity: (next: IdentityAssets) => void;
}

interface InterviewTurn {
  role: 'interviewer' | 'student';
  text: string;
  feedback?: string;
  focusSkill?: string;
}

export const IdentityView: React.FC<IdentityViewProps> = ({
  profile,
  skills,
  projects,
  identity,
  onUpdateIdentity,
}) => {
  const [targetOpportunity, setTargetOpportunity] = useState(profile.targetCareer);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [optError, setOptError] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const [interviewRole, setInterviewRole] = useState(profile.targetCareer);
  const [turns, setTurns] = useState<InterviewTurn[]>([]);
  const [answerDraft, setAnswerDraft] = useState('');
  const [isInterviewing, setIsInterviewing] = useState(false);
  const [intError, setIntError] = useState<string | null>(null);

  const handleOptimize = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsOptimizing(true);
    setOptError(null);
    try {
      const updated = await optimizeIdentity({
        profile,
        skills,
        projects,
        targetOpportunity: targetOpportunity.trim() || profile.targetCareer,
      });
      onUpdateIdentity(updated);
    } catch (err) {
      setOptError(err instanceof Error ? err.message : 'Failed to optimize profile.');
    } finally {
      setIsOptimizing(false);
    }
  };

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1600);
    } catch {
      // ignore clipboard errors
    }
  };

  const startInterview = async () => {
    setIsInterviewing(true);
    setIntError(null);
    try {
      const res = await runMockInterviewTurn({
        profile,
        targetRole: interviewRole.trim() || profile.targetCareer,
        history: [],
        latestAnswer: '',
      });
      setTurns([
        {
          role: 'interviewer',
          text: res.nextQuestion,
          feedback: res.coachingFeedback,
          focusSkill: res.focusSkill,
        },
      ]);
    } catch (err) {
      setIntError(err instanceof Error ? err.message : 'Could not start mock interview.');
    } finally {
      setIsInterviewing(false);
    }
  };

  const sendAnswer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!answerDraft.trim()) return;
    const studentMsg = answerDraft.trim();
    const nextHistory = [...turns, { role: 'student' as const, text: studentMsg }];
    setTurns(nextHistory);
    setAnswerDraft('');
    setIsInterviewing(true);
    setIntError(null);

    try {
      const res = await runMockInterviewTurn({
        profile,
        targetRole: interviewRole.trim() || profile.targetCareer,
        history: nextHistory.map((t) => ({ role: t.role, text: t.text })),
        latestAnswer: studentMsg,
      });
      setTurns((prev) => [
        ...prev,
        {
          role: 'interviewer',
          text: res.nextQuestion,
          feedback: res.coachingFeedback,
          focusSkill: res.focusSkill,
        },
      ]);
    } catch (err) {
      setIntError(err instanceof Error ? err.message : 'Could not submit interview answer.');
    } finally {
      setIsInterviewing(false);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs font-medium text-slate-500">
          06 · Professional Identity &amp; Interview Readiness
        </p>
        <h1 className="font-display text-2xl lg:text-3xl font-semibold text-slate-900 mt-1 text-balance">
          Present your skills honestly and stand out for real opportunities.
        </h1>
        <p className="text-sm text-slate-600 mt-1 max-w-2xl">
          Tailor your resume bullets, LinkedIn headline, and portfolio summary directly from your real projects—then practice with an AI mock interviewer calibrated to {profile.stageLabel}.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Resume, LinkedIn & Portfolio Studio */}
        <section className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-6">
          <form onSubmit={handleOptimize} className="space-y-3 border-b border-slate-100 pb-5">
            <label
              htmlFor="target-opp-input"
              className="block text-xs font-semibold text-slate-900"
            >
              Tailor Resume &amp; Bio for a Specific Opportunity or Role
            </label>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                id="target-opp-input"
                type="text"
                value={targetOpportunity}
                onChange={(e) => setTargetOpportunity(e.target.value)}
                placeholder="e.g. ATL Tinkering Marathon or Summer Frontend Intern"
                className="flex-1 px-3.5 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              <button
                type="submit"
                disabled={isOptimizing}
                className="px-4 py-2 text-xs font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 inline-flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
              >
                {isOptimizing ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    Optimizing...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    Tailor with AI
                  </>
                )}
              </button>
            </div>
            {optError && <p className="text-xs text-red-600">{optError}</p>}
          </form>

          <div className="space-y-5">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold text-slate-900">LinkedIn / Profile Headline</p>
                <button
                  type="button"
                  onClick={() => handleCopy('headline', identity.headline)}
                  className="text-xs text-slate-500 hover:text-slate-900 inline-flex items-center gap-1 cursor-pointer"
                >
                  {copiedKey === 'headline' ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-600" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" /> Copy
                    </>
                  )}
                </button>
              </div>
              <p className="text-sm font-medium text-slate-900 bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5">
                {identity.headline}
              </p>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold text-slate-900">About &amp; Portfolio Tagline</p>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy('bio', `${identity.portfolioTagline}\n\n${identity.bioSummary}`)
                  }
                  className="text-xs text-slate-500 hover:text-slate-900 inline-flex items-center gap-1 cursor-pointer"
                >
                  {copiedKey === 'bio' ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-600" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" /> Copy
                    </>
                  )}
                </button>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 space-y-2">
                <p className="text-xs font-medium text-blue-800">{identity.portfolioTagline}</p>
                <p className="text-sm text-slate-700 leading-relaxed">{identity.bioSummary}</p>
              </div>
            </div>

            <div className="space-y-2.5">
              <p className="text-xs font-semibold text-slate-900">Resume Project Bullets</p>
              <div className="divide-y divide-slate-100 border border-slate-200 rounded-lg">
                {identity.resumeBullets.map((item, i) => (
                  <div key={i} className="p-3.5 space-y-1">
                    <p className="text-xs font-medium text-slate-500">{item.context}</p>
                    <p className="text-sm text-slate-800 leading-relaxed">{item.bullet}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-1.5 pt-2 border-t border-slate-100">
              <p className="text-xs font-semibold text-slate-900">Readiness Notes</p>
              <ul className="space-y-1.5 text-xs text-slate-600 list-disc pl-4">
                {identity.readinessNotes.map((note, idx) => (
                  <li key={idx}>{note}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Right: Interactive Mock Interview */}
        <section className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            <div className="border-b border-slate-100 pb-4 space-y-3">
              <div>
                <p className="text-xs text-slate-500">Interactive Practice</p>
                <h2 className="font-display text-lg font-semibold text-slate-900">
                  Mock Interviewer
                </h2>
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={interviewRole}
                  onChange={(e) => setInterviewRole(e.target.value)}
                  aria-label="Target interview role or program"
                  className="flex-1 px-3 py-1.5 text-xs border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
                <button
                  type="button"
                  onClick={startInterview}
                  disabled={isInterviewing}
                  className="px-3.5 py-1.5 text-xs font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-lg whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
                >
                  {turns.length === 0 ? 'Start Session' : 'Restart'}
                </button>
              </div>
            </div>

            <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
              {turns.length === 0 ? (
                <div className="py-10 text-center space-y-2">
                  <MessageSquare className="w-6 h-6 text-slate-400 mx-auto" />
                  <p className="text-sm font-medium text-slate-800">
                    Practice explaining your ideas clearly
                  </p>
                  <p className="text-xs text-slate-500 max-w-xs mx-auto">
                    Click &ldquo;Start Session&rdquo; to get a stage-friendly question on your projects, stream choice, or problem-solving approach.
                  </p>
                </div>
              ) : (
                turns.map((t, idx) => (
                  <div
                    key={idx}
                    className={`rounded-lg p-3.5 text-xs space-y-2 ${
                      t.role === 'interviewer'
                        ? 'bg-slate-50 border border-slate-200 text-slate-800'
                        : 'bg-blue-50 border border-blue-100 text-slate-900 ml-6'
                    }`}
                  >
                    {t.feedback && (
                      <p className="text-slate-600 pb-2 border-b border-slate-200 leading-relaxed">
                        <span className="font-semibold text-slate-900">Mentor Note: </span>
                        {t.feedback}
                      </p>
                    )}
                    <p className="text-sm leading-relaxed font-medium">{t.text}</p>
                    {t.focusSkill && (
                      <p className="text-slate-500">Evaluating: {t.focusSkill}</p>
                    )}
                  </div>
                ))
              )}
              {intError && <p className="text-xs text-red-600">{intError}</p>}
            </div>
          </div>

          <form onSubmit={sendAnswer} className="pt-3 border-t border-slate-100 flex gap-2">
            <input
              type="text"
              value={answerDraft}
              onChange={(e) => setAnswerDraft(e.target.value)}
              disabled={turns.length === 0 || isInterviewing}
              placeholder={
                turns.length === 0
                  ? 'Start the session above first...'
                  : 'Type your answer...'
              }
              className="flex-1 px-3.5 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 disabled:bg-slate-50"
            />
            <button
              type="submit"
              disabled={turns.length === 0 || isInterviewing || !answerDraft.trim()}
              aria-label="Send interview answer"
              className="px-3.5 py-2 text-xs font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg inline-flex items-center gap-1.5 disabled:opacity-50 cursor-pointer"
            >
              {isInterviewing ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Send className="w-3.5 h-3.5" />
              )}
              Reply
            </button>
          </form>
        </section>
      </div>
    </div>
  );
};
