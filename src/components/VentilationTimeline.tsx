import React from 'react';
import { VentilationWindow } from '../types';
import { Wind } from 'lucide-react';

interface VentilationTimelineProps {
  hourlyTime: string[];
  hourlyPm25: number[];
  hourlyWind: number[];
  ventilation: VentilationWindow;
}

export const VentilationTimeline: React.FC<VentilationTimelineProps> = ({
  hourlyTime,
  hourlyPm25,
  hourlyWind,
  ventilation,
}) => {
  return (
    <div className="pt-6">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 flex items-center gap-1.5">
            <Wind className="w-3.5 h-3.5 text-forest" />
            <span>12-Hour Ventilation Timeline</span>
          </h3>
          <p className="text-xs text-gray-600 mt-0.5">
            {ventilation.verdict}: {ventilation.advice}
          </p>
        </div>
        {ventilation.hasSlot && (
          <span className="px-2.5 py-1 rounded-full bg-sage-mint text-forest text-xs font-bold border border-[#C2E0D4]">
            {ventilation.startTime} - {ventilation.endTime} Slot
          </span>
        )}
      </div>

      {/* Crisp Custom SVG Hourly Bar Chart */}
      <div className="w-full overflow-x-auto pt-2">
        <div className="min-w-[500px]">
          <div className="flex items-end gap-2 h-24 border-b border-border pb-1">
            {hourlyTime.slice(0, 10).map((time, idx) => {
              const pm = hourlyPm25[idx] ?? 25;
              const wind = hourlyWind[idx] ?? 8;
              const heightPercent = Math.min(100, Math.max(15, (pm / 120) * 100));
              const isOptimal =
                ventilation.hasSlot &&
                (time.includes(ventilation.startTime) ||
                  (hourlyTime[idx + 1] !== undefined && hourlyTime[idx + 1].includes(ventilation.endTime)));

              return (
                <div key={idx} className="flex-1 flex flex-col items-center gap-1 group relative">
                  <div className="text-[10px] font-mono tabular-nums text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity">
                    {pm}µg
                  </div>
                  <div
                    className={`w-full rounded-t transition-all ${
                      isOptimal
                        ? 'bg-forest shadow-xs'
                        : pm > 75
                        ? 'bg-terracotta-alert/80'
                        : pm > 35
                        ? 'bg-amber-warning/80'
                        : 'bg-[#73A596]'
                    }`}
                    style={{ height: `${heightPercent}%` }}
                    title={`Time: ${time.slice(-5)}, PM2.5: ${pm}µg/m³, Wind: ${wind}km/h`}
                  ></div>
                  <span className="text-[10px] font-mono text-gray-500">{time.slice(-5)}</span>
                </div>
              );
            })}
          </div>
          <div className="flex justify-between items-center text-[10px] text-gray-400 mt-1 font-mono">
            <span>NOW</span>
            <span>FORECAST HORIZON (+10 HRS)</span>
          </div>
        </div>
      </div>
    </div>
  );
};
