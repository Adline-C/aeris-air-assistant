import React from 'react';
import { AQITierInfo } from '../types';
import { Info } from 'lucide-react';

interface MetricHeroScoreProps {
  currentAqi: number;
  tier: AQITierInfo;
  primaryDriver: string;
  driverReason: string;
  temp: number;
  humidity: number;
  windSpeed: number;
}

export const MetricHeroScore: React.FC<MetricHeroScoreProps> = ({
  currentAqi,
  tier,
  primaryDriver,
  driverReason,
  temp,
  humidity,
  windSpeed,
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 py-6 items-center border-b border-border">
      <div className="md:col-span-5 flex items-center gap-4">
        <div
          className="w-24 h-24 rounded-2xl flex flex-col items-center justify-center font-display font-extrabold text-white shadow-md flex-shrink-0"
          style={{ backgroundColor: tier.colorHex }}
        >
          <span className="text-4xl leading-none tabular-nums">{currentAqi}</span>
          <span className="text-[10px] tracking-widest font-mono uppercase opacity-90 mt-1">US AQI</span>
        </div>
        <div>
          <div
            className="inline-block px-2.5 py-0.5 rounded-full text-xs font-bold border mb-1"
            style={{
              backgroundColor: tier.bgHex,
              color: tier.colorHex,
              borderColor: tier.borderHex,
            }}
          >
            {tier.label}
          </div>
          <p className="text-xs text-gray-600 leading-snug">{tier.description}</p>
        </div>
      </div>

      <div className="md:col-span-7 bg-canvas rounded-xl p-4 border border-border">
        <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gray-500 mb-1">
          <Info className="w-3.5 h-3.5 text-forest" />
          <span>Primary Driver: <strong className="text-gray-900">{primaryDriver}</strong></span>
        </div>
        <p className="text-xs text-gray-600">{driverReason}</p>
        <div className="grid grid-cols-3 gap-2 mt-3 pt-3 border-t border-border/60 text-center">
          <div>
            <span className="text-[10px] text-gray-400 uppercase font-mono block">TEMP</span>
            <span className="text-sm font-bold text-gray-800 tabular-nums">{temp}°C</span>
          </div>
          <div>
            <span className="text-[10px] text-gray-400 uppercase font-mono block">HUMIDITY</span>
            <span className="text-sm font-bold text-gray-800 tabular-nums">{humidity}%</span>
          </div>
          <div>
            <span className="text-[10px] text-gray-400 uppercase font-mono block">WIND</span>
            <span className="text-sm font-bold text-gray-800 tabular-nums">{windSpeed} km/h</span>
          </div>
        </div>
      </div>
    </div>
  );
};
