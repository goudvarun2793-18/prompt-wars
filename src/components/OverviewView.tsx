import React, { useState } from 'react';
import { ArrowRight, Check, CheckSquare, Compass, RefreshCw, Square } from 'lucide-react';
import type { CareerOSState, WorkspaceTab } from '../types/career';
import { HERO_BANNER_IMAGE } from '../data/journeys';

interface OverviewViewProps {
  state: CareerOSState;
  onNavigate: (tab: WorkspaceTab) => void;
  onToggleWeeklyTask: (taskId: string) => void;
  onRegenerateWeeklyPlan: () => Promise<void>;
  onAskAgentQuick: (prompt: string) => Promise<void>;
  isRegeneratingPlan: boolean;
}

export const OverviewView: React.FC<OverviewViewProps> = ({
  state,
  onNavigate,
  onToggleWeeklyTask,
  onRegenerateWeeklyPlan,
  onAskAgentQuick,
  isRegeneratingPlan,
}) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [quickQuestion, setQuickQuestion] = useState('');

  const allMilestones = state.roadmap.flatMap((p) => p.milestones);
  const completedMilestones = allMilestones.filter((m) => m.completed).length;
  const activeSkills = state.skills.filter((s) => s.currentLevel !== 'Not Started').length;
  const shippedOrBuilding = state.projects.filter((p) => p.status !== 'Planned').length;
  const trackedOpps = state.opportunities.filter((o) => o.saved);

  const nextMilestone = allMilestones.find((m) => !m.completed);

  const handleQuickSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickQuestion.trim()) return;
    const prompt = quickQuestion.trim();
    setQuickQuestion('');
    await onAskAgentQuick(prompt);
  };

  return (
    <div className="space-y-8">
      {/* Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-white border border-slate-200 rounded-xl p-6 lg:p-8">
        <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
          <div className="space-y-3">
            <p className="text-xs font-medium text-slate-500">
              {state.profile.stageLabel} · {state.profile.recommendedStreamOrDegree}
            </p>
            <h1 className="font-display text-3xl lg:text-4xl font-semibold tracking-tight text-slate-900 text-balance leading-tight">
              From career confusion to a clear weekly plan for {state.profile.name}.
            </h1>
            <p className="text-sm lg:text-base text-slate-600 leading-relaxed max-w-2xl">
              Target direction: <span className="font-semibold text-slate-900">{state.profile.targetCareer}</span>.{' '}
              Every skill, project, hackathon, and application below stays synced to your current stage.
            </p>
          </div>

          <form onSubmit={handleQuickSubmit} className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={quickQuestion}
              onChange={(e) => setQuickQuestion(e.target.value)}
              placeholder="Ask Meridian anything: e.g. Which project should I finish before Dec 22?"
              aria-label="Ask your personal AI career companion"
              className="flex-1 px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white"
            />
            <button
              type="submit"
              className="px-5 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              Ask Companion
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-slate-500">
            <button
              type="button"
              onClick={() => onNavigate('discover')}
              className="font-medium text-blue-700 hover:text-blue-800 hover:underline whitespace-nowrap cursor-pointer"
            >
              Re-run Career Discovery
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => onNavigate('roadmap')}
              className="font-medium text-slate-700 hover:text-slate-900 hover:underline whitespace-nowrap cursor-pointer"
            >
              Open Full Roadmap
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => onNavigate('identity')}
              className="font-medium text-slate-700 hover:text-slate-900 hover:underline whitespace-nowrap cursor-pointer"
            >
              Practice Mock Interview
            </button>
          </div>
        </div>

        <div className="lg:col-span-5">
          {!heroImgFailed ? (
            <div className="h-56 lg:h-full min-h-[220px] rounded-lg overflow-hidden border border-slate-200 bg-slate-100">
              <img
                src={HERO_BANNER_IMAGE}
                alt="Student study desk with notebook and laptop representing structured career planning"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="h-56 lg:h-full min-h-[220px] rounded-lg border border-slate-200 bg-slate-50 flex flex-col items-center justify-center p-6 text-center">
              <Compass className="w-8 h-8 text-blue-700 mb-3" />
              <p className="text-sm font-medium text-slate-900">Career Clarity Workspace</p>
              <p className="text-xs text-slate-500 mt-1">{state.profile.targetCareer}</p>
            </div>
          )}
        </div>
      </section>

      {/* Full-width 4-Column Metric Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 bg-white border border-slate-200 rounded-xl divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
        <div className="p-5">
          <p className="text-xs font-medium text-slate-500">Roadmap Milestones</p>
          <p className="mt-1.5 text-2xl font-semibold text-slate-900 tabular-nums font-mono">
            {completedMilestones}/{allMilestones.length}
          </p>
          <p className="mt-1 text-xs text-slate-500">Completed across phases</p>
        </div>
        <div className="p-5">
          <p className="text-xs font-medium text-slate-500">Active Skills</p>
          <p className="mt-1.5 text-2xl font-semibold text-slate-900 tabular-nums font-mono">
            {activeSkills}/{state.skills.length}
          </p>
          <p className="mt-1 text-xs text-slate-500">In practice or ready</p>
        </div>
        <div className="p-5">
          <p className="text-xs font-medium text-slate-500">Portfolio Builds</p>
          <p className="mt-1.5 text-2xl font-semibold text-slate-900 tabular-nums font-mono">
            {shippedOrBuilding}/{state.projects.length}
          </p>
          <p className="mt-1 text-xs text-slate-500">Building or shipped</p>
        </div>
        <div className="p-5">
          <p className="text-xs font-medium text-slate-500">Tracked Opportunities</p>
          <p className="mt-1.5 text-2xl font-semibold text-slate-900 tabular-nums font-mono">
            {trackedOpps.length}
          </p>
          <p className="mt-1 text-xs text-slate-500">Budget: {state.profile.weeklyHoursAvailable} hrs/wk</p>
        </div>
      </section>

      {/* Two-Column Action Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Weekly Action Plan */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
            <div>
              <h2 className="font-display text-lg font-semibold text-slate-900">
                This Week&apos;s Action Plan
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Fitted to {state.profile.weeklyHoursAvailable} hrs/week across learning, projects, and applications
              </p>
            </div>
            <button
              type="button"
              onClick={onRegenerateWeeklyPlan}
              disabled={isRegeneratingPlan}
              className="px-3.5 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-2 disabled:opacity-50 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isRegeneratingPlan ? 'animate-spin' : ''}`} />
              {isRegeneratingPlan ? 'Updating Plan...' : 'Refresh Plan with AI'}
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {state.weeklyPlan.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onToggleWeeklyTask(item.id)}
                className="w-full py-3.5 flex items-start gap-3.5 text-left hover:bg-slate-50/80 transition-colors rounded-lg px-2 -mx-2 cursor-pointer"
              >
                <span className="mt-0.5 text-blue-700 shrink-0">
                  {item.completed ? (
                    <CheckSquare className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Square className="w-4 h-4 text-slate-400" />
                  )}
                </span>
                <div className="flex-1 min-w-0">
                  <p
                    className={`text-sm font-medium ${
                      item.completed ? 'line-through text-slate-400' : 'text-slate-900'
                    }`}
                  >
                    {item.task}
                  </p>
                  <p className="text-xs text-slate-500 mt-1 tabular-nums">
                    {item.dayWindow} · {item.module} · {item.duration}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Right: Immediate Next Milestone & Deadlines */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-display text-lg font-semibold text-slate-900">
                Immediate Next Milestone
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('roadmap')}
                className="text-xs font-medium text-blue-700 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                View Roadmap
              </button>
            </div>
            {nextMilestone ? (
              <div className="space-y-2 pt-1">
                <p className="text-xs text-slate-500">
                  {nextMilestone.category} · Est. {nextMilestone.estimatedTime}
                </p>
                <p className="text-base font-semibold text-slate-900">{nextMilestone.title}</p>
                <p className="text-sm text-slate-600 leading-relaxed">{nextMilestone.actionDetail}</p>
              </div>
            ) : (
              <div className="flex items-center gap-2 text-sm text-emerald-700">
                <Check className="w-4 h-4" />
                <span>All current roadmap milestones completed.</span>
              </div>
            )}
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-display text-lg font-semibold text-slate-900">
                Tracked Deadlines
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('applications')}
                className="text-xs font-medium text-blue-700 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                Manage Tracker
              </button>
            </div>

            {trackedOpps.length === 0 ? (
              <div className="py-4 space-y-2">
                <p className="text-sm text-slate-500">No hackathons or internships tracked yet.</p>
                <button
                  type="button"
                  onClick={() => onNavigate('opportunities')}
                  className="text-xs font-medium text-blue-700 hover:underline cursor-pointer"
                >
                  Browse matched opportunities
                </button>
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {trackedOpps.slice(0, 3).map((opp) => (
                  <div key={opp.id} className="py-3 first:pt-0 last:pb-0">
                    <p className="text-sm font-medium text-slate-900">{opp.title}</p>
                    <p className="text-xs text-slate-500 mt-1 tabular-nums">
                      {opp.type} · Due {opp.deadline} · Status: {opp.applicationStatus}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
