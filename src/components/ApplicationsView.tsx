import React from 'react';
import { Trash2 } from 'lucide-react';
import type {
  ApplicationStatus,
  OpportunityItem,
  StudentProfile,
  WorkspaceTab,
} from '../types/career';

interface ApplicationsViewProps {
  profile: StudentProfile;
  opportunities: OpportunityItem[];
  onUpdateStatus: (oppId: string, status: ApplicationStatus) => void;
  onUpdateNote: (oppId: string, note: string) => void;
  onUntrack: (oppId: string) => void;
  onNavigate: (tab: WorkspaceTab) => void;
}

const STATUSES: ApplicationStatus[] = [
  'Discovered',
  'Preparing',
  'Applied',
  'Interviewing',
  'Selected',
];

export const ApplicationsView: React.FC<ApplicationsViewProps> = ({
  profile,
  opportunities,
  onUpdateStatus,
  onUpdateNote,
  onUntrack,
  onNavigate,
}) => {
  const tracked = opportunities.filter((o) => o.saved);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-slate-500">
            07 · Internships, Hackathons &amp; Application Tracker
          </p>
          <h1 className="font-display text-2xl lg:text-3xl font-semibold text-slate-900 mt-1 text-balance">
            Stay ahead of every deadline and eligibility step.
          </h1>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            Manage every competition, scholarship, and internship you&apos;ve saved in one clean tracker—no scattered spreadsheets.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('opportunities')}
          className="px-4 py-2 text-xs font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Discover More Opportunities
        </button>
      </div>

      {tracked.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-3">
          <p className="text-base font-semibold text-slate-900">Your application pipeline is empty</p>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            Head to the Opportunities tab and click &ldquo;Track&rdquo; on any hackathon, scholarship, or internship matched to {profile.stageLabel}.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('opportunities')}
            className="px-4 py-2 text-xs font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg cursor-pointer"
          >
            Browse Opportunities
          </button>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-medium text-slate-500">
                  <th className="py-3 px-4">Opportunity</th>
                  <th className="py-3 px-4">Type</th>
                  <th className="py-3 px-4">Deadline</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Next Action</th>
                  <th className="py-3 px-4 text-right">Remove</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {tracked.map((opp) => {
                  const stageMatched = opp.stageFit.includes(profile.stage);
                  return (
                    <tr key={opp.id} className="hover:bg-slate-50/60 transition-colors">
                      <td className="py-3.5 px-4 align-top">
                        <p className="font-medium text-slate-900">{opp.title}</p>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {opp.organizer} ·{' '}
                          <span className={stageMatched ? 'text-emerald-700' : 'text-amber-700'}>
                            {stageMatched ? 'Eligible now' : 'Future / Stretch stage'}
                          </span>
                        </p>
                      </td>
                      <td className="py-3.5 px-4 align-top text-xs text-slate-600 whitespace-nowrap">
                        {opp.type}
                      </td>
                      <td className="py-3.5 px-4 align-top text-xs font-mono tabular-nums text-slate-700 whitespace-nowrap">
                        {opp.deadline}
                      </td>
                      <td className="py-3.5 px-4 align-top">
                        <select
                          aria-label={`Status for ${opp.title}`}
                          value={opp.applicationStatus}
                          onChange={(e) =>
                            onUpdateStatus(opp.id, e.target.value as ApplicationStatus)
                          }
                          className="px-2.5 py-1.5 text-xs font-medium bg-slate-50 border border-slate-200 rounded-lg text-slate-800"
                        >
                          {STATUSES.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="py-3.5 px-4 align-top min-w-[240px]">
                        <input
                          type="text"
                          value={opp.nextActionNote}
                          onChange={(e) => onUpdateNote(opp.id, e.target.value)}
                          aria-label={`Next action note for ${opp.title}`}
                          className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                        />
                      </td>
                      <td className="py-3.5 px-4 align-top text-right">
                        <button
                          type="button"
                          onClick={() => onUntrack(opp.id)}
                          aria-label={`Remove ${opp.title} from tracker`}
                          className="p-1.5 text-slate-400 hover:text-red-600 rounded-md transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
