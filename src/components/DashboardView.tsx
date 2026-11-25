import React from 'react';
import { AirSnapshotCard } from './AirSnapshotCard';
import { ActionPlanSection } from './ActionPlanSection';
import { QuickAiBar } from './QuickAiBar';

interface DashboardViewProps {
  onSelectTab: (tab: string, prompt?: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ onSelectTab }) => {
  return (
    <div className="space-y-8 animate-fade-in">
      {/* 1. Live Air Snapshot */}
      <AirSnapshotCard />

      {/* 2. Today's Air Action Plan */}
      <ActionPlanSection />

      {/* 3. Quick AI Prompt Bar with Starter Chips */}
      <QuickAiBar onGoToAdvisor={(prompt) => onSelectTab('ai-advisor', prompt)} />
    </div>
  );
};
