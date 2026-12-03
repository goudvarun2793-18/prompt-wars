import React, { useState } from 'react';
import { ArrowRight, Compass, Loader2, Plus, X } from 'lucide-react';
import type { CareerMatch, EducationStage, StudentProfile } from '../types/career';

interface DiscoverViewProps {
  profile: StudentProfile;
  careerMatches: CareerMatch[];
  onDiscover: (input: {
    name: string;
    stage: EducationStage;
    stageLabel: string;
    confusionStatement: string;
    interests: string[];
    strengths: string[];
    constraints: string;
    weeklyHoursAvailable: number;
  }) => Promise<void>;
  onSelectCareerPath: (match: CareerMatch) => Promise<void>;
  isDiscovering: boolean;
  isBuildingRoadmap: boolean;
}

const STAGE_OPTIONS: { value: EducationStage; label: string }[] = [
  { value: 'class_10', label: 'Class 10 Graduate' },
  { value: 'class_12', label: 'Class 12 / Intermediate' },
  { value: 'college_early', label: 'College Year 1–2' },
  { value: 'college_final', label: 'College Final Year' },
  { value: 'graduate', label: 'Recent Graduate' },
];

const QUICK_INTERESTS = [
  'Building apps & websites',
  'AI & robotics',
  'Visual design & UX',
  'Math & logic puzzles',
  'Business & startups',
  'Biology & health tech',
  'Data & economics',
  'Writing & communication',
];

export const DiscoverView: React.FC<DiscoverViewProps> = ({
  profile,
  careerMatches,
  onDiscover,
  onSelectCareerPath,
  isDiscovering,
  isBuildingRoadmap,
}) => {
  const [name, setName] = useState(profile.name);
  const [stage, setStage] = useState<EducationStage>(profile.stage);
  const [confusionStatement, setConfusionStatement] = useState(profile.confusionStatement);
  const [interests, setInterests] = useState<string[]>(profile.interests);
  const [customInterest, setCustomInterest] = useState('');
  const [strengthsText, setStrengthsText] = useState(profile.strengths.join(', '));
  const [constraints, setConstraints] = useState(profile.constraints);
  const [weeklyHours, setWeeklyHours] = useState(profile.weeklyHoursAvailable);

  const stageLabel = STAGE_OPTIONS.find((s) => s.value === stage)?.label || 'Student';

  const toggleInterest = (item: string) => {
    setInterests((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const addCustomInterest = () => {
    const trimmed = customInterest.trim();
    if (!trimmed) return;
    if (!interests.includes(trimmed)) {
      setInterests((prev) => [...prev, trimmed]);
    }
    setCustomInterest('');
  };

  const loadClass10Challenge = () => {
    setName('Ananya');
    setStage('class_10');
    setConfusionStatement(
      "I just finished Class 10. I don't know what career to choose. I don't know what to study, which skills to learn, which projects to build, which hackathons to join, where to find internships or how to get my first job."
    );
    setInterests(['Building apps & websites', 'Math & logic puzzles', 'AI & robotics']);
    setStrengthsText('Curious learner, enjoys problem solving, good at explaining things to friends');
    setConstraints('8 hrs/week after school · Complete beginner in coding');
    setWeeklyHours(8);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const strengths = strengthsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    await onDiscover({
      name: name.trim() || 'Student',
      stage,
      stageLabel,
      confusionStatement: confusionStatement.trim(),
      interests,
      strengths,
      constraints: constraints.trim(),
      weeklyHoursAvailable: weeklyHours,
    });
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-slate-500">01 · Career Discovery & Stream Guidance</p>
          <h1 className="font-display text-2xl lg:text-3xl font-semibold text-slate-900 mt-1 text-balance">
            Where should you start right now?
          </h1>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            Share your current education stage, real constraints, and what feels confusing. Meridian evaluates streams, degrees, and emerging roles specifically for your situation.
          </p>
        </div>
        <button
          type="button"
          onClick={loadClass10Challenge}
          className="px-4 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Load Class 10 Confusion Prompt
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Intake Assessment */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-5 h-fit"
        >
          <div className="space-y-1.5">
            <label htmlFor="student-name" className="block text-xs font-medium text-slate-700">
              Your First Name
            </label>
            <input
              id="student-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div className="space-y-2">
            <span className="block text-xs font-medium text-slate-700">Current Education Stage</span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {STAGE_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setStage(opt.value)}
                  className={`px-3 py-2 text-xs font-medium rounded-lg border text-left transition-colors cursor-pointer ${
                    stage === opt.value
                      ? 'bg-blue-50 border-blue-600 text-blue-800'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="confusion-box" className="block text-xs font-medium text-slate-700">
              What feels unclear right now?
            </label>
            <textarea
              id="confusion-box"
              rows={4}
              value={confusionStatement}
              onChange={(e) => setConfusionStatement(e.target.value)}
              placeholder="Tell us what stream, skills, or career choices feel overwhelming..."
              className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 leading-relaxed"
            />
          </div>

          <div className="space-y-2">
            <span className="block text-xs font-medium text-slate-700">Interests & Curiosity Areas</span>
            <div className="flex flex-wrap gap-2">
              {QUICK_INTERESTS.map((item) => {
                const active = interests.includes(item);
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => toggleInterest(item)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                      active
                        ? 'bg-slate-900 border-slate-900 text-white'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
            {interests
              .filter((x) => !QUICK_INTERESTS.includes(x))
              .map((custom) => (
                <span
                  key={custom}
                  className="inline-flex items-center gap-1.5 mr-2 mt-1 text-xs text-slate-700"
                >
                  <span>{custom}</span>
                  <button
                    type="button"
                    onClick={() => toggleInterest(custom)}
                    aria-label={`Remove ${custom}`}
                    className="text-slate-400 hover:text-slate-700 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </span>
              ))}
            <div className="flex gap-2 pt-1">
              <input
                type="text"
                value={customInterest}
                onChange={(e) => setCustomInterest(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    addCustomInterest();
                  }
                }}
                placeholder="Add another interest..."
                className="flex-1 px-3 py-1.5 text-xs border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              <button
                type="button"
                onClick={addCustomInterest}
                className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg inline-flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add
              </button>
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="strengths-input" className="block text-xs font-medium text-slate-700">
              Strengths (comma-separated)
            </label>
            <input
              id="strengths-input"
              type="text"
              value={strengthsText}
              onChange={(e) => setStrengthsText(e.target.value)}
              className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-medium text-slate-700">
              <label htmlFor="hours-slider">Weekly Study & Build Time</label>
              <span className="font-mono tabular-nums text-slate-900">{weeklyHours} hrs / week</span>
            </div>
            <input
              id="hours-slider"
              type="range"
              min={4}
              max={25}
              step={1}
              value={weeklyHours}
              onChange={(e) => setWeeklyHours(Number(e.target.value))}
              className="w-full accent-blue-700"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="constraints-input" className="block text-xs font-medium text-slate-700">
              Constraints & Context
            </label>
            <input
              id="constraints-input"
              type="text"
              value={constraints}
              onChange={(e) => setConstraints(e.target.value)}
              className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <button
            type="submit"
            disabled={isDiscovering}
            className="w-full py-2.5 px-4 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors inline-flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
          >
            {isDiscovering ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Analyzing Streams & Careers...
              </>
            ) : (
              <>
                <Compass className="w-4 h-4" />
                Analyze My Career Fit
              </>
            )}
          </button>
        </form>

        {/* Right: Personalized Career Pathways */}
        <div className="lg:col-span-7 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold text-slate-900">
              Personalized Career & Stream Paths
            </h2>
            <span className="text-xs text-slate-500 tabular-nums">
              {careerMatches.length} matched options
            </span>
          </div>

          {careerMatches.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-8 text-center space-y-2">
              <p className="text-sm font-medium text-slate-900">No pathways generated yet</p>
              <p className="text-xs text-slate-500">
                Complete the intake on the left and click &ldquo;Analyze My Career Fit&rdquo; to see tailored streams, roles, and first steps.
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {careerMatches.map((match, idx) => {
                const isSelected = profile.targetCareer === match.title;
                return (
                  <article
                    key={match.title}
                    className={`bg-white border rounded-xl p-6 space-y-4 transition-colors ${
                      isSelected ? 'border-blue-600' : 'border-slate-200'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <p className="text-xs font-medium text-slate-500">
                          0{idx + 1}. {match.recommendedStream}
                        </p>
                        <h3 className="font-display text-xl font-semibold text-slate-900 mt-1">
                          {match.title}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => onSelectCareerPath(match)}
                        disabled={isBuildingRoadmap}
                        className={`px-4 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-2 cursor-pointer disabled:opacity-60 ${
                          isSelected
                            ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
                            : 'bg-blue-700 text-white hover:bg-blue-800'
                        }`}
                      >
                        {isBuildingRoadmap ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            Building OS Plan...
                          </>
                        ) : isSelected ? (
                          <>Active Path · Rebuild Plan</>
                        ) : (
                          <>
                            Adopt Path &amp; Build Roadmap
                            <ArrowRight className="w-3.5 h-3.5" />
                          </>
                        )}
                      </button>
                    </div>

                    <p className="text-sm text-slate-700 leading-relaxed">{match.whyItFits}</p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-slate-100 text-xs">
                      <div>
                        <p className="font-semibold text-slate-900">Your 7-Day First Step</p>
                        <p className="text-slate-600 mt-1 leading-relaxed">{match.firstMilestone}</p>
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900">Growth &amp; Alternative Path</p>
                        <p className="text-slate-600 mt-1 leading-relaxed">
                          {match.growthOutlook} Alternative: {match.alternativePath}.
                        </p>
                      </div>
                    </div>

                    <p className="text-xs text-slate-500 pt-1">
                      Core Skills: {match.keySkills.join(' · ')}
                    </p>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
