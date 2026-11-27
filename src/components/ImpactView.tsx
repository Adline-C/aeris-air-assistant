import React, { useState } from 'react';
import { HABIT_SWAPS_DATA } from '../data/habitSwaps';
import { HabitSwapCard } from './HabitSwapCard';
import { TrendingDown, Sparkles, Scale, Info } from 'lucide-react';

const CATEGORIES = ['All', 'Commute', 'Indoor Air', 'Cleaning', 'Vehicle'] as const;

export const ImpactView: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeSwaps, setActiveSwaps] = useState<string[]>(
    HABIT_SWAPS_DATA.map((s) => s.id)
  );

  const filteredSwaps =
    selectedCategory === 'All'
      ? HABIT_SWAPS_DATA
      : HABIT_SWAPS_DATA.filter((s) => s.category === selectedCategory);

  const toggleSwap = (id: string) => {
    if (activeSwaps.includes(id)) {
      setActiveSwaps(activeSwaps.filter((s) => s !== id));
    } else {
      setActiveSwaps([...activeSwaps, id]);
    }
  };

  const activeSwapItems = HABIT_SWAPS_DATA.filter((s) => activeSwaps.includes(s.id));
  const totalCo2SavedMonthly = activeSwapItems.reduce(
    (acc, curr) => acc + curr.co2ReductionKgPerMonth,
    0
  );
  const avgPm25Avoided =
    activeSwapItems.length > 0
      ? Math.round(
          activeSwapItems.reduce((acc, curr) => acc + curr.pm25ReductionPercent, 0) /
            activeSwapItems.length
        )
      : 0;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-white rounded-xl border border-border p-6 shadow-xs">
        <div className="flex items-center gap-2 mb-1">
          <Scale className="w-4 h-4 text-forest" />
          <span className="text-[11px] font-bold uppercase tracking-wider text-forest font-mono">
            MEASURABLE BEHAVIORAL REDUCTION SIMULATOR
          </span>
        </div>
        <h2 className="font-display font-bold text-3xl text-gray-900 tracking-tight">
          Cleaner Choices Impact Simulator
        </h2>
        <p className="text-xs sm:text-sm text-gray-600 mt-1 max-w-3xl">
          Compare everyday urban baseline routines against high-impact, low-emission substitutes. Model your household's personal inhaled particulate avoidance and monthly atmospheric carbon offsets.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6 pt-4 border-t border-border">
          <div className="bg-sage-mint p-4 rounded-xl border border-[#C2E0D4] flex items-center justify-between">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-forest">
                Avg Inhaled PM2.5 Reduction
              </span>
              <div className="font-display font-bold text-3xl text-forest mt-0.5 tabular-nums">
                -{avgPm25Avoided}%
              </div>
              <p className="text-[11px] text-forest/80">Across {activeSwapItems.length} active household habit swaps</p>
            </div>
            <TrendingDown className="w-8 h-8 text-forest opacity-80" />
          </div>

          <div className="bg-canvas p-4 rounded-xl border border-border flex items-center justify-between">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-gray-600">
                Atmospheric CO₂ Abated
              </span>
              <div className="font-display font-bold text-3xl text-gray-900 mt-0.5 tabular-nums">
                {totalCo2SavedMonthly} kg / mo
              </div>
              <p className="text-[11px] text-gray-500">Equivalent to planting ~{Math.round(totalCo2SavedMonthly / 2.1)} urban tree seedlings</p>
            </div>
            <Sparkles className="w-8 h-8 text-forest opacity-80" />
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
              selectedCategory === cat
                ? 'bg-forest text-white shadow-2xs'
                : 'bg-white text-gray-600 hover:text-gray-900 border border-border'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5">
        {filteredSwaps.map((swap) => (
          <HabitSwapCard
            key={swap.id}
            swap={swap}
            isSelected={activeSwaps.includes(swap.id)}
            onToggle={toggleSwap}
          />
        ))}
      </div>

      <section aria-labelledby="methodology-title" className="bg-white rounded-xl border border-border p-6 shadow-xs">
        <div className="flex items-center gap-2 mb-2 text-gray-800">
          <Info className="w-4 h-4 text-forest" />
          <h3 id="methodology-title" className="font-display font-bold text-xl uppercase tracking-tight">
            Methodology & Calculation Limitations
          </h3>
        </div>
        <div className="text-xs text-gray-600 leading-relaxed space-y-2">
          <p>
            1. <strong>PM2.5 Reduction Percentages:</strong> Derived from peer-reviewed aerosol dispersion models and micro-environmental chamber studies (e.g., US EPA AP-42, WHO indoor combustion assessments). Real-world exposure reductions vary depending on wind speed, room volume, door gaps, and filter maintenance.
          </p>
          <p>
            2. <strong>Carbon (CO₂) Equivalents:</strong> Commuter calculations assume standard single-occupancy light duty vehicles operating in urban mixed-traffic conditions with average 160g CO₂/km emissions. Upstream mass transit grid carbon intensity is based on regional median electrical generation grids.
          </p>
          <p>
            3. <strong>Health Independence:</strong> Aeris recommendations are for preventative exposure minimization and do not constitute direct medical therapy. Users with pre-existing cardiopulmonary illnesses should adhere to prescribed physician medication protocols.
          </p>
        </div>
      </section>
    </div>
  );
};
