import React from 'react';
import { useApp } from '../context/AppContext';
import { getAQITier } from '../utils/airCalculations';
import { ArrowRight, Wind, ShieldCheck } from 'lucide-react';

interface LandingHeroProps {
  onLaunch: () => void;
}

export const LandingHero: React.FC<LandingHeroProps> = ({ onLaunch }) => {
  const { airData, loading, household } = useApp();
  const aqi = airData?.current.aqi ?? 48;
  const tier = getAQITier(aqi);

  return (
    <div className="min-h-screen flex flex-col justify-between bg-canvas selection:bg-forest selection:text-white">
      {/* Minimal Top Bar */}
      <header className="max-w-7xl mx-auto w-full px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-3.5 h-3.5 rounded-full bg-forest"></div>
          <span className="font-display font-extrabold text-3xl tracking-tight text-[#111815] uppercase">
            aeris
          </span>
        </div>

        {/* Live City AQI Status Pill */}
        <div
          className="flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-border bg-white text-xs font-medium shadow-xs"
          role="status"
          aria-live="polite"
        >
          <span
            className="w-2.5 h-2.5 rounded-full animate-ping"
            style={{ backgroundColor: tier.colorHex }}
          ></span>
          <span className="text-gray-600">{household.city}:</span>
          <span className="font-mono font-bold" style={{ color: tier.colorHex }}>
            {loading ? 'SYNCING...' : `AQI ${aqi} · ${tier.label}`}
          </span>
        </div>

        {/* Launch App Button */}
        <button
          onClick={onLaunch}
          className="group flex items-center gap-2 px-5 py-2 rounded-full bg-forest text-white hover:bg-forest-dark text-xs uppercase tracking-wider font-bold transition-all shadow-md hover:shadow-lg active:scale-95"
        >
          <span>Launch App</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </header>

      {/* Main Hero Content */}
      <main className="max-w-6xl mx-auto w-full px-6 py-12 flex-1 flex flex-col justify-center items-center text-center">
        {/* Centered Eyebrow */}
        <p className="text-xs uppercase tracking-widest font-bold text-forest bg-sage-mint px-4 py-1.5 rounded-full border border-[#C2E0D4] mb-8">
          Smog intelligence, daily routines & cleaner household choices
        </p>

        {/* Oversized Two-Line Condensed Headline with Variable Hover Transition */}
        <h1 className="font-display uppercase text-6xl sm:text-7xl md:text-8xl lg:text-9xl leading-[0.88] tracking-tight mb-8 select-none">
          <span className="block font-black text-[#111815] transition-all hover:tracking-wide">
            CLEAR YOUR DAY
          </span>
          <span className="block font-light text-forest transition-all hover:font-extrabold hover:text-forest-dark cursor-default">
            FROM WINTER SMOG
          </span>
        </h1>

        {/* Description subtext */}
        <p className="max-w-2xl text-gray-600 text-base sm:text-lg mb-10 leading-relaxed font-sans">
          Ground-truth atmospheric telemetry from Open-Meteo synthesized into deterministic ventilation windows, tailored household shield routines, and verifiable habit swaps.
        </p>

        {/* Horizontal Inline Metrics Strip */}
        <section
          aria-label="Daily Quick Telemetry Highlights"
          className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl w-full mb-10"
        >
          <div className="bg-white p-4 rounded-xl border border-border shadow-xs text-left flex items-start gap-3">
            <div className="p-2.5 rounded-lg bg-sage-mint text-forest mt-0.5">
              <Wind className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
                Best Ventilation Window
              </div>
              <div className="text-base font-bold text-gray-900 mt-0.5 font-display tracking-tight">
                13:00 — 15:00 Today
              </div>
              <p className="text-xs text-gray-500 mt-0.5">
                Thermal inversion lifts; lowest predicted PM2.5 trough with peak 14 km/h dispersal.
              </p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl border border-border shadow-xs text-left flex items-start gap-3">
            <div className="p-2.5 rounded-lg bg-sage-mint text-forest mt-0.5">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
                Top Commute Swap
              </div>
              <div className="text-base font-bold text-gray-900 mt-0.5 font-display tracking-tight">
                Metro over Solo Car
              </div>
              <p className="text-xs text-gray-500 mt-0.5">
                Cuts individual respiratory soot exposure by 82% and eliminates 68 kg CO₂/mo.
              </p>
            </div>
          </div>
        </section>

        {/* Primary CTA */}
        <div>
          <button
            onClick={onLaunch}
            className="px-8 py-3.5 rounded-xl bg-forest hover:bg-forest-dark text-white font-bold text-sm uppercase tracking-wider shadow-lg hover:shadow-xl transition-all flex items-center gap-3 active:scale-98"
          >
            <span>Open Urban Dashboard</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </main>

      {/* 6-item Monochrome Data/Capability Footer Ticker */}
      <footer className="border-t border-border bg-white py-3 overflow-hidden" aria-label="Feature ticker">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap justify-center items-center gap-6 sm:gap-10 text-[11px] font-mono tracking-widest text-gray-500 uppercase font-semibold">
            <span>OPEN-METEO LIVE</span>
            <span className="text-gray-300">·</span>
            <span>GEMINI AI</span>
            <span className="text-gray-300">·</span>
            <span>PM2.5 TRACKING</span>
            <span className="text-gray-300">·</span>
            <span>INDOOR LAB</span>
            <span className="text-gray-300">·</span>
            <span>FAMILY SHIELD</span>
            <span className="text-gray-300">·</span>
            <span>ZERO-EMISSION PLANNER</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
