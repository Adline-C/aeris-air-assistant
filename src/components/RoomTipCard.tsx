import React from 'react';
import { RoomTip } from '../data/roomGuides';

interface RoomTipCardProps {
  tip: RoomTip;
}

export const RoomTipCard: React.FC<RoomTipCardProps> = ({ tip }) => {
  return (
    <article className="bg-white rounded-xl border border-border p-5 shadow-xs flex flex-col justify-between hover:border-forest/40 transition-all">
      <div>
        <div className="flex items-center justify-between gap-2 mb-2">
          <span
            className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
              tip.category === 'Free Habit'
                ? 'bg-sage-mint text-forest border-[#C2E0D4]'
                : 'bg-amber-bg text-amber-warning border-[#FDE68A]'
            }`}
          >
            {tip.category}
          </span>
          <span className="text-[11px] font-mono text-gray-500 font-semibold">
            Cost: {tip.costEstimate}
          </span>
        </div>
        <h3 className="font-display font-bold text-lg text-gray-900 leading-snug mb-2">
          {tip.title}
        </h3>
        <p className="text-xs text-gray-600 mb-4 leading-relaxed">
          {tip.description}
        </p>
      </div>

      <div className="bg-canvas p-3 rounded-lg border border-border text-xs">
        <span className="font-bold text-forest block mb-0.5">Real Effectiveness Note:</span>
        <span className="text-gray-700">{tip.effectivenessNote}</span>
      </div>
    </article>
  );
};
