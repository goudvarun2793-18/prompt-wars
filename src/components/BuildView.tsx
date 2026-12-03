import React, { useState } from 'react';
import { Check, CheckSquare, Copy, Loader2, Plus, Square } from 'lucide-react';
import type { ProjectBlueprint, StudentProfile } from '../types/career';
import { generateProjectBlueprint } from '../services/careerApi';

interface BuildViewProps {
  profile: StudentProfile;
  projects: ProjectBlueprint[];
  onToggleProjectStep: (projectId: string, stepId: string) => void;
  onUpdateProjectStatus: (
    projectId: string,
    status: ProjectBlueprint['status']
  ) => void;
  onAddProject: (project: ProjectBlueprint) => void;
}

export const BuildView: React.FC<BuildViewProps> = ({
  profile,
  projects,
  onToggleProjectStep,
  onUpdateProjectStatus,
  onAddProject,
}) => {
  const [ideaTitle, setIdeaTitle] = useState('');
  const [ideaGoal, setIdeaGoal] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [openReadmeId, setOpenReadmeId] = useState<string | null>(
    projects[0]?.id || null
  );

  const handleGenerateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ideaTitle.trim()) return;
    setIsGenerating(true);
    setError(null);
    try {
      const res = await generateProjectBlueprint({
        profile,
        projectTitle: ideaTitle.trim(),
        projectGoal: ideaGoal.trim(),
      });
      const newProj: ProjectBlueprint = {
        id: `proj-${Date.now()}`,
        title: res.title,
        difficulty: res.difficulty,
        problemStatement: res.problemStatement,
        skillsUsed: res.skillsUsed,
        architectureSteps: res.architectureSteps.map((title, idx) => ({
          id: `step-${Date.now()}-${idx}`,
          title,
          done: false,
        })),
        githubReadmeDraft: res.githubReadmeDraft,
        openSourceSuggestion: res.openSourceSuggestion,
        status: 'Planned',
      };
      onAddProject(newProj);
      setOpenReadmeId(newProj.id);
      setIdeaTitle('');
      setIdeaGoal('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate project blueprint.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopyReadme = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard blocked in sandbox fallback: silently ignore
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs font-medium text-slate-500">
          04 · Build &amp; Showcase · Portfolio &amp; GitHub Studio
        </p>
        <h1 className="font-display text-2xl lg:text-3xl font-semibold text-slate-900 mt-1 text-balance">
          Turn learning into real projects you can show.
        </h1>
        <p className="text-sm text-slate-600 mt-1 max-w-2xl">
          Follow step-by-step build plans tailored to {profile.stageLabel}, generate GitHub README documentation, and find beginner-friendly open-source contributions.
        </p>
      </div>

      {/* Generate Custom Project Blueprint */}
      <form
        onSubmit={handleGenerateProject}
        className="bg-white border border-slate-200 rounded-xl p-6 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-lg font-semibold text-slate-900">
            Plan a Custom Project with AI
          </h2>
          <span className="text-xs text-slate-500">Tailored to {profile.targetCareer}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
          <input
            type="text"
            value={ideaTitle}
            onChange={(e) => setIdeaTitle(e.target.value)}
            placeholder="Project idea (e.g. Offline Bus Route Finder for School Students)"
            className="lg:col-span-5 px-3.5 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
          <input
            type="text"
            value={ideaGoal}
            onChange={(e) => setIdeaGoal(e.target.value)}
            placeholder="Goal (e.g. Submit to ATL Hackathon or showcase on GitHub)"
            className="lg:col-span-5 px-3.5 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
          <button
            type="submit"
            disabled={isGenerating || !ideaTitle.trim()}
            className="lg:col-span-2 px-4 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap disabled:opacity-60 cursor-pointer"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Planning...
              </>
            ) : (
              <>
                <Plus className="w-4 h-4" />
                Build Plan
              </>
            )}
          </button>
        </div>
        {error && <p className="text-xs text-red-600">{error}</p>}
      </form>

      {/* Project Blueprints */}
      <div className="space-y-6">
        {projects.map((proj) => {
          const doneCount = proj.architectureSteps.filter((s) => s.done).length;
          const showReadme = openReadmeId === proj.id;

          return (
            <article
              key={proj.id}
              className="bg-white border border-slate-200 rounded-xl p-6 space-y-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
                <div className="space-y-1">
                  <p className="text-xs text-slate-500 tabular-nums">
                    {proj.difficulty} · {proj.skillsUsed.join(' · ')} · {doneCount}/
                    {proj.architectureSteps.length} steps complete
                  </p>
                  <h3 className="font-display text-xl font-semibold text-slate-900">
                    {proj.title}
                  </h3>
                </div>

                <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                  {(['Planned', 'Building', 'Shipped'] as const).map((status) => (
                    <button
                      key={status}
                      type="button"
                      onClick={() => onUpdateProjectStatus(proj.id, status)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        proj.status === status
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>

              <p className="text-sm text-slate-700 leading-relaxed">{proj.problemStatement}</p>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 space-y-2">
                  <p className="text-xs font-semibold text-slate-900">Build Checklist</p>
                  <div className="divide-y divide-slate-100">
                    {proj.architectureSteps.map((step) => (
                      <button
                        key={step.id}
                        type="button"
                        onClick={() => onToggleProjectStep(proj.id, step.id)}
                        className="w-full py-2.5 flex items-start gap-3 text-left hover:bg-slate-50 rounded-lg px-2 -mx-2 cursor-pointer"
                      >
                        <span className="mt-0.5 shrink-0">
                          {step.done ? (
                            <CheckSquare className="w-4 h-4 text-emerald-600" />
                          ) : (
                            <Square className="w-4 h-4 text-slate-400" />
                          )}
                        </span>
                        <span
                          className={`text-sm ${
                            step.done ? 'line-through text-slate-400' : 'text-slate-800'
                          }`}
                        >
                          {step.title}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-4">
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-1.5">
                    <p className="text-xs font-semibold text-slate-900">
                      Open-Source Connection
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {proj.openSourceSuggestion}
                    </p>
                  </div>

                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setOpenReadmeId(showReadme ? null : proj.id)}
                      className="text-xs font-medium text-blue-700 hover:underline cursor-pointer"
                    >
                      {showReadme ? 'Hide GitHub README Draft' : 'Preview GitHub README Draft'}
                    </button>
                    {showReadme && (
                      <button
                        type="button"
                        onClick={() => handleCopyReadme(proj.id, proj.githubReadmeDraft)}
                        className="text-xs font-medium text-slate-700 hover:text-slate-900 inline-flex items-center gap-1 cursor-pointer"
                      >
                        {copiedId === proj.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            Copy Markdown
                          </>
                        )}
                      </button>
                    )}
                  </div>

                  {showReadme && (
                    <pre className="p-3.5 text-xs font-mono bg-slate-900 text-slate-100 rounded-lg overflow-x-auto whitespace-pre-wrap leading-relaxed">
                      {proj.githubReadmeDraft}
                    </pre>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
