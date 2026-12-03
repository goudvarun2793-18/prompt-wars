import React, { useState } from 'react';
import { CheckSquare, Plus, Square } from 'lucide-react';
import type { RoadmapMilestone, RoadmapPhase, StudentProfile } from '../types/career';

interface RoadmapViewProps {
  profile: StudentProfile;
  roadmap: RoadmapPhase[];
  onToggleMilestone: (phaseId: string, milestoneId: string) => void;
  onAddMilestone: (phaseId: string, milestone: Omit<RoadmapMilestone, 'id' | 'completed'>) => void;
}

const CATEGORIES: ('All' | RoadmapMilestone['category'])[] = [
  'All',
  'Stream & Academics',
  'Skill',
  'Project',
  'Opportunity',
  'Identity',
];

export const RoadmapView: React.FC<RoadmapViewProps> = ({
  profile,
  roadmap,
  onToggleMilestone,
  onAddMilestone,
}) => {
  const [filter, setFilter] = useState<'All' | RoadmapMilestone['category']>('All');
  const [addingToPhase, setAddingToPhase] = useState<string | null>(null);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<RoadmapMilestone['category']>('Skill');
  const [newDetail, setNewDetail] = useState('');

  const allMilestones = roadmap.flatMap((p) => p.milestones);
  const completedCount = allMilestones.filter((m) => m.completed).length;
  const pct = allMilestones.length > 0 ? Math.round((completedCount / allMilestones.length) * 100) : 0;

  const handleAdd = (e: React.FormEvent, phaseId: string) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    onAddMilestone(phaseId, {
      title: newTitle.trim(),
      category: newCategory,
      estimatedTime: '2 weeks',
      actionDetail: newDetail.trim() || 'Self-defined step aligned to target career.',
    });
    setNewTitle('');
    setNewDetail('');
    setAddingToPhase(null);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-slate-500">
            02 · Step-by-Step Career Roadmap · {profile.stageLabel}
          </p>
          <h1 className="font-display text-2xl lg:text-3xl font-semibold text-slate-900 mt-1 text-balance">
            {profile.targetCareer}
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Stream / Degree Track: <span className="font-medium text-slate-900">{profile.recommendedStreamOrDegree}</span>
            {profile.alternativePaths.length > 0 && (
              <> · Alternatives: {profile.alternativePaths.join(' / ')}</>
            )}
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl px-5 py-3.5 min-w-[240px]">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Overall Progress</span>
            <span className="font-mono tabular-nums font-medium text-slate-900">
              {completedCount}/{allMilestones.length} ({pct}%)
            </span>
          </div>
          <div className="mt-2 h-2 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-700 transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Category Filter Segmented Control */}
      <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg w-fit">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilter(cat)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              filter === cat
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Phases */}
      <div className="space-y-6">
        {roadmap.map((phase, idx) => {
          const visibleMilestones =
            filter === 'All'
              ? phase.milestones
              : phase.milestones.filter((m) => m.category === filter);

          const phaseDone = phase.milestones.filter((m) => m.completed).length;

          return (
            <section
              key={phase.id}
              className="bg-white border border-slate-200 rounded-xl p-6 space-y-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
                <div>
                  <p className="text-xs font-medium text-slate-500 tabular-nums">
                    0{idx + 1}. {phase.horizon}
                  </p>
                  <h2 className="font-display text-xl font-semibold text-slate-900 mt-1">
                    {phase.title}
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">{phase.summary}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-xs font-mono tabular-nums text-slate-500">
                    {phaseDone}/{phase.milestones.length} done
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setAddingToPhase(addingToPhase === phase.id ? null : phase.id)
                    }
                    className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add Step
                  </button>
                </div>
              </div>

              {addingToPhase === phase.id && (
                <form
                  onSubmit={(e) => handleAdd(e, phase.id)}
                  className="bg-slate-50 border border-slate-200 rounded-lg p-4 grid grid-cols-1 sm:grid-cols-12 gap-3"
                >
                  <input
                    type="text"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="Milestone title..."
                    className="sm:col-span-5 px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                  <select
                    value={newCategory}
                    onChange={(e) =>
                      setNewCategory(e.target.value as RoadmapMilestone['category'])
                    }
                    className="sm:col-span-3 px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg"
                  >
                    {CATEGORIES.filter((c) => c !== 'All').map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={newDetail}
                    onChange={(e) => setNewDetail(e.target.value)}
                    placeholder="Concrete action detail..."
                    className="sm:col-span-4 px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                  <div className="sm:col-span-12 flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setAddingToPhase(null)}
                      className="px-3 py-1.5 text-xs text-slate-600 hover:text-slate-900 cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-1.5 text-xs font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg cursor-pointer"
                    >
                      Save Step
                    </button>
                  </div>
                </form>
              )}

              {visibleMilestones.length === 0 ? (
                <p className="text-xs text-slate-500 py-2">
                  No milestones in &ldquo;{filter}&rdquo; for this phase.
                </p>
              ) : (
                <div className="divide-y divide-slate-100">
                  {visibleMilestones.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => onToggleMilestone(phase.id, m.id)}
                      className="w-full py-3.5 flex items-start gap-3.5 text-left hover:bg-slate-50/70 transition-colors rounded-lg px-2 -mx-2 cursor-pointer"
                    >
                      <span className="mt-0.5 shrink-0">
                        {m.completed ? (
                          <CheckSquare className="w-4 h-4 text-emerald-600" />
                        ) : (
                          <Square className="w-4 h-4 text-slate-400" />
                        )}
                      </span>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <p
                            className={`text-sm font-medium ${
                              m.completed ? 'line-through text-slate-400' : 'text-slate-900'
                            }`}
                          >
                            {m.title}
                          </p>
                          <span className="text-xs text-slate-500 tabular-nums shrink-0">
                            {m.category} · {m.estimatedTime}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                          {m.actionDetail}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
};
