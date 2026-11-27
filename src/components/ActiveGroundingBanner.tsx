import React from 'react';
import { Sparkles } from 'lucide-react';

interface ActiveGroundingBannerProps {
  city: string;
  aqi: number;
  pm25: number;
  hasSensitivity: boolean;
}

export const ActiveGroundingBanner: React.FC<ActiveGroundingBannerProps> = ({
  city,
  aqi,
  pm25,
  hasSensitivity,
}) => {
  return (
    <div className="bg-white rounded-xl border border-border p-4 shadow-xs flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-2">
        <Sparkles className="w-4 h-4 text-forest" />
        <span className="font-display font-bold text-lg text-gray-900 uppercase">
          Active Atmospheric Grounding Context
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
        <span className="px-2.5 py-1 rounded-md bg-canvas border border-border text-gray-700">
          City: <strong>{city}</strong>
        </span>
        <span className="px-2.5 py-1 rounded-md bg-canvas border border-border text-gray-700">
          AQI: <strong>{aqi}</strong>
        </span>
        <span className="px-2.5 py-1 rounded-md bg-canvas border border-border text-gray-700">
          PM2.5: <strong>{pm25} µg/m³</strong>
        </span>
        <span className="px-2.5 py-1 rounded-md bg-canvas border border-border text-gray-700">
          Sensitivities: <strong>{hasSensitivity ? 'Yes' : 'None'}</strong>
        </span>
      </div>
    </div>
  );
};
