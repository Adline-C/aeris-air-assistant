import React from 'react';
import { RoutineActivity, RoutineVerdict } from '../types';
import { CheckCircle2, AlertTriangle, XCircle, ArrowRightLeft, Trash2 } from 'lucide-react';

interface RoutineSlotCardProps {
  activity: RoutineActivity;
  verdict: RoutineVerdict;
  onRemove: (activity: RoutineActivity) => void;
}

export const RoutineSlotCard: React.FC<RoutineSlotCardProps> = ({
  activity,
  verdict,
  onRemove,
}) => {
  return (
    <div className="p-4 rounded-xl border border-border bg-canvas flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-1">
          <span className="font-bold text-sm text-gray-900">{activity.title}</span>
          <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-white border border-border text-gray-600">
            {activity.category}
          </span>
        </div>
        <p className="text-xs text-gray-600 mb-2">{activity.defaultDescription}</p>

        <div className="text-xs font-medium text-gray-700 bg-white p-2.5 rounded-lg border border-border/80">
          <strong>Recommendation:</strong> {verdict.recommendation}
          {verdict.status !== 'Safe' && (
            <div className="text-forest mt-1 flex items-center gap-1 font-semibold">
              <ArrowRightLeft className="w-3.5 h-3.5 flex-shrink-0" />
              <span>Swap: {verdict.alternativeSuggestion}</span>
            </div>
          )}
        </div>
      </div>

      <div className="flex md:flex-col items-center md:items-end justify-between md:justify-center gap-2 flex-shrink-0 border-t md:border-t-0 pt-2 md:pt-0 border-border">
        <VerdictBadge status={verdict.status} score={verdict.riskScore} />
        <button
          onClick={() => onRemove(activity)}
          className="text-xs text-gray-400 hover:text-terracotta-alert flex items-center gap-1 transition-colors"
          aria-label={`Remove ${activity.title}`}
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span className="hidden md:inline">Remove</span>
        </button>
      </div>
    </div>
  );
};

const VerdictBadge: React.FC<{ status: 'Safe' | 'Adjust Timing' | 'Move Indoors'; score: number }> = ({
  status,
  score,
}) => {
  if (status === 'Safe') {
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-sage-mint text-forest border border-[#C2E0D4]">
        <CheckCircle2 className="w-4 h-4" />
        <span>Safe (Score {score})</span>
      </span>
    );
  }
  if (status === 'Adjust Timing') {
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-bg text-amber-warning border border-[#FDE68A]">
        <AlertTriangle className="w-4 h-4" />
        <span>Adjust Timing (Score {score})</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-terracotta-bg text-terracotta-alert border border-[#FECACA]">
      <XCircle className="w-4 h-4" />
      <span>Move Indoors (Score {score})</span>
    </span>
  );
};
