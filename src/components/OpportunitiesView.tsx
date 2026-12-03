import React, { useState } from 'react';
import { Bookmark, Check, Search } from 'lucide-react';
import type { OpportunityItem, OpportunityType, StudentProfile } from '../types/career';

interface OpportunitiesViewProps {
  profile: StudentProfile;
  opportunities: OpportunityItem[];
  onToggleSave: (oppId: string) => void;
}

const TYPES: ('All' | OpportunityType)[] = [
  'All',
  'Hackathon',
  'Internship',
  'Scholarship',
  'Competition',
  'Workshop',
];

export const OpportunitiesView: React.FC<OpportunitiesViewProps> = ({
  profile,
  opportunities,
  onToggleSave,
}) => {
  const [typeFilter, setTypeFilter] = useState<'All' | OpportunityType>('All');
  const [onlyStageFit, setOnlyStageFit] = useState(true);
  const [query, setQuery] = useState('');

  const filtered = opportunities.filter((opp) => {
    if (typeFilter !== 'All' && opp.type !== typeFilter) return false;
    if (onlyStageFit && !opp.stageFit.includes(profile.stage)) return false;
    if (query.trim()) {
      const q = query.toLowerCase();
      return (
        opp.title.toLowerCase().includes(q) ||
        opp.organizer.toLowerCase().includes(q) ||
        opp.eligibility.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-slate-500">
            05 · Unified Discovery Hub · {profile.stageLabel}
          </p>
          <h1 className="font-display text-2xl lg:text-3xl font-semibold text-slate-900 mt-1 text-balance">
            Hackathons, internships, scholarships &amp; workshops in one place.
          </h1>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            Filtered automatically for {profile.stageLabel} eligibility. Save any opportunity to sync its deadline into your Application Tracker and Weekly Plan.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setOnlyStageFit(!onlyStageFit)}
          className={`px-4 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            onlyStageFit
              ? 'bg-blue-50 border-blue-600 text-blue-800'
              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
          }`}
        >
          {onlyStageFit ? `Showing ${profile.stageLabel} Matches` : 'Showing All Education Stages'}
        </button>
      </div>

      {/* Filter Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg w-fit">
          {TYPES.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTypeFilter(t)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                typeFilter === t
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search hackathons, internships..."
            aria-label="Search opportunities"
            className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
      </div>

      {/* Opportunities Grid */}
      {filtered.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-8 text-center space-y-2">
          <p className="text-sm font-medium text-slate-900">
            No opportunities match your current filter.
          </p>
          <p className="text-xs text-slate-500">
            Try switching off the stage filter or picking &ldquo;All&rdquo; categories above.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filtered.map((opp) => (
            <article
              key={opp.id}
              className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs text-slate-500 tabular-nums">
                      {opp.type} · Deadline {opp.deadline} · {opp.organizer}
                    </p>
                    <h2 className="font-display text-lg font-semibold text-slate-900 mt-1">
                      {opp.title}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleSave(opp.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 cursor-pointer ${
                      opp.saved
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {opp.saved ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        Tracked
                      </>
                    ) : (
                      <>
                        <Bookmark className="w-3.5 h-3.5" />
                        Track
                      </>
                    )}
                  </button>
                </div>

                <p className="text-xs text-slate-700 leading-relaxed">
                  <span className="font-semibold text-slate-900">Why it fits you: </span>
                  {opp.whyRecommended}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 text-xs text-slate-500 space-y-1">
                <p>Eligibility: {opp.eligibility}</p>
                <p className="font-mono text-slate-400">{opp.urlLabel}</p>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
