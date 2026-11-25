import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Sparkles, ArrowRight } from 'lucide-react';

interface QuickAiBarProps {
  onGoToAdvisor: (initialPrompt?: string) => void;
}

export const QuickAiBar: React.FC<QuickAiBarProps> = ({ onGoToAdvisor }) => {
  const { airData, household } = useApp();
  const [customInput, setCustomInput] = useState('');

  const starterChips = [
    'Should the kids walk to school today?',
    'When can I safely open windows for ventilation?',
    'Is it safe for an outdoor run this evening?',
    'How should we adjust our bedroom HEPA settings?',
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customInput.trim()) return;
    onGoToAdvisor(customInput);
  };

  return (
    <section aria-label="AI Atmospheric Advisor Quick Bar" className="bg-forest rounded-xl p-5 text-white shadow-md">
      <div className="flex items-center gap-2 mb-2">
        <Sparkles className="w-4 h-4 text-[#A7F3D0]" />
        <h3 className="font-display font-bold text-lg tracking-tight uppercase text-white">
          Ask Aeris Gemini Advisor
        </h3>
      </div>
      <p className="text-xs text-white/80 mb-4 font-sans">
        Grounded directly in {household.city}’s live telemetry (AQI {airData?.current.aqi ?? 50}, PM2.5 {airData?.current.pm2_5 ?? 15} µg/m³) and your profile.
      </p>

      {/* Input row */}
      <form onSubmit={handleSubmit} className="flex gap-2 mb-3">
        <input
          type="text"
          value={customInput}
          onChange={(e) => setCustomInput(e.target.value)}
          placeholder="Ask a question about today's routines, commute, or child sensitivity..."
          className="flex-1 px-4 py-2 text-xs sm:text-sm bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#A7F3D0] focus:bg-white/20 transition-all"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-white text-forest hover:bg-sage-mint rounded-lg text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors shadow-sm"
        >
          <span>Consult</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </form>

      {/* Starter Chips */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-[11px] text-white/60 font-mono">STARTER QUERIES:</span>
        {starterChips.map((chip, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => onGoToAdvisor(chip)}
            className="text-[11px] bg-white/10 hover:bg-white/20 text-white/90 px-2.5 py-1 rounded-md border border-white/15 transition-all text-left"
          >
            "{chip}"
          </button>
        ))}
      </div>
    </section>
  );
};
