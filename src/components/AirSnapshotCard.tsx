import React from 'react';
import { useApp } from '../context/AppContext';
import {
  getAQITier,
  determinePrimaryDriver,
  calculateOptimalVentilationWindow,
} from '../utils/airCalculations';
import { MetricHeroScore } from './MetricHeroScore';
import { PollutantBar } from './PollutantBar';
import { VentilationTimeline } from './VentilationTimeline';
import { RefreshCw, AlertTriangle } from 'lucide-react';

export const AirSnapshotCard: React.FC = () => {
  const { airData, loading, error, refreshAirData } = useApp();

  if (loading && !airData) {
    return (
      <div className="bg-white rounded-xl border border-border p-6 shadow-xs animate-pulse">
        <div className="h-6 bg-gray-200 rounded w-1/3 mb-4"></div>
        <div className="h-24 bg-gray-100 rounded mb-4"></div>
        <div className="grid grid-cols-4 gap-3">
          <div className="h-12 bg-gray-100 rounded"></div>
          <div className="h-12 bg-gray-100 rounded"></div>
          <div className="h-12 bg-gray-100 rounded"></div>
          <div className="h-12 bg-gray-100 rounded"></div>
        </div>
      </div>
    );
  }

  if (error && !airData) {
    return (
      <div className="bg-white rounded-xl border border-terracotta-alert/30 p-6 shadow-xs" role="alert">
        <div className="flex items-center gap-3 text-terracotta-alert mb-3">
          <AlertTriangle className="w-5 h-5 flex-shrink-0" />
          <h3 className="font-bold text-sm">Telemetry Connection Offline</h3>
        </div>
        <p className="text-xs text-gray-600 mb-4">{error}</p>
        <button
          onClick={() => void refreshAirData(true)}
          className="px-4 py-2 bg-forest text-white rounded-lg text-xs font-semibold hover:bg-forest-dark transition-colors flex items-center gap-2"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Retry Atmospheric Sync</span>
        </button>
      </div>
    );
  }

  const current = airData?.current ?? {
    aqi: 50,
    pm2_5: 12,
    pm10: 24,
    no2: 15,
    o3: 30,
    temp: 22,
    humidity: 50,
    windSpeed: 10,
  };

  const tier = getAQITier(current.aqi);
  const driverInfo = determinePrimaryDriver(current.pm2_5, current.pm10, current.no2, current.o3);

  const hourly = airData?.hourly ?? {
    time: ['08:00', '10:00', '12:00', '14:00', '16:00', '18:00', '20:00', '22:00'],
    pm2_5: [35, 42, 28, 20, 24, 38, 55, 60],
    windSpeed: [6, 8, 12, 14, 11, 7, 5, 4],
    aqi: [80, 95, 75, 55, 62, 90, 115, 125],
  };

  const ventilation = calculateOptimalVentilationWindow(hourly.time, hourly.pm2_5, hourly.windSpeed);

  return (
    <section aria-labelledby="live-snapshot-title" className="bg-white rounded-xl border border-border p-6 shadow-xs">
      <div className="flex items-center justify-between pb-5 border-b border-border">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-forest font-mono">
            LIVE OPEN-METEO TELEMETRY
          </span>
          <h2 id="live-snapshot-title" className="font-display font-bold text-3xl text-gray-900 tracking-tight mt-0.5">
            {airData?.city}, {airData?.country || 'Region'}
          </h2>
        </div>
        <button
          onClick={() => void refreshAirData(true)}
          disabled={loading}
          aria-label="Refresh atmospheric data"
          className="p-2 rounded-lg border border-border hover:bg-canvas text-gray-600 transition-colors disabled:opacity-50"
          title="Force fresh sync"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      <MetricHeroScore
        currentAqi={current.aqi}
        tier={tier}
        primaryDriver={driverInfo.driver}
        driverReason={driverInfo.reason}
        temp={current.temp}
        humidity={current.humidity}
        windSpeed={current.windSpeed}
      />

      <div className="py-6 border-b border-border">
        <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">
          Pollutant Concentrations vs. WHO Guidelines
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <PollutantBar label="Fine Particles (PM2.5)" value={current.pm2_5} unit="µg/m³" whoLimit={15} />
          <PollutantBar label="Coarse Dust (PM10)" value={current.pm10} unit="µg/m³" whoLimit={45} />
          <PollutantBar label="Nitrogen Dioxide (NO₂)" value={current.no2} unit="µg/m³" whoLimit={25} />
          <PollutantBar label="Ozone (O₃)" value={current.o3} unit="µg/m³" whoLimit={100} />
        </div>
      </div>

      <VentilationTimeline
        hourlyTime={hourly.time}
        hourlyPm25={hourly.pm2_5}
        hourlyWind={hourly.windSpeed}
        ventilation={ventilation}
      />
    </section>
  );
};
