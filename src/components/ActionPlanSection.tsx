import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { generateTodayActionPlan, getAQITier } from '../utils/airCalculations';
import { ActionTiming } from '../types';
import { Clock, Sparkles, ChevronDown, ChevronUp } from 'lucide-react';

export const ActionPlanSection: React.FC = () => {
  const { airData, household } = useApp();
  const [filterTiming, setFilterTiming] = useState<ActionTiming | 'All'>('All');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const aqi = airData?.current.aqi ?? 50;
  const tier = getAQITier(aqi);
  const actions = generateTodayActionPlan(tier.tier, household);

  const filteredActions =
    filterTiming === 'All'
      ? actions
      : actions.filter((item) => item.timing === filterTiming);

  return (
    <section aria-labelledby="action-plan-title" className="space-y-4">
      {/* Header and Filter Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-forest font-mono">
            PERSONALIZED MITIGATION DIRECTIVES
          </span>
          <h2 id="action-plan-title" className="font-display font-bold text-2xl text-gray-900 tracking-tight">
            Today's Air Action Plan
          </h2>
          <p className="text-xs text-gray-500">
            Tailored to {household.city} smog levels & household demographics
          </p>
        </div>

        {/* Timing filter pills */}
        <div className="flex items-center gap-1.5 bg-white p-1 rounded-lg border border-border">
          {(['All', 'Morning', 'Commute', 'At Home'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setFilterTiming(t)}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-all ${
                filterTiming === t
                  ? 'bg-forest text-white shadow-2xs'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-canvas'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Action Plan Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredActions.length === 0 ? (
          <div className="md:col-span-2 bg-white rounded-xl border border-border p-8 text-center">
            <p className="text-sm text-gray-500">
              No elevated risk actions currently required for this category under current air quality.
            </p>
          </div>
        ) : (
          filteredActions.map((action) => {
            const isExpanded = expandedId === action.id;
            return (
              <article
                key={action.id}
                className="bg-white rounded-xl border border-border p-5 shadow-xs hover:border-[#165B49]/40 transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Top Meta Badges */}
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-sage-mint text-forest text-[11px] font-bold border border-[#C2E0D4] flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {action.timing}
                    </span>
                    <span className="text-[11px] font-mono text-gray-500 font-semibold">
                      {action.effortCost}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-lg text-gray-900 leading-snug mb-2">
                    {action.title}
                  </h3>

                  <div className="space-y-2 text-xs text-gray-600 mb-3">
                    <p>
                      <strong className="text-gray-800">What to do:</strong> {action.whatToDo}
                    </p>
                    <p>
                      <strong className="text-gray-800">When to do it:</strong> {action.whenToDo}
                    </p>
                  </div>

                  {/* Impact Highlight Badge */}
                  <div className="p-2.5 rounded-lg bg-canvas border border-border text-xs mb-3 flex items-start gap-2">
                    <Sparkles className="w-4 h-4 text-forest flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-forest block">Estimated Impact:</span>
                      <span className="text-gray-700">{action.estimatedImpact}</span>
                    </div>
                  </div>
                </div>

                {/* Collapsible Assumptions & Scientific Reasoning */}
                <div className="pt-2 border-t border-border">
                  <button
                    onClick={() => setExpandedId(isExpanded ? null : action.id)}
                    aria-expanded={isExpanded}
                    className="w-full flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-forest hover:text-forest-dark"
                  >
                    <span>Why it matters & Assumptions</span>
                    {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </button>

                  {isExpanded && (
                    <div className="mt-2.5 space-y-2 text-xs text-gray-600 bg-canvas p-3 rounded-lg border border-border animate-fade-in">
                      <p>
                        <strong className="text-gray-800">Mechanism:</strong> {action.whyItMatters}
                      </p>
                      <p>
                        <strong className="text-gray-800">Who benefits most:</strong> {action.whoBenefitsMost}
                      </p>
                      <p className="text-[11px] text-gray-500 italic">
                        <strong className="text-gray-700 not-italic">Assumptions:</strong> {action.transparentAssumptions}
                      </p>
                    </div>
                  )}
                </div>
              </article>
            );
          })
        )}
      </div>
    </section>
  );
};
