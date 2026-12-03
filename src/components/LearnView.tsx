import React, { useState } from 'react';
import { BookOpen, CheckCircle2, Loader2 } from 'lucide-react';
import type { SkillItem, SkillLevel, StudentProfile } from '../types/career';
import { evaluateSkillPractice } from '../services/careerApi';

interface LearnViewProps {
  profile: StudentProfile;
  skills: SkillItem[];
  onUpdateSkillLevel: (skillId: string, level: SkillLevel) => void;
}

const LEVELS: SkillLevel[] = ['Not Started', 'Exploring', 'Practicing', 'Project-Ready'];

export const LearnView: React.FC<LearnViewProps> = ({
  profile,
  skills,
  onUpdateSkillLevel,
}) => {
  const [selectedSkillId, setSelectedSkillId] = useState<string>(skills[0]?.id || '');
  const [studentAnswer, setStudentAnswer] = useState('');
  const [isChecking, setIsChecking] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{
    skillId: string;
    verdict: string;
    whatWorked: string;
    gapToClose: string;
    nextExercise: string;
    recommendedLevel: string;
  } | null>(null);

  const selectedSkill = skills.find((s) => s.id === selectedSkillId) || skills[0];

  const handleCheckPractice = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSkill || !studentAnswer.trim()) return;
    setIsChecking(true);
    setError(null);
    try {
      const res = await evaluateSkillPractice({
        stageLabel: profile.stageLabel,
        targetCareer: profile.targetCareer,
        skillName: selectedSkill.name,
        practicePrompt: selectedSkill.practicePrompt,
        studentAnswer: studentAnswer.trim(),
      });
      setFeedback({ skillId: selectedSkill.id, ...res });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to evaluate answer.');
    } finally {
      setIsChecking(false);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs font-medium text-slate-500">
          03 · Learn &amp; Upskill · Skill-Gap Map
        </p>
        <h1 className="font-display text-2xl lg:text-3xl font-semibold text-slate-900 mt-1 text-balance">
          What should you learn next—and how do you prove it?
        </h1>
        <p className="text-sm text-slate-600 mt-1 max-w-2xl">
          Every skill below maps directly to {profile.targetCareer}. Follow the 25-minute daily plan and test your understanding with Meridian&apos;s interactive challenge check.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Skill Gap Inventory */}
        <div className="lg:col-span-6 space-y-4">
          {skills.map((skill) => {
            const active = selectedSkill?.id === skill.id;
            return (
              <div
                key={skill.id}
                className={`bg-white border rounded-xl p-5 space-y-4 transition-colors ${
                  active ? 'border-blue-600' : 'border-slate-200'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedSkillId(skill.id);
                      setError(null);
                    }}
                    className="text-left flex-1 cursor-pointer"
                  >
                    <p className="text-xs text-slate-500">
                      {skill.category} · {skill.resourceType}
                    </p>
                    <h2 className="font-display text-lg font-semibold text-slate-900 mt-0.5">
                      {skill.name}
                    </h2>
                  </button>
                  <select
                    aria-label={`Skill level for ${skill.name}`}
                    value={skill.currentLevel}
                    onChange={(e) =>
                      onUpdateSkillLevel(skill.id, e.target.value as SkillLevel)
                    }
                    className="px-2.5 py-1.5 text-xs font-medium bg-slate-50 border border-slate-200 rounded-lg text-slate-800 shrink-0"
                  >
                    {LEVELS.map((lvl) => (
                      <option key={lvl} value={lvl}>
                        {lvl}
                      </option>
                    ))}
                  </select>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">{skill.gapReason}</p>

                <div className="pt-3 border-t border-slate-100 space-y-1.5 text-xs">
                  <p className="text-slate-700">
                    <span className="font-semibold text-slate-900">Daily Plan: </span>
                    {skill.dailyPlanTask}
                  </p>
                  <p className="text-slate-500">
                    Recommended Resource: {skill.resourceTitle}
                  </p>
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedSkillId(skill.id);
                      setError(null);
                    }}
                    className="text-xs font-medium text-blue-700 hover:underline cursor-pointer"
                  >
                    {active ? 'Selected for Challenge Check' : 'Practice This Skill'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right: Interactive AI Practice & Skill Check */}
        <div className="lg:col-span-6">
          {selectedSkill ? (
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5 lg:sticky lg:top-24">
              <div className="border-b border-slate-100 pb-4">
                <p className="text-xs text-slate-500">
                  Interactive Skill Check · Target: {selectedSkill.targetLevel}
                </p>
                <h2 className="font-display text-xl font-semibold text-slate-900 mt-1">
                  {selectedSkill.name}
                </h2>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-1.5">
                <p className="text-xs font-semibold text-slate-900 inline-flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-blue-700" />
                  Practical Mini-Challenge
                </p>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {selectedSkill.practicePrompt}
                </p>
              </div>

              <form onSubmit={handleCheckPractice} className="space-y-3">
                <label
                  htmlFor="skill-answer"
                  className="block text-xs font-medium text-slate-700"
                >
                  Write your approach, pseudocode, or explanation
                </label>
                <textarea
                  id="skill-answer"
                  rows={5}
                  value={studentAnswer}
                  onChange={(e) => setStudentAnswer(e.target.value)}
                  placeholder="Type how you would solve this step-by-step..."
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 leading-relaxed"
                />
                {error && <p className="text-xs text-red-600">{error}</p>}
                <button
                  type="submit"
                  disabled={isChecking || !studentAnswer.trim()}
                  className="px-4 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors inline-flex items-center gap-2 disabled:opacity-60 cursor-pointer"
                >
                  {isChecking ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Evaluating Understanding...
                    </>
                  ) : (
                    'Check My Understanding'
                  )}
                </button>
              </form>

              {feedback && feedback.skillId === selectedSkill.id && (
                <div className="border-t border-slate-200 pt-5 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-slate-900 inline-flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      {feedback.verdict}
                    </p>
                    <span className="text-xs font-mono text-slate-500">
                      Suggested: {feedback.recommendedLevel}
                    </span>
                  </div>
                  <div className="space-y-2 text-xs text-slate-700 leading-relaxed">
                    <p>
                      <span className="font-semibold text-slate-900">What worked: </span>
                      {feedback.whatWorked}
                    </p>
                    <p>
                      <span className="font-semibold text-slate-900">Gap to close: </span>
                      {feedback.gapToClose}
                    </p>
                    <p>
                      <span className="font-semibold text-slate-900">Next 10-min exercise: </span>
                      {feedback.nextExercise}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-xl p-6 text-sm text-slate-500">
              Select a skill to begin practicing.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
