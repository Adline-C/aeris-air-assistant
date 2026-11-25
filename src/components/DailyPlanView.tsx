import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { evaluateRoutineRisk, calculateOptimalVentilationWindow } from '../utils/airCalculations';
import { RoutineActivity } from '../types';
import { CheckCircle2, AlertTriangle, XCircle, ArrowRightLeft, Trash2, Calendar } from 'lucide-react';

const PRESET_ACTIVITIES: RoutineActivity[] = [
  {
    id: 'school-run',
    title: 'School Drop-off / Walk',
    timeSlot: 'Morning (06:00 - 10:00)',
    category: 'commute',
    exposureRiskFactor: 0.7,
    defaultDescription: '15-minute street-level walk with children near arterial roads.',
  },
  {
    id: 'outdoor-jog',
    title: 'Outdoor Cardio Run',
    timeSlot: 'Morning (06:00 - 10:00)',
    category: 'exercise',
    exposureRiskFactor: 0.9,
    defaultDescription: '45-minute continuous aerobic exertion in city park.',
  },
  {
    id: 'window-vent',
    title: 'Whole-House Window Air Exchange',
    timeSlot: 'Afternoon (11:00 - 16:00)',
    category: 'indoor',
    exposureRiskFactor: 0.4,
    defaultDescription: 'Opening north and south casement windows for cross breeze.',
  },
  {
    id: 'grocery-errand',
    title: 'Local Market & Grocery Errand',
    timeSlot: 'Evening (17:00 - 21:00)',
    category: 'outdoor',
    exposureRiskFactor: 0.6,
    defaultDescription: '30-minute neighborhood errand during evening peak.',
  },
];

export const DailyPlanView: React.FC = () => {
  const { airData, household } = useApp();
  const [activeActivities, setActiveActivities] = useState<RoutineActivity[]>(PRESET_ACTIVITIES);

  const aqi = airData?.current.aqi ?? 50;
  const pm25 = airData?.current.pm2_5 ?? 15;

  const hourly = airData?.hourly || {
    time: ['08:00', '12:00', '14:00', '18:00'],
    pm2_5: [35, 20, 22, 50],
    windSpeed: [6, 12, 14, 5],
    aqi: [80, 55, 60, 95],
  };

  const ventilation = calculateOptimalVentilationWindow(
    hourly.time,
    hourly.pm2_5,
    hourly.windSpeed
  );

  const handleToggleActivity = (activity: RoutineActivity) => {
    if (activeActivities.some((a) => a.id === activity.id)) {
      setActiveActivities(activeActivities.filter((a) => a.id !== activity.id));
    } else {
      setActiveActivities([...activeActivities, activity]);
    }
  };

  const timeSlots = [
    'Morning (06:00 - 10:00)',
    'Afternoon (11:00 - 16:00)',
    'Evening (17:00 - 21:00)',
  ] as const;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="bg-white rounded-xl border border-border p-6 shadow-xs">
        <div className="flex items-center gap-2 mb-1">
          <Calendar className="w-4 h-4 text-forest" />
          <span className="text-[11px] font-bold uppercase tracking-wider text-forest font-mono">
            DYNAMIC DAILY SCHEDULE AUDIT
          </span>
        </div>
        <h2 className="font-display font-bold text-3xl text-gray-900 tracking-tight">
          Routine Builder & Smog Risk Verdicts
        </h2>
        <p className="text-xs sm:text-sm text-gray-600 mt-1 max-w-3xl">
          Toggle your daily outdoor and indoor activities to evaluate real-time exposure risks. Aeris combines current ambient PM2.5, diurnal atmospheric stagnation patterns, and your household profile to suggest safe swaps.
        </p>

        {/* Schedule Swap Highlights */}
        {ventilation.hasSlot && (
          <div className="mt-4 p-3 bg-sage-mint rounded-lg border border-[#C2E0D4] flex items-center justify-between flex-wrap gap-2">
            <span className="text-xs text-forest font-semibold flex items-center gap-1.5">
              <ArrowRightLeft className="w-4 h-4" />
              <strong>Recommended Schedule Swap:</strong> Shift window ventilation & aerobic tasks to {ventilation.startTime} - {ventilation.endTime}.
            </span>
            <span className="text-xs font-mono text-forest bg-white px-2 py-0.5 rounded border border-[#C2E0D4]">
              PM2.5 trough: ~{ventilation.avgPm25} µg/m³
            </span>
          </div>
        )}
      </div>

      {/* Routine Slots */}
      <div className="space-y-6">
        {timeSlots.map((slot) => {
          const slotActivities = activeActivities.filter((a) => a.timeSlot === slot);

          return (
            <div key={slot} className="bg-white rounded-xl border border-border p-6 shadow-xs">
              <div className="flex items-center justify-between pb-4 border-b border-border mb-4">
                <h3 className="font-display font-bold text-xl text-gray-900 uppercase tracking-tight">
                  {slot}
                </h3>
                <span className="text-xs font-mono text-gray-500 font-semibold">
                  {slotActivities.length} Planned
                </span>
              </div>

              {slotActivities.length === 0 ? (
                <p className="text-xs text-gray-400 italic py-2">
                  No activities scheduled for this window.
                </p>
              ) : (
                <div className="space-y-3">
                  {slotActivities.map((act) => {
                    const verdict = evaluateRoutineRisk(
                      act.category,
                      aqi,
                      pm25,
                      household
                    );

                    return (
                      <div
                        key={act.id}
                        className="p-4 rounded-xl border border-border bg-canvas flex flex-col md:flex-row md:items-center justify-between gap-4"
                      >
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-bold text-sm text-gray-900">{act.title}</span>
                            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-white border border-border text-gray-600">
                              {act.category}
                            </span>
                          </div>
                          <p className="text-xs text-gray-600 mb-2">{act.defaultDescription}</p>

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

                        {/* Status Verdict Pill */}
                        <div className="flex md:flex-col items-center md:items-end justify-between md:justify-center gap-2 flex-shrink-0 border-t md:border-t-0 pt-2 md:pt-0 border-border">
                          <VerdictBadge status={verdict.status} score={verdict.riskScore} />
                          <button
                            onClick={() => handleToggleActivity(act)}
                            className="text-xs text-gray-400 hover:text-terracotta-alert flex items-center gap-1 transition-colors"
                            aria-label={`Remove ${act.title}`}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span className="hidden md:inline">Remove</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Available Presets to Add Back */}
      <div className="bg-white rounded-xl border border-border p-5 shadow-xs">
        <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">
          Available Routine Templates
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
          {PRESET_ACTIVITIES.map((act) => {
            const isAdded = activeActivities.some((a) => a.id === act.id);
            return (
              <button
                key={act.id}
                onClick={() => handleToggleActivity(act)}
                className={`p-3 rounded-lg border text-left text-xs transition-all flex flex-col justify-between ${
                  isAdded
                    ? 'border-forest bg-sage-mint/50 font-bold text-forest'
                    : 'border-border bg-canvas text-gray-700 hover:bg-white'
                }`}
              >
                <span className="mb-2">{act.title}</span>
                <span className="text-[10px] uppercase font-mono opacity-80">
                  {isAdded ? '✓ Added' : '+ Add to Schedule'}
                </span>
              </button>
            );
          })}
        </div>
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
