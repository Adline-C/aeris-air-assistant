import React from 'react';
import { HabitSwap } from '../types';

interface HabitSwapCardProps {
  swap: HabitSwap;
  isSelected: boolean;
  onToggle: (id: string) => void;
}

export const HabitSwapCard: React.FC<HabitSwapCardProps> = ({
  swap,
  isSelected,
  onToggle,
}) => {
  return (
    <article
      className={`bg-white rounded-xl border p-6 shadow-xs transition-all ${
        isSelected ? 'border-forest/60 ring-1 ring-forest/20' : 'border-border opacity-70'
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-border">
        <div className="flex items-center gap-2.5">
          <span className="px-2.5 py-0.5 rounded-full bg-canvas text-gray-700 text-[11px] font-mono font-bold border border-border">
            {swap.category}
          </span>
          <h3 className="font-display font-bold text-xl text-gray-900">
            {swap.baselineTitle} <span className="text-forest font-light">→</span> {swap.swapTitle}
          </h3>
        </div>

        <button
          type="button"
          onClick={() => onToggle(swap.id)}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
            isSelected
              ? 'bg-sage-mint text-forest border border-[#C2E0D4]'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          {isSelected ? '✓ In Your Routine' : '+ Add to Routine'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
        <div className="p-4 rounded-lg bg-canvas border border-border/80">
          <span className="text-[10px] uppercase font-mono font-bold text-terracotta-alert block mb-1">
            Baseline Common Habit
          </span>
          <p className="text-xs text-gray-700 leading-relaxed">{swap.baselineDescription}</p>
        </div>

        <div className="p-4 rounded-lg bg-sage-mint/30 border border-[#C2E0D4]">
          <span className="text-[10px] uppercase font-mono font-bold text-forest block mb-1">
            Recommended Low-Emission Swap
          </span>
          <p className="text-xs text-gray-700 leading-relaxed">{swap.swapDescription}</p>
        </div>
      </div>

      <div className="space-y-3 pt-2">
        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="font-semibold text-gray-700">Inhaled PM2.5 Soot Reduction</span>
            <span className="font-mono font-bold text-forest tabular-nums">
              -{swap.pm25ReductionPercent}%
            </span>
          </div>
          <div className="h-2.5 w-full bg-canvas border border-border rounded-full overflow-hidden">
            <div
              className="h-full bg-forest rounded-full transition-all duration-700"
              style={{ width: `${swap.pm25ReductionPercent}%` }}
            ></div>
          </div>
        </div>

        {swap.co2ReductionKgPerMonth > 0 && (
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="font-semibold text-gray-700">Atmospheric CO₂ Prevented</span>
              <span className="font-mono font-bold text-gray-900 tabular-nums">
                {swap.co2ReductionKgPerMonth} kg CO₂ / month
              </span>
            </div>
            <div className="h-2.5 w-full bg-canvas border border-border rounded-full overflow-hidden">
              <div
                className="h-full bg-[#165B49]/70 rounded-full transition-all duration-700"
                style={{ width: `${Math.min(100, (swap.co2ReductionKgPerMonth / 70) * 100)}%` }}
              ></div>
            </div>
          </div>
        )}
      </div>

      <div className="mt-4 pt-3 border-t border-border/60 text-[11px] text-gray-500 font-mono space-y-1">
        <p><strong>Baseline Assumption:</strong> {swap.assumptions}</p>
        <p><strong>Methodological Caveat:</strong> {swap.limitations}</p>
      </div>
    </article>
  );
};
