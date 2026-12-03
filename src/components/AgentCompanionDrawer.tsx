import React, { useState } from 'react';
import { ArrowRight, Loader2, Send, X } from 'lucide-react';
import type { AgentMessage, StudentProfile, WorkspaceTab } from '../types/career';

interface AgentCompanionDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  profile: StudentProfile;
  messages: AgentMessage[];
  onSendMessage: (message: string) => Promise<void>;
  onNavigate: (tab: WorkspaceTab) => void;
  isSending: boolean;
  error: string | null;
}

const SUGGESTED_PROMPTS = [
  'What is the single most important thing I should finish this week?',
  'How do my current skills line up with my tracked opportunities?',
  'If I only have 5 hours this weekend, what should I focus on?',
];

export const AgentCompanionDrawer: React.FC<AgentCompanionDrawerProps> = ({
  isOpen,
  onClose,
  profile,
  messages,
  onSendMessage,
  onNavigate,
  isSending,
  error,
}) => {
  const [draft, setDraft] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim() || isSending) return;
    const text = draft.trim();
    setDraft('');
    await onSendMessage(text);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-900/25 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label="Personal AI Career Companion"
    >
      <div className="w-full max-w-md bg-white h-full border-l border-slate-200 flex flex-col justify-between shadow-xl">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-base font-semibold text-slate-900">
              Meridian Companion
            </h2>
            <p className="text-xs text-slate-500">
              Synced to {profile.name} · {profile.stageLabel}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close companion panel"
            className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`rounded-xl p-4 space-y-2.5 text-sm leading-relaxed ${
                msg.role === 'user'
                  ? 'bg-blue-700 text-white ml-8'
                  : 'bg-slate-50 border border-slate-200 text-slate-800 mr-4'
              }`}
            >
              <p className="whitespace-pre-wrap">{msg.content}</p>
              {msg.suggestedNextAction && (
                <button
                  type="button"
                  onClick={() => {
                    onNavigate(msg.suggestedNextAction!.targetTab);
                    onClose();
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:underline pt-1 cursor-pointer"
                >
                  {msg.suggestedNextAction.label}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
              <p
                className={`text-[11px] tabular-nums ${
                  msg.role === 'user' ? 'text-blue-100' : 'text-slate-400'
                }`}
              >
                {msg.timestamp}
              </p>
            </div>
          ))}

          {isSending && (
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 mr-4 flex items-center gap-2 text-xs text-slate-600">
              <Loader2 className="w-4 h-4 animate-spin text-blue-700" />
              Reviewing your roadmap, skills, and deadlines...
            </div>
          )}

          {error && <p className="text-xs text-red-600">{error}</p>}
        </div>

        {/* Footer Prompts + Input */}
        <div className="px-6 py-4 border-t border-slate-200 space-y-3 bg-slate-50/70">
          <div className="flex flex-wrap gap-1.5">
            {SUGGESTED_PROMPTS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => onSendMessage(q)}
                disabled={isSending}
                className="text-left text-[11px] text-slate-600 hover:text-slate-900 bg-white border border-slate-200 hover:bg-slate-100 rounded-md px-2.5 py-1 transition-colors cursor-pointer disabled:opacity-50"
              >
                {q}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="flex gap-2">
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Ask for your next step..."
              className="flex-1 px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
            <button
              type="submit"
              disabled={isSending || !draft.trim()}
              aria-label="Send message to AI companion"
              className="px-4 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg inline-flex items-center justify-center disabled:opacity-50 cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
