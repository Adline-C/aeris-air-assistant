import React from 'react';
import { useApp } from '../context/AppContext';
import { getAQITier } from '../utils/airCalculations';
import { MapPin, Users } from 'lucide-react';

interface NavbarProps {
  currentTab: string;
  onSelectTab: (tab: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentTab, onSelectTab }) => {
  const { household, airData, loading, setIsProfileModalOpen, setShowLanding } = useApp();

  const aqi = airData?.current.aqi ?? 0;
  const tier = getAQITier(aqi);

  const tabs = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'daily-plan', label: 'Daily Plan' },
    { id: 'indoor-guide', label: 'Indoor Guide' },
    { id: 'impact', label: 'Impact' },
    { id: 'ai-advisor', label: 'AI Advisor' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-border shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand & Wordmark */}
        <div className="flex items-center gap-6">
          <button
            onClick={() => setShowLanding(true)}
            className="group text-left focus:outline-none"
            aria-label="Aeris Home and Landing view"
          >
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-forest group-hover:scale-125 transition-transform"></span>
              <span className="font-display font-extrabold text-2xl tracking-tighter text-forest-dark uppercase">
                aeris
              </span>
            </div>
          </button>

          {/* Navigation Tabs */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main Navigation">
            {tabs.map((tab) => {
              const isActive = currentTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => onSelectTab(tab.id)}
                  className={`px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-sage-mint text-forest font-bold shadow-xs'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-canvas'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Right Action: Location & Household Pill Modal Trigger */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsProfileModalOpen(true)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-canvas hover:border-forest hover:bg-sage-mint/40 transition-all text-xs text-gray-700 shadow-2xs"
            aria-label={`Configure location and household profile. Current city: ${household.city}`}
          >
            <div className="flex items-center gap-1 font-semibold text-gray-800">
              <MapPin className="w-3.5 h-3.5 text-forest" />
              <span>{household.city}</span>
            </div>

            <span className="text-gray-300">|</span>

            {/* Live AQI Badge */}
            <div className="flex items-center gap-1.5">
              <span
                className="w-2 h-2 rounded-full animate-pulse"
                style={{ backgroundColor: loading ? '#9CA3AF' : tier.colorHex }}
              ></span>
              <span className="font-mono font-bold tabular-nums">
                {loading ? '...' : `AQI ${aqi}`}
              </span>
            </div>

            <span className="text-gray-300 hidden sm:inline">|</span>

            <div className="hidden sm:flex items-center gap-1 text-gray-500 font-medium">
              <Users className="w-3.5 h-3.5 text-gray-500" />
              <span>
                {household.hasChildren ? 'Kids' : ''}
                {household.hasChildren && household.hasRespiratorySensitivity ? ' · ' : ''}
                {household.hasRespiratorySensitivity ? 'Sensitive' : ''}
                {!household.hasChildren && !household.hasRespiratorySensitivity ? 'Standard' : ''}
              </span>
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Nav Tabs */}
      <div className="md:hidden flex overflow-x-auto px-4 py-2 border-t border-border bg-canvas gap-1 scrollbar-none">
        {tabs.map((tab) => {
          const isActive = currentTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onSelectTab(tab.id)}
              className={`whitespace-nowrap px-3 py-1 rounded-md text-xs font-medium ${
                isActive ? 'bg-forest text-white' : 'text-gray-600'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
    </header>
  );
};
