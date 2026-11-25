import React, { useState } from 'react';
import { HABIT_SWAPS_DATA } from '../utils/airCalculations';
import { TrendingDown, Sparkles, Scale, Info } from 'lucide-react';

export const ImpactView: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeSwaps, setActiveSwaps] = useState<string[]>(
    HABIT_SWAPS_DATA.map((s) => s.id)
  );

  const categories = ['All', 'Commute', 'Indoor Air', 'Cleaning', 'Vehicle'];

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

  // Cumulative impacts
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
      {/* Header */}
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

        {/* Aggregated Totals Banner */}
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

      {/* Filter Category Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {categories.map((cat) => (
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

      {/* Interactive Habit-Swap Cards */}
      <div className="grid grid-cols-1 gap-5">
        {filteredSwaps.map((swap) => {
          const isSelected = activeSwaps.includes(swap.id);

          return (
            <article
              key={swap.id}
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
                  onClick={() => toggleSwap(swap.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                    isSelected
                      ? 'bg-sage-mint text-forest border border-[#C2E0D4]'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {isSelected ? '✓ In Your Routine' : '+ Add to Routine'}
                </button>
              </div>

              {/* Baseline vs Swap Details */}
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

              {/* SVG/CSS Reduction Bars */}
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

              {/* Assumptions & Limitations Note */}
              <div className="mt-4 pt-3 border-t border-border/60 text-[11px] text-gray-500 font-mono space-y-1">
                <p><strong>Baseline Assumption:</strong> {swap.assumptions}</p>
                <p><strong>Methodological Caveat:</strong> {swap.limitations}</p>
              </div>
            </article>
          );
        })}
      </div>

      {/* Methodology & Limitations Disclosure Panel */}
      <section
        aria-labelledby="methodology-title"
        className="bg-white rounded-xl border border-border p-6 shadow-xs"
      >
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
