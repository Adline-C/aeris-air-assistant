import React from 'react';

interface PollutantBarProps {
  label: string;
  value: number;
  unit: string;
  whoLimit: number;
}

export const PollutantBar: React.FC<PollutantBarProps> = ({
  label,
  value,
  unit,
  whoLimit,
}) => {
  const ratio = value / whoLimit;
  const percent = Math.min(100, Math.round((value / (whoLimit * 2.5)) * 100));
  const isHigh = ratio > 1;

  return (
    <div>
      <div className="flex justify-between text-xs mb-1">
        <span className="font-semibold text-gray-700">{label}</span>
        <span className="font-mono tabular-nums">
          <strong className={isHigh ? 'text-amber-warning font-bold' : 'text-forest font-bold'}>
            {value}
          </strong>{' '}
          <span className="text-gray-400">{unit}</span>
          <span className="text-[10px] text-gray-400 ml-1.5 font-normal">
            (Limit: {whoLimit})
          </span>
        </span>
      </div>
      <div className="h-2 w-full bg-canvas border border-border rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ${
            ratio > 2 ? 'bg-terracotta-alert' : ratio > 1 ? 'bg-amber-warning' : 'bg-forest'
          }`}
          style={{ width: `${percent}%` }}
          role="progressbar"
          aria-valuenow={value}
          aria-valuemin={0}
          aria-valuemax={whoLimit * 2.5}
          aria-label={`${label} concentration`}
        ></div>
      </div>
    </div>
  );
};
