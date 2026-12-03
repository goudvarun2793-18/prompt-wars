import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Briefcase,
  Compass,
  FolderGit2,
  LayoutDashboard,
  Map,
  Menu,
  Radar,
  RotateCcw,
  UserCheck,
  X,
} from 'lucide-react';
import { JOURNEY_PRESETS } from './data/journeys';
import { UNIFIED_OPPORTUNITIES } from './data/opportunities';
import {
  askCareerAgent,
  discoverCareers,
  generateConnectedRoadmap,
} from './services/careerApi';
import type {
  ApplicationStatus,
  CareerMatch,
  CareerOSState,
  EducationStage,
  IdentityAssets,
  ProjectBlueprint,
  RoadmapMilestone,
  SkillLevel,
  WorkspaceTab,
} from './types/career';
import { OverviewView } from './components/OverviewView';
import { DiscoverView } from './components/DiscoverView';
import { RoadmapView } from './components/RoadmapView';
import { LearnView } from './components/LearnView';
import { BuildView } from './components/BuildView';
import { OpportunitiesView } from './components/OpportunitiesView';
import { IdentityView } from './components/IdentityView';
import { ApplicationsView } from './components/ApplicationsView';
import { AgentCompanionDrawer } from './components/AgentCompanionDrawer';

const STORAGE_KEY = 'meridian_career_os_v1';

const SIDEBAR_ITEMS: {
  id: WorkspaceTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'overview', label: 'Overview & Plan', icon: LayoutDashboard },
  { id: 'discover', label: '01. Discover Career', icon: Compass },
  { id: 'roadmap', label: '02. Career Roadmap', icon: Map },
  { id: 'learn', label: '03. Learn & Upskill', icon: BookOpen },
  { id: 'build', label: '04. Build & Showcase', icon: FolderGit2 },
  { id: 'opportunities', label: '05. Opportunities', icon: Radar },
  { id: 'identity', label: '06. Identity & Prep', icon: UserCheck },
  { id: 'applications', label: '07. Applications', icon: Briefcase },
];

const TOP_NAV_LINKS: { id: WorkspaceTab; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'discover', label: 'Discover' },
  { id: 'roadmap', label: 'Roadmap' },
  { id: 'opportunities', label: 'Opportunities' },
  { id: 'identity', label: 'Identity' },
];

function loadInitialState(): CareerOSState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as CareerOSState;
      if (parsed?.profile?.id && parsed?.roadmap) {
        return parsed;
      }
    }
  } catch {
    // ignore storage parse failure
  }
  return JOURNEY_PRESETS.aarav;
}

export default function App() {
  const [state, setState] = useState<CareerOSState>(loadInitialState);
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('overview');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [companionOpen, setCompanionOpen] = useState(false);

  const [isDiscovering, setIsDiscovering] = useState(false);
  const [isBuildingRoadmap, setIsBuildingRoadmap] = useState(false);
  const [isRegeneratingPlan, setIsRegeneratingPlan] = useState(false);
  const [isAgentSending, setIsAgentSending] = useState(false);
  const [globalError, setGlobalError] = useState<string | null>(null);
  const [agentError, setAgentError] = useState<string | null>(null);
  const [avatarFailedMap, setAvatarFailedMap] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [state]);

  const switchJourneyPreset = (presetId: string) => {
    const preset = JOURNEY_PRESETS[presetId];
    if (!preset) return;
    setGlobalError(null);
    setState(preset);
    setActiveTab('overview');
    setMobileNavOpen(false);
  };

  const handleDiscover = async (input: {
    name: string;
    stage: EducationStage;
    stageLabel: string;
    confusionStatement: string;
    interests: string[];
    strengths: string[];
    constraints: string;
    weeklyHoursAvailable: number;
  }) => {
    setIsDiscovering(true);
    setGlobalError(null);
    try {
      const res = await discoverCareers({
        stageLabel: input.stageLabel,
        confusionStatement: input.confusionStatement,
        interests: input.interests,
        strengths: input.strengths,
        constraints: input.constraints,
      });

      setState((prev) => ({
        ...prev,
        profile: {
          ...prev.profile,
          name: input.name,
          stage: input.stage,
          stageLabel: input.stageLabel,
          confusionStatement: input.confusionStatement,
          interests: input.interests,
          strengths: input.strengths,
          constraints: input.constraints,
          weeklyHoursAvailable: input.weeklyHoursAvailable,
        },
        careerMatches: res.recommendations || [],
      }));
    } catch (err) {
      setGlobalError(err instanceof Error ? err.message : 'Career discovery failed.');
    } finally {
      setIsDiscovering(false);
    }
  };

  const handleSelectCareerPath = async (match: CareerMatch) => {
    setIsBuildingRoadmap(true);
    setGlobalError(null);
    try {
      const updatedProfile = {
        ...state.profile,
        targetCareer: match.title,
        recommendedStreamOrDegree: match.recommendedStream,
        alternativePaths: [match.alternativePath],
      };

      const res = await generateConnectedRoadmap({
        profile: updatedProfile,
        targetCareer: match.title,
        recommendedStream: match.recommendedStream,
      });

      setState((prev) => ({
        ...prev,
        profile: updatedProfile,
        roadmap: (res.roadmap || []).map((phase) => ({
          ...phase,
          milestones: (phase.milestones || []).map((m) => ({
            ...m,
            completed: false,
          })),
        })),
        skills: (res.skills || []).map((s) => ({
          ...s,
          currentLevel: 'Not Started' as SkillLevel,
        })),
        projects: (res.projects || []).map((p) => ({
          ...p,
          architectureSteps: (p.architectureSteps || []).map((title, idx) => ({
            id: `${p.id}-s-${idx}`,
            title,
            done: false,
          })),
          githubReadmeDraft: `# ${p.title}\n\n${p.problemStatement}\n\n## Skills\n- ${p.skillsUsed.join('\n- ')}`,
          status: 'Planned' as const,
        })),
        weeklyPlan: (res.weeklyPlan || []).map((w) => ({
          ...w,
          completed: false,
        })),
        opportunities: UNIFIED_OPPORTUNITIES.map((opp) => ({
          ...opp,
          saved: opp.stageFit.includes(updatedProfile.stage) && opp.type !== 'Workshop',
        })),
      }));

      setActiveTab('roadmap');
    } catch (err) {
      setGlobalError(err instanceof Error ? err.message : 'Could not build roadmap.');
    } finally {
      setIsBuildingRoadmap(false);
    }
  };

  const handleToggleMilestone = (phaseId: string, milestoneId: string) => {
    setState((prev) => ({
      ...prev,
      roadmap: prev.roadmap.map((phase) =>
        phase.id === phaseId
          ? {
              ...phase,
              milestones: phase.milestones.map((m) =>
                m.id === milestoneId ? { ...m, completed: !m.completed } : m
              ),
            }
          : phase
      ),
    }));
  };

  const handleAddMilestone = (
    phaseId: string,
    milestone: Omit<RoadmapMilestone, 'id' | 'completed'>
  ) => {
    setState((prev) => ({
      ...prev,
      roadmap: prev.roadmap.map((phase) =>
        phase.id === phaseId
          ? {
              ...phase,
              milestones: [
                ...phase.milestones,
                {
                  ...milestone,
                  id: `custom-${Date.now()}`,
                  completed: false,
                },
              ],
            }
          : phase
      ),
    }));
  };

  const handleUpdateSkillLevel = (skillId: string, level: SkillLevel) => {
    setState((prev) => ({
      ...prev,
      skills: prev.skills.map((s) =>
        s.id === skillId ? { ...s, currentLevel: level } : s
      ),
    }));
  };

  const handleToggleProjectStep = (projectId: string, stepId: string) => {
    setState((prev) => ({
      ...prev,
      projects: prev.projects.map((p) =>
        p.id === projectId
          ? {
              ...p,
              architectureSteps: p.architectureSteps.map((s) =>
                s.id === stepId ? { ...s, done: !s.done } : s
              ),
            }
          : p
      ),
    }));
  };

  const handleUpdateProjectStatus = (
    projectId: string,
    status: ProjectBlueprint['status']
  ) => {
    setState((prev) => ({
      ...prev,
      projects: prev.projects.map((p) =>
        p.id === projectId ? { ...p, status } : p
      ),
    }));
  };

  const handleAddProject = (project: ProjectBlueprint) => {
    setState((prev) => ({
      ...prev,
      projects: [project, ...prev.projects],
    }));
  };

  const handleToggleSaveOpportunity = (oppId: string) => {
    setState((prev) => ({
      ...prev,
      opportunities: prev.opportunities.map((o) =>
        o.id === oppId ? { ...o, saved: !o.saved } : o
      ),
    }));
  };

  const handleUpdateOppStatus = (oppId: string, status: ApplicationStatus) => {
    setState((prev) => ({
      ...prev,
      opportunities: prev.opportunities.map((o) =>
        o.id === oppId ? { ...o, applicationStatus: status } : o
      ),
    }));
  };

  const handleUpdateOppNote = (oppId: string, note: string) => {
    setState((prev) => ({
      ...prev,
      opportunities: prev.opportunities.map((o) =>
        o.id === oppId ? { ...o, nextActionNote: note } : o
      ),
    }));
  };

  const handleUpdateIdentity = (next: IdentityAssets) => {
    setState((prev) => ({ ...prev, identity: next }));
  };

  const handleToggleWeeklyTask = (taskId: string) => {
    setState((prev) => ({
      ...prev,
      weeklyPlan: prev.weeklyPlan.map((w) =>
        w.id === taskId ? { ...w, completed: !w.completed } : w
      ),
    }));
  };

  const handleRegenerateWeeklyPlan = async () => {
    setIsRegeneratingPlan(true);
    setGlobalError(null);
    try {
      const res = await askCareerAgent({ state, mode: 'weekly_plan' });
      if (res.weeklyPlan && res.weeklyPlan.length > 0) {
        setState((prev) => ({
          ...prev,
          weeklyPlan: res.weeklyPlan!.map((w) => ({ ...w, completed: false })),
        }));
      }
    } catch (err) {
      setGlobalError(err instanceof Error ? err.message : 'Failed to refresh weekly plan.');
    } finally {
      setIsRegeneratingPlan(false);
    }
  };

  const handleSendAgentMessage = async (message: string) => {
    const userMsg = {
      id: `u-${Date.now()}`,
      role: 'user' as const,
      content: message,
      timestamp: 'Just now',
    };
    setState((prev) => ({
      ...prev,
      agentMessages: [...prev.agentMessages, userMsg],
    }));
    setIsAgentSending(true);
    setAgentError(null);

    try {
      const res = await askCareerAgent({
        state,
        userMessage: message,
        mode: 'chat',
      });

      const validTabs: WorkspaceTab[] = [
        'overview',
        'discover',
        'roadmap',
        'learn',
        'build',
        'opportunities',
        'identity',
        'applications',
      ];
      const nextTab = validTabs.includes(res.nextActionTab as WorkspaceTab)
        ? (res.nextActionTab as WorkspaceTab)
        : 'overview';

      const assistantMsg = {
        id: `a-${Date.now()}`,
        role: 'assistant' as const,
        content: res.reply || 'Here is your next recommended step.',
        suggestedNextAction: res.nextActionLabel
          ? { label: res.nextActionLabel, targetTab: nextTab }
          : undefined,
        timestamp: 'Just now',
      };

      setState((prev) => ({
        ...prev,
        agentMessages: [...prev.agentMessages, assistantMsg],
      }));
    } catch (err) {
      setAgentError(err instanceof Error ? err.message : 'Companion could not reply.');
    } finally {
      setIsAgentSending(false);
    }
  };

  const handleQuickAskFromOverview = async (prompt: string) => {
    setCompanionOpen(true);
    await handleSendAgentMessage(prompt);
  };

  const renderSidebarContent = () => (
    <div className="flex flex-col justify-between h-full py-5 px-4 space-y-6">
      <nav aria-label="Career OS modules" className="space-y-1">
        {SIDEBAR_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setActiveTab(item.id);
                setMobileNavOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                active
                  ? 'bg-blue-50 text-blue-800'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-blue-700' : 'text-slate-400'}`} />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Live Demo Student Journey Switcher */}
      <div className="border-t border-slate-200 pt-5 space-y-3">
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold text-slate-900">Student Journey Demo</p>
          <button
            type="button"
            onClick={() => switchJourneyPreset(state.profile.id in JOURNEY_PRESETS ? state.profile.id : 'aarav')}
            title="Reset current demo"
            className="text-xs text-slate-500 hover:text-slate-900 inline-flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" /> Reset
          </button>
        </div>

        <div className="space-y-1.5">
          {Object.values(JOURNEY_PRESETS).map((preset) => {
            const isCurrent = state.profile.id === preset.profile.id;
            const imgFailed = avatarFailedMap[preset.profile.id];
            return (
              <button
                key={preset.profile.id}
                type="button"
                onClick={() => switchJourneyPreset(preset.profile.id)}
                className={`w-full flex items-center gap-2.5 p-2 rounded-lg border text-left transition-colors cursor-pointer ${
                  isCurrent
                    ? 'bg-slate-900 border-slate-900 text-white'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                {preset.profile.avatarUrl && !imgFailed ? (
                  <img
                    src={preset.profile.avatarUrl}
                    alt={`${preset.profile.name} portrait`}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setAvatarFailedMap((prev) => ({ ...prev, [preset.profile.id]: true }))
                    }
                    className="w-8 h-8 rounded-full object-cover shrink-0 bg-slate-200"
                  />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-800 flex items-center justify-center text-xs font-semibold shrink-0">
                    {preset.profile.name.slice(0, 1)}
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold truncate">{preset.profile.name}</p>
                  <p
                    className={`text-[11px] truncate ${
                      isCurrent ? 'text-slate-300' : 'text-slate-500'
                    }`}
                  >
                    {preset.profile.stageLabel}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Strict 3-Zone Top Bar */}
      <header className="sticky top-0 z-30 h-16 bg-white border-b border-slate-200 px-4 lg:px-8 flex items-center justify-between gap-8">
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setMobileNavOpen(true)}
            aria-label="Open module navigation"
            className="lg:hidden p-2 -ml-2 text-slate-600 hover:text-slate-900 rounded-lg cursor-pointer"
          >
            <Menu className="w-5 h-5" />
          </button>
          <a
            href="#overview"
            onClick={(e) => {
              e.preventDefault();
              setActiveTab('overview');
            }}
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            Meridian
          </a>
        </div>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
          {TOP_NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => setActiveTab(link.id)}
              className={`hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === link.id ? 'text-slate-900 font-semibold underline' : ''
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="shrink-0">
          <button
            type="button"
            onClick={() => setCompanionOpen(true)}
            className="px-4 py-2 text-xs font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Ask Companion
          </button>
        </div>
      </header>

      {/* Mobile Sidebar Drawer */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-40 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/30"
            onClick={() => setMobileNavOpen(false)}
          />
          <aside className="relative w-72 max-w-[85vw] bg-white h-full border-r border-slate-200 z-10 overflow-y-auto">
            <div className="flex items-center justify-between px-4 h-16 border-b border-slate-200">
              <span className="font-display text-lg font-bold text-slate-900">Meridian</span>
              <button
                type="button"
                onClick={() => setMobileNavOpen(false)}
                aria-label="Close navigation"
                className="p-2 text-slate-500 hover:text-slate-900 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {renderSidebarContent()}
          </aside>
        </div>
      )}

      {/* Main Workspace Frame */}
      <div className="flex-1 flex max-w-[1440px] w-full mx-auto">
        <aside className="hidden lg:block w-64 shrink-0 border-r border-slate-200 bg-white">
          <div className="sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto">
            {renderSidebarContent()}
          </div>
        </aside>

        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">
          {globalError && (
            <div
              role="alert"
              className="mb-6 bg-red-50 border border-red-200 text-red-800 rounded-xl px-4 py-3 flex items-center justify-between gap-4 text-sm"
            >
              <span>{globalError}</span>
              <button
                type="button"
                onClick={() => setGlobalError(null)}
                aria-label="Dismiss error"
                className="text-red-700 hover:text-red-900 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {activeTab === 'overview' && (
            <OverviewView
              state={state}
              onNavigate={setActiveTab}
              onToggleWeeklyTask={handleToggleWeeklyTask}
              onRegenerateWeeklyPlan={handleRegenerateWeeklyPlan}
              onAskAgentQuick={handleQuickAskFromOverview}
              isRegeneratingPlan={isRegeneratingPlan}
            />
          )}

          {activeTab === 'discover' && (
            <DiscoverView
              profile={state.profile}
              careerMatches={state.careerMatches}
              onDiscover={handleDiscover}
              onSelectCareerPath={handleSelectCareerPath}
              isDiscovering={isDiscovering}
              isBuildingRoadmap={isBuildingRoadmap}
            />
          )}

          {activeTab === 'roadmap' && (
            <RoadmapView
              profile={state.profile}
              roadmap={state.roadmap}
              onToggleMilestone={handleToggleMilestone}
              onAddMilestone={handleAddMilestone}
            />
          )}

          {activeTab === 'learn' && (
            <LearnView
              profile={state.profile}
              skills={state.skills}
              onUpdateSkillLevel={handleUpdateSkillLevel}
            />
          )}

          {activeTab === 'build' && (
            <BuildView
              profile={state.profile}
              projects={state.projects}
              onToggleProjectStep={handleToggleProjectStep}
              onUpdateProjectStatus={handleUpdateProjectStatus}
              onAddProject={handleAddProject}
            />
          )}

          {activeTab === 'opportunities' && (
            <OpportunitiesView
              profile={state.profile}
              opportunities={state.opportunities}
              onToggleSave={handleToggleSaveOpportunity}
            />
          )}

          {activeTab === 'identity' && (
            <IdentityView
              profile={state.profile}
              skills={state.skills}
              projects={state.projects}
              identity={state.identity}
              onUpdateIdentity={handleUpdateIdentity}
            />
          )}

          {activeTab === 'applications' && (
            <ApplicationsView
              profile={state.profile}
              opportunities={state.opportunities}
              onUpdateStatus={handleUpdateOppStatus}
              onUpdateNote={handleUpdateOppNote}
              onUntrack={handleToggleSaveOpportunity}
              onNavigate={setActiveTab}
            />
          )}
        </main>
      </div>

      {/* Personal AI Career Agent Slide-Over */}
      <AgentCompanionDrawer
        isOpen={companionOpen}
        onClose={() => setCompanionOpen(false)}
        profile={state.profile}
        messages={state.agentMessages}
        onSendMessage={handleSendAgentMessage}
        onNavigate={setActiveTab}
        isSending={isAgentSending}
        error={agentError}
      />
    </div>
  );
}
