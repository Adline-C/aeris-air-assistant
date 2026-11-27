import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { evaluateRoutineRisk, calculateOptimalVentilationWindow } from '../utils/airCalculations';
import { PRESET_ACTIVITIES } from '../data/routinePresets';
import { RoutineActivity } from '../types';
import { RoutineSlotCard } from './RoutineSlotCard';
import { ArrowRightLeft, Calendar } from 'lucide-react';

const TIME_SLOTS = [
  'Morning (06:00 - 10:00)',
  'Afternoon (11:00 - 16:00)',
  'Evening (17:00 - 21:00)',
] as const;

export const DailyPlanView: React.FC = () => {
  const { airData, household } = useApp();
  const [activeActivities, setActiveActivities] = useState<RoutineActivity[]>(PRESET_ACTIVITIES);

  const aqi = airData?.current.aqi ?? 50;
  const pm25 = airData?.current.pm2_5 ?? 15;

  const hourly = airData?.hourly ?? {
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

  return (
    <div className="space-y-6 animate-fade-in">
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

      <div className="space-y-6">
        {TIME_SLOTS.map((slot) => {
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
                  {slotActivities.map((act) => (
                    <RoutineSlotCard
                      key={act.id}
                      activity={act}
                      verdict={evaluateRoutineRisk(act.category, aqi, pm25, household)}
                      onRemove={handleToggleActivity}
                    />
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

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
