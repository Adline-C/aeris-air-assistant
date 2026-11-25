import React from 'react';
import { useApp } from '../context/AppContext';
import {
  getAQITier,
  determinePrimaryDriver,
  calculateOptimalVentilationWindow,
} from '../utils/airCalculations';
import { RefreshCw, Wind, Info, AlertTriangle } from 'lucide-react';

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
      <div className="bg-white rounded-xl border border-terracotta-alert/30 p-6 shadow-xs">
        <div className="flex items-center gap-3 text-terracotta-alert mb-3">
          <AlertTriangle className="w-5 h-5 flex-shrink-0" />
          <h3 className="font-bold text-sm">Telemetry Connection Offline</h3>
        </div>
        <p className="text-xs text-gray-600 mb-4">{error}</p>
        <button
          onClick={() => refreshAirData(true)}
          className="px-4 py-2 bg-forest text-white rounded-lg text-xs font-semibold hover:bg-forest-dark transition-colors flex items-center gap-2"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Retry Atmospheric Sync</span>
        </button>
      </div>
    );
  }

  const current = airData?.current || {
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
  const driverInfo = determinePrimaryDriver(
    current.pm2_5,
    current.pm10,
    current.no2,
    current.o3
  );

  const hourly = airData?.hourly || {
    time: ['08:00', '10:00', '12:00', '14:00', '16:00', '18:00', '20:00', '22:00'],
    pm2_5: [35, 42, 28, 20, 24, 38, 55, 60],
    windSpeed: [6, 8, 12, 14, 11, 7, 5, 4],
    aqi: [80, 95, 75, 55, 62, 90, 115, 125],
  };

  const ventilation = calculateOptimalVentilationWindow(
    hourly.time,
    hourly.pm2_5,
    hourly.windSpeed
  );

  return (
    <section aria-labelledby="live-snapshot-title" className="bg-white rounded-xl border border-border p-6 shadow-xs">
      {/* Card Header */}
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
          onClick={() => refreshAirData(true)}
          disabled={loading}
          aria-label="Refresh atmospheric data"
          className="p-2 rounded-lg border border-border hover:bg-canvas text-gray-600 transition-colors disabled:opacity-50"
          title="Force fresh sync"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      {/* Main Score Hero */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 py-6 items-center border-b border-border">
        {/* AQI Score */}
        <div className="md:col-span-5 flex items-center gap-4">
          <div
            className="w-24 h-24 rounded-2xl flex flex-col items-center justify-center font-display font-extrabold text-white shadow-md flex-shrink-0"
            style={{ backgroundColor: tier.colorHex }}
          >
            <span className="text-4xl leading-none tabular-nums">{current.aqi}</span>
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

        {/* Primary Driver */}
        <div className="md:col-span-7 bg-canvas rounded-xl p-4 border border-border">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gray-500 mb-1">
            <Info className="w-3.5 h-3.5 text-forest" />
            <span>Primary Driver: <strong className="text-gray-900">{driverInfo.driver}</strong></span>
          </div>
          <p className="text-xs text-gray-600">{driverInfo.reason}</p>

          <div className="grid grid-cols-3 gap-2 mt-3 pt-3 border-t border-border/60 text-center">
            <div>
              <span className="text-[10px] text-gray-400 uppercase font-mono block">TEMP</span>
              <span className="text-sm font-bold text-gray-800 tabular-nums">{current.temp}°C</span>
            </div>
            <div>
              <span className="text-[10px] text-gray-400 uppercase font-mono block">HUMIDITY</span>
              <span className="text-sm font-bold text-gray-800 tabular-nums">{current.humidity}%</span>
            </div>
            <div>
              <span className="text-[10px] text-gray-400 uppercase font-mono block">WIND</span>
              <span className="text-sm font-bold text-gray-800 tabular-nums">{current.windSpeed} km/h</span>
            </div>
          </div>
        </div>
      </div>

      {/* Pollutant Progress Bars */}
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

      {/* 12-Hour Ventilation Timeline */}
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
              {hourly.time.slice(0, 10).map((time, idx) => {
                const pm = hourly.pm2_5[idx] ?? 25;
                const wind = hourly.windSpeed[idx] ?? 8;
                // Height relative to max 120
                const heightPercent = Math.min(100, Math.max(15, (pm / 120) * 100));
                const isOptimal =
                  ventilation.hasSlot &&
                  (time.includes(ventilation.startTime) || (hourly.time[idx + 1] && hourly.time[idx + 1].includes(ventilation.endTime)));

                return (
                  <div key={idx} className="flex-1 flex flex-col items-center gap-1 group relative">
                    <div className="text-[10px] font-mono tabular-nums text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity">
                      {pm}µg
                    </div>
                    <div
                      className={`w-full rounded-t transition-all ${
                        isOptimal ? 'bg-forest shadow-xs' : pm > 75 ? 'bg-terracotta-alert/80' : pm > 35 ? 'bg-amber-warning/80' : 'bg-[#73A596]'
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
    </section>
  );
};

const PollutantBar: React.FC<{
  label: string;
  value: number;
  unit: string;
  whoLimit: number;
}> = ({ label, value, unit, whoLimit }) => {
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
