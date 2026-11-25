import React, { useState, Suspense, lazy } from 'react';
import { useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { LandingHero } from './components/LandingHero';
import { DashboardView } from './components/DashboardView';
import { HouseholdModal } from './components/HouseholdModal';
import { Loader2 } from 'lucide-react';

// Lazy-load non-default views
const DailyPlanView = lazy(() =>
  import('./components/DailyPlanView').then((module) => ({
    default: module.DailyPlanView,
  }))
);
const IndoorGuideView = lazy(() =>
  import('./components/IndoorGuideView').then((module) => ({
    default: module.IndoorGuideView,
  }))
);
const ImpactView = lazy(() =>
  import('./components/ImpactView').then((module) => ({
    default: module.ImpactView,
  }))
);
const AIAdvisorView = lazy(() =>
  import('./components/AIAdvisorView').then((module) => ({
    default: module.AIAdvisorView,
  }))
);

export const App: React.FC = () => {
  const { showLanding, setShowLanding } = useApp();
  const [currentTab, setCurrentTab] = useState<string>('dashboard');
  const [advisorInitialPrompt, setAdvisorInitialPrompt] = useState<string | undefined>(undefined);

  const handleSelectTab = (tab: string, prompt?: string) => {
    if (prompt) {
      setAdvisorInitialPrompt(prompt);
    }
    setCurrentTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (showLanding) {
    return (
      <>
        <LandingHero onLaunch={() => setShowLanding(false)} />
        <HouseholdModal />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-canvas flex flex-col selection:bg-forest selection:text-white">
      {/* Sticky Single-Row Main App Header */}
      <Navbar currentTab={currentTab} onSelectTab={handleSelectTab} />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Suspense
          fallback={
            <div className="flex flex-col items-center justify-center py-20 text-forest">
              <Loader2 className="w-8 h-8 animate-spin mb-2" />
              <span className="font-mono text-xs uppercase tracking-wider text-gray-500">
                Loading Aeris Module...
              </span>
            </div>
          }
        >
          {currentTab === 'dashboard' && (
            <DashboardView onSelectTab={handleSelectTab} />
          )}
          {currentTab === 'daily-plan' && <DailyPlanView />}
          {currentTab === 'indoor-guide' && <IndoorGuideView />}
          {currentTab === 'impact' && <ImpactView />}
          {currentTab === 'ai-advisor' && (
            <AIAdvisorView initialPrompt={advisorInitialPrompt} />
          )}
        </Suspense>
      </main>

      {/* Location & Household Configuration Modal */}
      <HouseholdModal />

      {/* Persistent Minimal Footer */}
      <footer className="border-t border-border bg-white py-6 mt-12 text-center text-xs text-gray-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-display font-bold uppercase tracking-tight text-gray-800">
              AERIS URBAN ATMOSPHERIC ASSISTANT
            </span>
            <span>·</span>
            <span>Zero DB · Local Telemetry Cache</span>
          </div>

          <div className="text-[11px] font-mono text-gray-400">
            Telemetry: Open-Meteo Air Quality & Weather API · AI: Gemini 2.5 Flash
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
